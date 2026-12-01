import { type EvaluatorValue } from '../base/evaluator';
import { type Fact } from '../base/fact';
import { TextValidatorType, ValidatorType } from '../base/types';
import { MessageCollection } from '../i18n/message_context';
import { Translation } from '../i18n/translation';
import { type ExecutionContext } from '../runtime/execution_context';
import { ValidationContext } from './context';
import { ValidationError } from './errors';
import { Validator } from './validator';
import { isNetworkAddress, isPrivateCidr, isPrivateIpv4 } from './ipv4';
import { validationText } from './value';

// Only CR/LF make a value multi-line. (This was a character class that also
// matched `'` and `,`, so "Street 1, City" or "O'Brien" failed as "multi-line".)
const hasLineBreaks = /[\r\n]/;
const emailPattern =
  /^[a-z0-9!#$%&'*+/=?^_‘{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_‘{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i;
// Letter runs joined by single separators. The former `^(\p{L}+([ .,-]?\p{L}+)*)+$`
// backtracked exponentially (20 letters plus one bad character took minutes).
const namePattern = /^\p{L}+(?:[ .,'’-]\p{L}+)*$/u;
const wordPattern = /^(\p{L}+)$/iu;
const uriPattern = /^\w+:(\/?\/?)[^\s]+$/;
const webUrlPattern =
  /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_+.~#?&/=]*)$/;
const ipPattern =
  /^((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])$/;
const privateIPv4Regex =
  /^(?:10\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])|172\.(?:1[6-9]|2[0-9]|3[0-1])|192\.168)\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])$/;
const ipv4HostCIDRRegex =
  /^(?:10\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])|172\.(?:1[6-9]|2[0-9]|3[0-1])|192\.168)\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\/(?:[0-9]|[1-2][0-9]|3[0-2])$/;

