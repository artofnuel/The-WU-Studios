/** URL-safe brief id, e.g. "wu-k7f2m9qa" (Web Crypto; no external dep). */
export function newBriefId(): string {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  const bytes = new Uint8Array(9);
  crypto.getRandomValues(bytes);
  let out = "";
  for (const byte of bytes) out += alphabet[byte % alphabet.length];
  return `wu-${out.slice(0, 3)}-${out.slice(3)}`;
}
