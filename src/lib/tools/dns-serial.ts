const modulus = 2 ** 32;
const half = modulus / 2;
export const serialDigits = 10;
export const serialSample = { current: "4294967294", candidate: "1" };

export function parseSerial(value: string) {
  if (value.length > serialDigits || !/^[0-9]+$/u.test(value)) return null;
  const serial = Number(value);
  return serial < modulus ? serial : null;
}

export function compareSerial(current: string, candidate: string) {
  const a = parseSerial(current);
  const b = parseSerial(candidate);
  if (a === null || b === null) return null;

  // RFC 1982 §3.2. All intermediates fit within 33 bits and are exact.
  const distance = (b - a + modulus) % modulus;
  const order = distance === 0 ? "same" : distance === half ? "undefined" : distance < half ? "newer" : "older";
  const first = (a + 1) % modulus;
  const last = (a + half - 1) % modulus;
  const ranges = first <= last ? [[first, last]] : [[first, modulus - 1], [0, last]];
  return { distance, order, ranges };
}
