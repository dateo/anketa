import { EvaluatorValue, Fact, ValidatorType } from '../base';
import { MessageCollection, TextMessage, Translation } from '../i18n';
import { ExecutionContext } from '../runtime';
import { ValidationContext } from './context';
import { ValidationError } from './errors';
import { Validator } from './validator';
import { cidrsOverlap, isCidr } from './ipv4';

let instanceCounter = 0;

export class NetworksNoOverlapValidator extends Validator {
  cidr?: string;
  compareWith?: string;
  // Shown in the messages; callers should set the question titles. The
  // defaults read naturally when they don't ("The value is not a valid ...").
  cidrName: TextMessage = [new Translation('en', 'The value'), new Translation('de', 'Der Wert')];
  compareWithName: TextMessage = [
    new Translation('en', 'the other network'),
    new Translation('de', 'dem anderen Netzwerk'),
  ];

  static readonly error_overlap_long = 'default/validators/networks/errors/overlap/long';
  static readonly error_invalid_cidr_long = 'default/validators/networks/errors/invalid_cidr/long';

  // The messages embed the question names, so each validator instance needs
  // its own message keys; a shared key showed the names of whichever
  // validator ran last.
  private readonly instanceId = ++instanceCounter;

  constructor(type?: ValidatorType) {
    super(type !== undefined ? type : ValidatorType.IpComparison);
  }

  public get overlapMessageKey(): string {
    return `${NetworksNoOverlapValidator.error_overlap_long}/${this.instanceId}`;
  }

  public get invalidCidrMessageKey(): string {
    return `${NetworksNoOverlapValidator.error_invalid_cidr_long}/${this.instanceId}`;
  }

  public validate(ctx: ExecutionContext, fact: Fact<EvaluatorValue>): ValidationContext {
    const result = new ValidationContext(fact);
    // The names are TextMessages (usually Translation[]); interpolating them
    // directly printed "CIDR A,CIDR A". Pick the text for each language.
    const nameA = (lang: string): string => textFor(this.cidrName, lang);
    const nameB = (lang: string): string => textFor(this.compareWithName, lang);
    MessageCollection.Global.setTranslations(this.overlapMessageKey, [
      new Translation('en', `${nameA('en')} overlaps the IP range of ${nameB('en')}`),
      new Translation(
        'de',
        `${nameA('de')} hat einen überlappenden IP-Bereich mit ${nameB('de')}`
      ),
    ]);

    MessageCollection.Global.setTranslations(this.invalidCidrMessageKey, [
      new Translation('en', `${nameA('en')} is not a valid IPv4 network CIDR`),
      new Translation('de', `${nameA('de')} ist keine gültige IPv4-Netzwerk-CIDR`),
    ]);

    // The network being checked is the question's own answer, unless a caller
    // pinned `cidr` explicitly. Before, only `cidr`/`compareWith` were read -
    // and nothing set them (the catalog wiring is disabled) - so every answer,
    // valid or not, was reported as an invalid CIDR.
    const own = (this.cidr ?? factText(fact)).trim();
    const other = (this.compareWith ?? '').trim();

    // Empty is not "invalid": whether an answer is required is decided
    // elsewhere. Nothing to compare against means only the format is checked.
    if (own === '') {
      return result;
    }
    if (!isValidCidr(own)) {
      result.diagnostics.push(
        new ValidationError(
          this.invalidCidrMessageKey,
          `cidr "${own}" is not a valid CIDR`,
          this
        )
      );
      return result;
    }

    if (other !== '' && isValidCidr(other) && cidrsOverlap(own, other)) {
      result.diagnostics.push(new ValidationError(this.overlapMessageKey, 'CIDRs overlap', this));
    }

    return result;
  }

  public read(o: any): this {
    super.read(o);
    if (Object.prototype.hasOwnProperty.call(o, 'cidrA')) {
      this.cidr = o.cidrA;
    }
    if (Object.prototype.hasOwnProperty.call(o, 'cidrB')) {
      this.compareWith = o.cidrB;
    }
    return this;
  }

  public save(): any {
    const result = super.save();
    if (this.cidr) {
      result.cidrA = this.cidr;
    }
    if (this.compareWith) {
      result.cidrB = this.compareWith;
    }
    return result;
  }
}

const textFor = (msg: TextMessage, lang: string): string => {
  if (typeof msg === 'string') {
    return msg;
  }
  if (Array.isArray(msg)) {
    const hit = msg.find((t) => t.language === lang) ?? msg[0];
    return hit ? hit.message : '';
  }
  if (msg instanceof Translation) {
    return msg.message;
  }
  return String(msg);
};

const factText = (fact: Fact<EvaluatorValue> | undefined): string => {
  const raw = (fact as { raw?: unknown } | undefined)?.raw;
  return raw === undefined || raw === null ? '' : String(raw);
};

function isValidCidr(cidr: string): boolean {
  return isCidr(cidr);
}

/** @deprecated use cidrsOverlap from './ipv4' */
export function networksDoNotOverlap(cidrA: string, cidrB: string): boolean {
  return !cidrsOverlap(cidrA, cidrB);
}
