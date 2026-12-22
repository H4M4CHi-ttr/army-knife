// SQLite file format §1.6. The ninth byte has no continuation bit.
function encode(rowid: bigint) {
  let n = BigInt.asUintN(64, rowid);
  const wide = n >= 1n << 56n;
  const bytes = [Number(n & (wide ? 255n : 127n))];
  n >>= wide ? 8n : 7n;
  while (wide ? bytes.length < 9 : n !== 0n) {
    bytes.unshift(128 | Number(n & 127n));
    n >>= 7n;
  }
  return bytes.map(byte => byte.toString(16).padStart(2, "0")).join(" ").toUpperCase();
}

export function fromRowid(text: string) {
  if (text.length > 20 || !/^-?[0-9]+$/u.test(text)) return null;
  const rowid = BigInt(text);
  return rowid === BigInt.asIntN(64, rowid) ? encode(rowid) : null;
}

export function fromHex(text: string) {
  if (text.length > 26 || !/^[\da-f]{2}(?: ?[\da-f]{2}){0,8}$/iu.test(text)) return null;
  const hex = text.replaceAll(" ", "").toUpperCase();
  let n = 0n;
  for (let i = 0; i < hex.length; i += 2) {
    const byte = parseInt(hex.slice(i, i + 2), 16);
    if (i === 16) n = (n << 8n) | BigInt(byte);
    else {
      if ((byte < 128) !== (i + 2 === hex.length)) return null;
      n = (n << 7n) | BigInt(byte & 127);
    }
  }
  const rowid = BigInt.asIntN(64, n);
  // Reject redundant leading groups instead of silently shortening the input.
  return encode(rowid).replaceAll(" ", "") === hex ? rowid.toString() : null;
}
