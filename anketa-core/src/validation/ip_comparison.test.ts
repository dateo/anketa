import { ValidatorType } from '../base';
import { MessageCollection } from '../i18n';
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
    expect(result.diagnostics[0].summary).toBe(validator.overlapMessageKey);
  });

  it('should fail when cidrA is invalid', () => {
    const validator = new NetworksNoOverlapValidator(ValidatorType.IpComparison);
    validator.cidr = '192.168.1.0/33'; // Invalid prefix
    validator.compareWith = '192.168.2.0/24';

    const result = validator.validate(ctx as any, fact as any);
    expect(result.diagnostics).toHaveLength(1);
    expect(result.diagnostics[0].summary).toBe(validator.invalidCidrMessageKey);
  });

  it('should not blame this answer for an invalid comparison network', () => {
    // The comparison network is another question's answer and is validated
    // there; reporting it on this field would point the user at the wrong input.
    const validator = new NetworksNoOverlapValidator(ValidatorType.IpComparison);
    validator.cidr = '192.168.1.0/24';
    validator.compareWith = '192.168.2.0/33'; // Invalid prefix

    const result = validator.validate(ctx as any, fact as any);
    expect(result.diagnostics).toHaveLength(0);
  });

  it('should not report an empty value or a missing comparison network', () => {
    const validator = new NetworksNoOverlapValidator(ValidatorType.IpComparison);
    // Empty answer: "required" is decided elsewhere, it is not an invalid CIDR.
    expect(validator.validate(ctx as any, { raw: '' } as any).diagnostics).toHaveLength(0);
    expect(validator.validate(ctx as any, { raw: undefined } as any).diagnostics).toHaveLength(0);

    // Nothing to compare against: only the format is checked.
    validator.cidr = '192.168.1.0/24';
    validator.compareWith = undefined;
    expect(validator.validate(ctx as any, fact as any).diagnostics).toHaveLength(0);
  });

  it("should validate the question's own answer when cidr is not pinned", () => {
    // Regression: nothing sets `cidr` in the catalog, so every answer -
    // valid or not - used to fail as "CIDR A,CIDR A oder CIDR B,CIDR B ...".
    const validator = new NetworksNoOverlapValidator(ValidatorType.IpComparison);
    expect(validator.validate(ctx as any, { raw: '10.20.0.0/16' } as any).diagnostics).toHaveLength(
      0
    );
    expect(
      validator.validate(ctx as any, { raw: ' 10.20.0.0/16 ' } as any).diagnostics
    ).toHaveLength(0);

    const invalid = validator.validate(ctx as any, { raw: '10.20.0.0/40' } as any);
    expect(invalid.diagnostics).toHaveLength(1);
    expect(invalid.diagnostics[0].summary).toBe(validator.invalidCidrMessageKey);

    validator.compareWith = '10.20.128.0/17';
    const overlap = validator.validate(ctx as any, { raw: '10.20.0.0/16' } as any);
    expect(overlap.diagnostics).toHaveLength(1);
    expect(overlap.diagnostics[0].summary).toBe(validator.overlapMessageKey);
  });

  it('should render readable names in the messages', () => {
    const validator = new NetworksNoOverlapValidator(ValidatorType.IpComparison);
    validator.validate(ctx as any, { raw: 'nope' } as any);
    const message = MessageCollection.Global.get(validator.invalidCidrMessageKey) as any;
    const de = message.translations.get('de') as string;
    const en = message.translations.get('en') as string;
    expect(de).toBe('Der Wert ist keine gültige IPv4-Netzwerk-CIDR');
    expect(en).toBe('The value is not a valid IPv4 network CIDR');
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

describe('package root', () => {
  it('exports NetworksNoOverlapValidator', async () => {
    const root = await import('../index');
    expect(root.NetworksNoOverlapValidator).toBe(NetworksNoOverlapValidator);
  });
});
