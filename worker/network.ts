/**
 * Who to count requests for: an IPv4 address, or the first half of an IPv6
 * one, because a home gets every address that shares that half.
 */
export function networkOf(address: string): string {
  if (!address.includes(":")) return address;
  const [start, end] = address.split("::");
  const head = start ? start.split(":") : [];
  const tail = end ? end.split(":") : [];
  const zeros = Array.from({ length: Math.max(0, 8 - head.length - tail.length) }, () => "0");
  return [...head, ...zeros, ...tail].slice(0, 4).join(":");
}
