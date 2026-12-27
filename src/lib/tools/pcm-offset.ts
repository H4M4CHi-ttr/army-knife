/** Interpret offsets relative to the first interleaved payload byte; no audio processing. */
export const containerBits = [8, 16, 24, 32, 64] as const;

export function locatePcmByte(offsetText: string, channelsText: string, bits: number) {
  if (!offsetText.length || offsetText.length > 20 || /[^0-9]/.test(offsetText) ||
      !channelsText.length || channelsText.length > 2 || /[^0-9]/.test(channelsText) ||
      !containerBits.some(width => width === bits)) return null;

  const channels = BigInt(channelsText);
  if (channels < 1n || channels > 64n) return null;
  const sampleBytes = BigInt(bits / 8), frameBytes = sampleBytes * channels;
  const offset = BigInt(offsetText), within = offset % frameBytes;
  const start = offset - within;
  return { frame: offset / frameBytes, channel: within / sampleBytes + 1n,
    sampleByte: within % sampleBytes, frameBytes, start, end: start + frameBytes };
}
