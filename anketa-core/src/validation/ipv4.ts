// IPv4 helpers shared by the text validators and the network overlap check.
// All arithmetic is done on unsigned 32 bit values (`>>> 0`); with the signed
// `<<` of JavaScript, 255.0.0.0 and every /0 network came out negative.

const octet = '(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])';
const ipv4Regex = new RegExp(`^${octet}\\.${octet}\\.${octet}\\.${octet}$`);
const cidrRegex = new RegExp(
  `^${octet}\\.${octet}\\.${octet}\\.${octet}\\/(?:3[0-2]|[1-2]?[0-9])$`
);

export interface Ipv4Network {
  address: number;
  prefix: number;
  mask: number;
  network: number;
  broadcast: number;
}

// RFC 1918 private address blocks.
const PRIVATE_BLOCKS: Array<{ network: number; prefix: number }> = [
  { network: 0x0a000000, prefix: 8 }, // 10.0.0.0/8
  { network: 0xac100000, prefix: 12 }, // 172.16.0.0/12
  { network: 0xc0a80000, prefix: 16 }, // 192.168.0.0/16
];

export function isIpv4(value: string): boolean {
  return ipv4Regex.test(value);
}

export function isCidr(value: string): boolean {
  return cidrRegex.test(value);
}

export function ipv4ToInt(ip: string): number {
  return ip.split('.').reduce((acc, part) => acc * 256 + parseInt(part, 10), 0) >>> 0;
}

export function prefixToMask(prefix: number): number {
  return prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
}

export function parseCidr(cidr: string): Ipv4Network | undefined {
  if (!isCidr(cidr)) {
    return undefined;
  }
  const [ip, prefixStr] = cidr.split('/');
  const prefix = parseInt(prefixStr, 10);
  const address = ipv4ToInt(ip);
  const mask = prefixToMask(prefix);
  const network = (address & mask) >>> 0;
  const broadcast = (network | ~mask) >>> 0;
  return { address, prefix, mask, network, broadcast };
}

/** true if the address of the CIDR has no host bits set (e.g. 10.1.0.0/16, not 10.1.2.0/16). */
export function isNetworkAddress(cidr: string): boolean {
  const n = parseCidr(cidr);
  return n !== undefined && n.address === n.network;
}

export function isPrivateIpv4(ip: string): boolean {
  if (!isIpv4(ip)) {
    return false;
  }
  const address = ipv4ToInt(ip);
  return PRIVATE_BLOCKS.some((b) => (address & prefixToMask(b.prefix)) >>> 0 === b.network);
}

/** true if the whole CIDR range lies inside one RFC 1918 block (10.0.0.0/4 is not private). */
export function isPrivateCidr(cidr: string): boolean {
  const n = parseCidr(cidr);
  if (n === undefined) {
    return false;
  }
  return PRIVATE_BLOCKS.some(
    (b) => n.prefix >= b.prefix && (n.network & prefixToMask(b.prefix)) >>> 0 === b.network
  );
}

/** true if both CIDRs are valid and their address ranges intersect. */
export function cidrsOverlap(a: string, b: string): boolean {
  const na = parseCidr(a);
  const nb = parseCidr(b);
  if (na === undefined || nb === undefined) {
    return false;
  }
  return na.network <= nb.broadcast && nb.network <= na.broadcast;
}
