import { ValidatorType } from '../base';
import { NetworksNoOverlapValidator } from './ip_comparison';

// Minimal stubs for dependencies
class DummyFact {
  // Implement only what's needed for ValidationContext
}
class DummyExecutionContext {}

describe('NetworksNoOverlapValidator', () => {
  let ctx: DummyExecutionContext;
  let fact: DummyFact;

  beforeEach(() => {
    ctx = new DummyExecutionContext();
    fact = new DummyFact();
  });

  it('should pass when networks do not overlap', () => {
    const validator = new NetworksNoOverlapValidator(ValidatorType.IpComparison);
    validator.cidr = '192.168.1.0/24';
    validator.compareWith = '192.168.2.0/24';

    const result = validator.validate(ctx as any, fact as any);
    expect(result.diagnostics).toHaveLength(0);
  });

  it('should fail when networks overlap', () => {
    const validator = new NetworksNoOverlapValidator(ValidatorType.IpComparison);
    validator.cidr = '192.168.1.0/24';
    validator.compareWith = '192.168.1.128/25';

    const result = validator.validate(ctx as any, fact as any);
    expect(result.diagnostics).toHaveLength(1);
    expect(result.diagnostics[0].summary).toBe(NetworksNoOverlapValidator.error_invalid_cidr_long);
  });

  it('should fail when cidrA is invalid', () => {
    const validator = new NetworksNoOverlapValidator(ValidatorType.IpComparison);
    validator.cidr = '192.168.1.0/33'; // Invalid prefix
    validator.compareWith = '192.168.2.0/24';

    const result = validator.validate(ctx as any, fact as any);
    expect(result.diagnostics).toHaveLength(1);
    expect(result.diagnostics[0].summary).toBe(NetworksNoOverlapValidator.error_invalid_cidr_long);
  });

  it('should fail when cidrB is invalid', () => {
    const validator = new NetworksNoOverlapValidator(ValidatorType.IpComparison);
    validator.cidr = '192.168.1.0/24';
    validator.compareWith = '192.168.2.0/33'; // Invalid prefix

    const result = validator.validate(ctx as any, fact as any);
    expect(result.diagnostics).toHaveLength(1);
    expect(result.diagnostics[0].summary).toBe(NetworksNoOverlapValidator.error_invalid_cidr_long);
  });

  it('should fail when cidrA or cidrB is missing', () => {
    const validator = new NetworksNoOverlapValidator(ValidatorType.IpComparison);
    validator.cidr = undefined;
    validator.compareWith = '192.168.2.0/24';

    let result = validator.validate(ctx as any, fact as any);
    expect(result.diagnostics).toHaveLength(1);
    expect(result.diagnostics[0].summary).toBe(NetworksNoOverlapValidator.error_invalid_cidr_long);

    validator.cidr = '192.168.1.0/24';
    validator.compareWith = undefined;

    result = validator.validate(ctx as any, fact as any);
    expect(result.diagnostics).toHaveLength(1);
    expect(result.diagnostics[0].summary).toBe(NetworksNoOverlapValidator.error_invalid_cidr_long);
  });

  it('should serialize and deserialize correctly', () => {
    const validator = new NetworksNoOverlapValidator(ValidatorType.IpComparison);
    validator.cidr = '10.0.0.0/8';
    validator.compareWith = '192.168.0.0/16';

    const saved = validator.save();
    const validator2 = new NetworksNoOverlapValidator();
    validator2.read(saved);

    expect(validator2.cidr).toBe('10.0.0.0/8');
    expect(validator2.compareWith).toBe('192.168.0.0/16');
    expect(validator2.type).toBe(ValidatorType.IpComparison);
  });
});
