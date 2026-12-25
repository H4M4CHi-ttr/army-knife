// A normalized list needs at most 256 three-digit IDs and 255 separators.
export const affinityInputLimit = 1024;

function parseList(text: string) {
  let mask = 0n;
  for (const item of text.split(",")) {
    const match = /^(0|[1-9][0-9]{0,2})(?:-(0|[1-9][0-9]{0,2}))?$/u.exec(item);
    if (!match) return null;
    const start = Number(match[1]);
    const end = Number(match[2] ?? match[1]);
    if (end < start || end > 255) return null;
    mask |= ((1n << BigInt(end - start + 1)) - 1n) << BigInt(start);
  }
  return mask;
}

export function cpuAffinity(text: string) {
  if (text.length > affinityInputLimit) return null;
  // Require the prefix so a bare "10" always selects CPU 10.
  const isHex = /^0[xX][0-9a-fA-F]{1,64}$/u.test(text);
  const mask = isHex ? BigInt(text) : parseList(text);
  if (!mask) return null;

  const ranges: string[] = [];
  let count = 0;
  let start = 0;
  const bits = mask.toString(2);
  // One extra iteration closes the run containing the highest set bit.
  for (let cpu = 0; cpu <= bits.length; cpu++) {
    if (bits[bits.length - 1 - cpu] === "1") {
      count++;
    } else {
      if (start < cpu) ranges.push(start === cpu - 1 ? String(start) : start + "-" + (cpu - 1));
      start = cpu + 1;
    }
  }
  const list = ranges.join(",");
  const hex = "0x" + mask.toString(16);
  return { list, hex, count, output: isHex ? list : hex };
}
