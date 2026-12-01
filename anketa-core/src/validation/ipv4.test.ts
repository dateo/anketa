import { TextValidatorType } from '../base';
import { Fact } from '../base/fact';
import { DefaultCatalog } from '../default_catalog';
import { ExecutionContext } from '../runtime/execution_context';
import {
  cidrsOverlap,
  ipv4ToInt,
  isNetworkAddress,
  isPrivateCidr,
  isPrivateIpv4,
  parseCidr,
} from './ipv4';
import { TextValidator } from './text_validator';

describe('ipv4 helpers', () => {
  test('unsigned arithmetic', () => {
    expect(ipv4ToInt('255.255.255.255')).toBe(0xffffffff);
    expect(ipv4ToInt('255.0.0.0')).toBe(0xff000000);
    expect(parseCidr('0.0.0.0/0')).toMatchObject({ network: 0, broadcast: 0xffffffff });
    expect(parseCidr('10.0.0.0/33')).toBeUndefined();
  });

  test('overlap', () => {
    expect(cidrsOverlap('0.0.0.0/0', '10.0.0.0/8')).toBe(true);
    expect(cidrsOverlap('10.0.0.0/8', '10.20.0.0/16')).toBe(true);
    expect(cidrsOverlap('192.168.1.0/24', '192.168.2.0/24')).toBe(false);
    expect(cidrsOverlap('192.168.1.0/25', '192.168.1.128/25')).toBe(false);
    expect(cidrsOverlap('200.0.0.0/8', '200.255.255.255/32')).toBe(true);
  });

  test('private ranges', () => {
    expect(isPrivateIpv4('10.0.0.1')).toBe(true);
    expect(isPrivateIpv4('172.31.255.255')).toBe(true);
    expect(isPrivateIpv4('172.32.0.1')).toBe(false);
    expect(isPrivateIpv4('8.8.8.8')).toBe(false);
    expect(isPrivateCidr('10.0.0.0/8')).toBe(true);
    expect(isPrivateCidr('10.0.0.0/4')).toBe(false);
    expect(isPrivateCidr('172.16.0.0/12')).toBe(true);
    expect(isPrivateCidr('172.16.0.0/11')).toBe(false);
    expect(isNetworkAddress('192.168.1.128/25')).toBe(true);
    expect(isNetworkAddress('10.1.2.0/8')).toBe(false);
  });
});

describe('TextValidator network subtypes', () => {
  const ctx = new ExecutionContext(DefaultCatalog.instance);
  const valid = (type: TextValidatorType, value: string): boolean =>
    new TextValidator(type).validate(ctx, new Fact(value)).valid;

  test('private ip', () => {
    expect(valid(TextValidatorType.PRIVATE_IP, '10.0.0.1')).toBe(true);
    expect(valid(TextValidatorType.PRIVATE_IP, '192.168.178.1')).toBe(true);
    expect(valid(TextValidatorType.PRIVATE_IP, '8.8.8.8')).toBe(false);
  });

  test('private host cidr', () => {
    expect(valid(TextValidatorType.PRIVATE_IP_CIDR, '10.0.0.0/8')).toBe(true);
    expect(valid(TextValidatorType.PRIVATE_IP_CIDR, '10.1.2.3/24')).toBe(true);
    expect(valid(TextValidatorType.PRIVATE_IP_CIDR, '10.1.2.3/4')).toBe(false);
  });

  test('private network cidr', () => {
    expect(valid(TextValidatorType.PRIVATE_IPV4_NETWORK_CIDR, '10.0.0.0/8')).toBe(true);
    expect(valid(TextValidatorType.PRIVATE_IPV4_NETWORK_CIDR, '192.168.1.128/25')).toBe(true);
    expect(valid(TextValidatorType.PRIVATE_IPV4_NETWORK_CIDR, '10.1.2.0/8')).toBe(false);
    expect(valid(TextValidatorType.PRIVATE_IPV4_NETWORK_CIDR, '8.8.8.0/24')).toBe(false);
  });

  test('vlan', () => {
    const ok = (v: number): boolean => valid(TextValidatorType.VLAN, `${v}`);
    for (let v = 1; v <= 4094; v++) {
      expect(ok(v)).toBe(true);
    }
    expect(ok(0)).toBe(false);
    expect(ok(4095)).toBe(false);
    expect(valid(TextValidatorType.VLAN, '000')).toBe(false);
  });

  test('mac address', () => {
    expect(valid(TextValidatorType.MacAddress, 'aa:bb:cc:dd:ee:ff')).toBe(true);
    expect(valid(TextValidatorType.MacAddress, 'AA-BB-CC-DD-EE-FF')).toBe(true);
    expect(valid(TextValidatorType.MacAddress, 'aabb.ccdd.eeff')).toBe(true);
    expect(valid(TextValidatorType.MacAddress, 'aabbccddeeff')).toBe(true);
    expect(valid(TextValidatorType.MacAddress, 'aa:bb-cc:dd-ee:ff')).toBe(false);
  });

  test('phone has 6-15 digits', () => {
    expect(valid(TextValidatorType.PhoneNumber, '123456')).toBe(true);
    expect(valid(TextValidatorType.PhoneNumber, '+49 (351) 123-4567')).toBe(true);
    expect(valid(TextValidatorType.PhoneNumber, '12345')).toBe(false);
    expect(valid(TextValidatorType.PhoneNumber, '1234567890123456')).toBe(false);
  });

  test('email is anchored', () => {
    expect(valid(TextValidatorType.EMail, 'a@example.org')).toBe(true);
    expect(valid(TextValidatorType.EMail, 'not an a@example.org address')).toBe(false);
  });

  test('name accepts apostrophes and does not backtrack', () => {
    expect(valid(TextValidatorType.Name, "O'Brien")).toBe(true);
    expect(valid(TextValidatorType.Name, 'Anne-Marie')).toBe(true);
    const start = Date.now();
    expect(valid(TextValidatorType.Name, 'a'.repeat(28) + '!')).toBe(false);
    expect(Date.now() - start).toBeLessThan(500);
  });
});
