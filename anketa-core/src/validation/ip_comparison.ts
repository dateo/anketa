import { EvaluatorValue, Fact, ValidatorType } from '../base';
import { MessageCollection, TextMessage, Translation } from '../i18n';
import { ExecutionContext } from '../runtime';
import { ValidationContext } from './context';
import { ValidationError } from './errors';
import { Validator } from './validator';

export class NetworksNoOverlapValidator extends Validator {
  cidr?: string;
  compareWith?: string;
  cidrName: TextMessage = [new Translation('en', `CIDR A`), new Translation('de', `CIDR A`)];
  compareWithName: TextMessage = [new Translation('en', `CIDR B`), new Translation('de', `CIDR B`)];

  static readonly error_overlap_long = 'default/validators/networks/errors/overlap/long';
  static readonly error_invalid_cidr_long = 'default/validators/networks/errors/invalid_cidr/long';

  constructor(type?: ValidatorType) {
    super(type !== undefined ? type : ValidatorType.IpComparison);
  }

  public validate(ctx: ExecutionContext, fact: Fact<EvaluatorValue>): ValidationContext {
    const result = new ValidationContext(fact);
    MessageCollection.Global.setTranslations(NetworksNoOverlapValidator.error_overlap_long, [
      new Translation(
        'en',
        `The ${this.cidrName} have overlap IP Range with  ${this.compareWithName}`
      ),
      new Translation(
        'de',
        `Der ${this.cidrName} hat einen überlappenden IP-Bereich mit ${this.compareWithName}`
      ),
    ]);

    MessageCollection.Global.setTranslations(NetworksNoOverlapValidator.error_invalid_cidr_long, [
      new Translation(
        'en',
        `${this.cidrName} or ${this.compareWithName} is not a Valid IPv4 Network CIDR`
      ),
      new Translation(
        'de',
        `${this.cidrName} oder ${this.compareWithName} ist keine gültige IPv4-Netzwerk-CIDR`
      ),
    ]);

    if (!this.cidr) {
      result.diagnostics.push(
        new ValidationError(
          NetworksNoOverlapValidator.error_invalid_cidr_long,
          'cidrA missing or empty',
          this
        )
      );
    }
    if (!this.compareWith) {
      result.diagnostics.push(
        new ValidationError(
          NetworksNoOverlapValidator.error_invalid_cidr_long,
          'cidrB missing or empty',
          this
        )
      );
    }

    if (this.cidr && !isValidCidr(this.cidr)) {
      result.diagnostics.push(
        new ValidationError(
          NetworksNoOverlapValidator.error_invalid_cidr_long,
          `cidrA "${this.cidr}" is not a valid CIDR`,
          this
        )
      );
    }
    if (this.compareWith && !isValidCidr(this.compareWith)) {
      result.diagnostics.push(
        new ValidationError(
          NetworksNoOverlapValidator.error_invalid_cidr_long,
          `cidrB "${this.compareWith}" is not a valid CIDR`,
          this
        )
      );
    }

    if (this.cidr && this.compareWith && isValidCidr(this.cidr) && isValidCidr(this.compareWith)) {
      try {
        if (!networksDoNotOverlap(this.cidr, this.compareWith)) {
          result.diagnostics.push(
            new ValidationError(
              NetworksNoOverlapValidator.error_overlap_long,
              'CIDRs overlap',
              this
            )
          );
        }
      } catch (e) {
        result.diagnostics.push(
          new ValidationError(
            NetworksNoOverlapValidator.error_overlap_long,
            'Error during overlap check',
            this,
            e
          )
        );
      }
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

const cidrRegex =
  /^(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;

function isValidCidr(cidr: string): boolean {
  return cidrRegex.test(cidr);
}

const ipToInt = (ip: string): number => {
  return ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0);
};

function networksDoNotOverlap(cidrA: string, cidrB: string): boolean {
  const parseCidr = (cidr: string) => {
    const [ip, prefixStr] = cidr.split('/');
    const prefix = parseInt(prefixStr, 10);
    const net = ipToInt(ip);
    const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    const network = net & mask;
    const broadcast = network | (~mask >>> 0);
    return { network, broadcast };
  };

  if (!isValidCidr(cidrA) || !isValidCidr(cidrB)) {
    return !isValidCidr(cidrA) || !isValidCidr(cidrB);
  }

  const a = parseCidr(cidrA);
  const b = parseCidr(cidrB);

  return a.broadcast < b.network || b.broadcast < a.network;
}
