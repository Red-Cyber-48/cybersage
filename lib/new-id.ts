/**
 * A random identifier (UUID version 4).
 * crypto.randomUUID() is missing from older browsers, and from every browser when the site is
 * opened without https, for example from a phone at http://192.168.1.20:3000.
 */
export function newId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  // These two bytes tell which kind of identifier it is.
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return hex.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
}