const cidrPattern =
  /^((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\/(3[0-2]|[1-2]?[0-9])$/;
// 802.1Q VLAN IDs 1-4094 (0 and 4095 are reserved).
const vlanPattern = /^(?:[1-9][0-9]{0,2}|[1-3][0-9]{3}|40[0-8][0-9]|409[0-4])$/;

// aa:bb:cc:dd:ee:ff, aa-bb-cc-dd-ee-ff (one separator throughout), aabb.ccdd.eeff
// or the bare 12 hex digits.
const macAddressPattern =
  /^[0-9A-Fa-f]{2}([-:])[0-9A-Fa-f]{2}(?:\1[0-9A-Fa-f]{2}){4}$|^[0-9A-Fa-f]{4}\.[0-9A-Fa-f]{4}\.[0-9A-Fa-f]{4}$|^[0-9A-Fa-f]{12}$/;

// E.164-ish phone numbers: optional leading "+", digits, and common
// separators (spaces, dashes, dots, parentheses, slash). Requires 6-15 digits.
const phonePattern = /^\+?\(?(?:[0-9][\s.\-/()]{0,2}){5,14}[0-9]$/;

const DEFAULT_MAX_TEXT_LENGTH = 512;
const DEFAULT_MAX_EMAIL_LENGTH = 320;
const DEFAULT_MAX_URI_LENGTH = 2048;
const DEFAULT_MAX_NAME_LENGTH = 30;
const DEFAULT_MAX_WORD_LENGTH = 30;

export class TextValidator extends Validator {
  private _subType: TextValidatorType = TextValidatorType.Generic;
  private _pattern: RegExp | undefined;
  minLength: number = 0;
  maxLength: number = DEFAULT_MAX_TEXT_LENGTH;
  multiLine: boolean = false;

  static readonly text_errors_to_short = 'default/validators/text/errors/to_short';
  static readonly text_errors_to_long = 'default/validators/text/errors/to_long';
  static readonly text_errors_pattern = 'default/validators/text/errors/pattern';
  static readonly text_errors_multiline = 'default/validators/text/errors/multiline';
  static {
    MessageCollection.Global.setTranslations(TextValidator.text_errors_to_short, [
      new Translation('en', 'Value is to short'),
      new Translation('de', 'Eingabe zu kurz'),
    ]);
    MessageCollection.Global.setTranslations(TextValidator.text_errors_to_long, [
      new Translation('en', 'Value is to long'),
      new Translation('de', 'Eingabe zu lang'),
    ]);
    MessageCollection.Global.setTranslations(TextValidator.text_errors_pattern, [
      new Translation('en', 'Value does not match required pattern'),
      new Translation('de', 'Eingabe entspricht nicht dem geforderten Muster'),
    ]);
    MessageCollection.Global.setTranslations(TextValidator.text_errors_multiline, [
      new Translation('en', 'Value must be single line'),
      new Translation('de', 'Eingabe muss einzeilig sein'),
    ]);
  }

  constructor(subType?: TextValidatorType) {
    super(ValidatorType.Text);
    if (subType !== undefined) {
      this.subType = subType;
    }
  }

  public validate(ctx: ExecutionContext, fact: Fact<EvaluatorValue>): ValidationContext {
    const result = new ValidationContext(fact);
    // the raw answer as text (not its en-US rendering)
    const val = validationText(fact.raw);
    if (val.length < this.minLength) {
      result.diagnostics.push(
        new ValidationError(TextValidator.text_errors_to_short, `${this.minLength}`, this)
      );
    }

    if (val.length > this.maxLength) {
      result.diagnostics.push(
        new ValidationError(TextValidator.text_errors_to_long, `${this.maxLength}`, this)
      );
    }

    // Over-long input is already an error; do not run the pattern on it.
    if (val.length <= this.maxLength && this.pattern != null && !this.pattern.test(val)) {
      result.diagnostics.push(
        new ValidationError(TextValidator.text_errors_pattern, this.pattern.source, this)
      );
    } else if (val.length <= this.maxLength && !this.semanticCheck(val)) {
      result.diagnostics.push(
        new ValidationError(
          TextValidator.text_errors_pattern,
          TextValidatorType[this._subType],
          this
        )
      );
    }

    if (!this.multiLine && hasLineBreaks.test(val)) {
      result.diagnostics.push(
        new ValidationError(TextValidator.text_errors_multiline, undefined, this)
      );
    }

    return result;
  }

  // Checks a regular expression cannot express (sensibly): RFC 1918 membership
  // of the whole range and "no host bits set" for network CIDRs.
  private semanticCheck(val: string): boolean {
    switch (this._subType) {
      case TextValidatorType.PRIVATE_IP:
        return isPrivateIpv4(val);
      case TextValidatorType.PRIVATE_IP_CIDR:
        return isPrivateCidr(val);
      case TextValidatorType.PRIVATE_IPV4_NETWORK_CIDR:
        return isPrivateCidr(val) && isNetworkAddress(val);
      default:
        return true;
    }
  }

  public read(o: any): this {
    super.read(o);

    if (Object.prototype.hasOwnProperty.call(o, 'subType')) {
      if (typeof o.subType === 'string') {
        this.subType = TextValidatorType[o.subType] as any as TextValidatorType;
      } else {
        this.subType = o.subType as TextValidatorType;
      }
    } else {
      this._subType = TextValidatorType.Generic;
    }

    if (Object.prototype.hasOwnProperty.call(o, 'minLength')) {
      this.minLength = o.minLength;
    }
    if (Object.prototype.hasOwnProperty.call(o, 'maxLength')) {
      this.maxLength = o.maxLength;
    }
    if (Object.prototype.hasOwnProperty.call(o, 'pattern')) {
      this.pattern = o.pattern;
    }
    if (Object.prototype.hasOwnProperty.call(o, 'multiLine')) {
      this.multiLine = o.multiLine;
    }
    return this;
  }

  /**
   * Writes the subtype and every setting that differs from the subtype's
   * defaults (pattern, minLength, maxLength, multiLine), so that reading the
   * result restores this validator. A removed pattern is written as ''.
   */
  public save(): any {
    const result = super.save();
    if (this._subType !== TextValidatorType.Generic) {
      result.subType = TextValidatorType[this._subType];
    }
    const defaults = new TextValidator(this._subType);
    if (this._pattern !== defaults._pattern) {
      result.pattern = this._pattern?.source ?? '';
    }
    if (this.minLength !== defaults.minLength) {
      result.minLength = this.minLength;
    }
    if (this.maxLength !== defaults.maxLength) {
      result.maxLength = this.maxLength;
    }
    if (this.multiLine !== defaults.multiLine) {
      result.multiLine = this.multiLine;
    }
    return result;
  }

  public get subType(): TextValidatorType {
    return this._subType;
  }

  public set subType(subType: TextValidatorType) {
    this._subType = subType;
    switch (subType) {
      case TextValidatorType.EMail: {
        this._pattern = emailPattern;
        this.minLength = 4;
        this.maxLength = DEFAULT_MAX_EMAIL_LENGTH;
        this.multiLine = false;
        break;
      }
      case TextValidatorType.Name: {
        this._pattern = namePattern;
        this.minLength = 2;
        this.maxLength = DEFAULT_MAX_NAME_LENGTH;
        this.multiLine = false;
        break;
      }
      case TextValidatorType.Word: {
        this._pattern = wordPattern;
        this.minLength = 1;
        this.maxLength = DEFAULT_MAX_WORD_LENGTH;
        this.multiLine = false;
        break;
      }
      case TextValidatorType.Uri: {
        this._pattern = uriPattern;
        this.minLength = 4;
        this.maxLength = DEFAULT_MAX_URI_LENGTH;
        this.multiLine = false;
        break;
      }
      case TextValidatorType.WebUrl: {
        this._pattern = webUrlPattern;
        this.minLength = 7;
        this.maxLength = DEFAULT_MAX_URI_LENGTH;
        this.multiLine = false;
        break;
      }
      case TextValidatorType.IP: {
        this._pattern = ipPattern;
        this.minLength = 7;
        this.maxLength = 15;
        this.multiLine = false;
        break;
      }
      case TextValidatorType.PRIVATE_IP: {
        this._pattern = privateIPv4Regex;
        this.minLength = 7;
        this.maxLength = 15;
        this.multiLine = false;
        break;
      }
      case TextValidatorType.PRIVATE_IP_CIDR: {
        this._pattern = ipv4HostCIDRRegex;
        this.minLength = 9;
        this.maxLength = 18;
        this.multiLine = false;
        break;
      }
      case TextValidatorType.PRIVATE_IPV4_NETWORK_CIDR: {
        this._pattern = ipv4HostCIDRRegex;
        this.minLength = 9;
        this.maxLength = 18;
        this.multiLine = false;
        break;
      }
      case TextValidatorType.CIDR: {
        this._pattern = cidrPattern;
        this.minLength = 9;
        this.maxLength = 18;
        this.multiLine = false;
        break;
      }
      case TextValidatorType.VLAN: {
        this._pattern = vlanPattern;
        this.minLength = 1;
        this.maxLength = 4;
        this.multiLine = false;
        break;
      }
      case TextValidatorType.MacAddress: {
        this._pattern = macAddressPattern;
        this.minLength = 12;
        this.maxLength = 17;
        this.multiLine = false;
        break;
      }
      case TextValidatorType.PhoneNumber: {
        this._pattern = phonePattern;
        this.minLength = 6;
        this.maxLength = 32;
        this.multiLine = false;
        break;
      }
      case TextValidatorType.CustomerEmail: {
        // Same shape as EMail; the dedicated subtype lets the UI render a
        // domain-restricted customer e-mail input (local part + org domain).
        this._pattern = emailPattern;
        this.minLength = 4;
        this.maxLength = DEFAULT_MAX_EMAIL_LENGTH;
        this.multiLine = false;
        break;
      }
    }
  }

  public get pattern(): RegExp | undefined {
    return this._pattern;
  }

  public set pattern(val: string | RegExp | undefined) {
    if (val === undefined || val === '') {
      this._pattern = undefined;
      return;
    }
    if (typeof val === 'string') {
      val = new RegExp(val, 's');
    }
    this._pattern = val;
  }
}
