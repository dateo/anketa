import { EvaluatorValue, Fact, ValidatorType } from '../base';
import { ExecutionContext } from '../runtime';
import { ValidationContext } from './context';
import { ValidationError } from './errors';
import { Validator } from './validator';

export class NetworksNoOverlapValidator extends Validator {
  cidrA?: string;
  cidrB?: string;

  static readonly error_overlap = 'default/validators/networks/errors/overlap';
  static readonly error_invalid_cidr = 'default/validators/networks/errors/invalid_cidr';

  constructor(type?: ValidatorType) {
    super(type !== undefined ? type : ValidatorType.IpComparison);
  }

  public validate(ctx: ExecutionContext, fact: Fact<EvaluatorValue>): ValidationContext {
    const result = new ValidationContext(fact);

    if (!this.cidrA || !this.cidrB) {
      result.diagnostics.push(
        new ValidationError(NetworksNoOverlapValidator.error_invalid_cidr, undefined, this)
      );
      return result;
    }

    try {
      if (!networksDoNotOverlap(this.cidrA, this.cidrB)) {
        result.diagnostics.push(
          new ValidationError(NetworksNoOverlapValidator.error_overlap, undefined, this)
        );
      }
    } catch (e) {
      result.diagnostics.push(
        new ValidationError(NetworksNoOverlapValidator.error_invalid_cidr, undefined, this, e)
      );
    }
    return result;
  }

  public read(o: any): this {
    super.read(o);
    if (Object.prototype.hasOwnProperty.call(o, 'cidrA')) {
      this.cidrA = o.cidrA;
    }
    if (Object.prototype.hasOwnProperty.call(o, 'cidrB')) {
      this.cidrB = o.cidrB;
    }
    return this;
  }

  public save(): any {
    const result = super.save();
    if (this.cidrA) {
      result.cidrA = this.cidrA;
    }
    if (this.cidrB) {
      result.cidrB = this.cidrB;
    }
    return result;
  }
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

  const cidrRegex =
    /^(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
  if (!cidrRegex.test(cidrA) || !cidrRegex.test(cidrB)) {
    throw new Error('Invalid CIDR format');
  }

  const a = parseCidr(cidrA);
  const b = parseCidr(cidrB);

  if (a.broadcast < b.network || b.broadcast < a.network) {
    return true;
  }
  return false;
}
