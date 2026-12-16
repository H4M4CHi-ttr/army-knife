export const PG_NUMERIC_SAMPLE = { value: "999.995", precision: "5", scale: "2" };
export type NumericInput = typeof PG_NUMERIC_SAMPLE;
export const fieldLimits = { value: 2048, precision: 4, scale: 5 } satisfies Record<keyof NumericInput, number>;

type Preview =
  | { kind: "invalid"; field: keyof NumericInput }
  | {
      kind: "result";
      rounded: string;
      changed: boolean;
      overflow: boolean;
      minimumPrecision: number;
      maxAbsolute: string;
      step: string;
    };

function formatMagnitude(digits: string, scale: number): string {
  if (scale <= 0) return digits === "0" ? "0" : digits + "0".repeat(-scale);
  const padded = digits.padStart(scale + 1, "0");
  return padded.slice(0, -scale) + "." + padded.slice(-scale);
}

export function previewPgNumeric(input: NumericInput): Preview {
  const { value } = input;
  if (!/^[0-9]{1,4}$/u.test(input.precision) || Number(input.precision) < 1 || Number(input.precision) > 1000) {
    return { kind: "invalid", field: "precision" };
  }
  if (!/^[+-]?[0-9]{1,4}$/u.test(input.scale) || Math.abs(Number(input.scale)) > 1000) {
    return { kind: "invalid", field: "scale" };
  }
  if (value.length > fieldLimits.value || !/^[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)$/u.test(value)) {
    return { kind: "invalid", field: "value" };
  }

  const precision = Number(input.precision);
  const scale = Number(input.scale);
  const [whole, fraction = ""] = value.replace(/^[+-]/u, "").split(".");
  // Count units of 10^-scale. Rounding the absolute value first makes both signs tie away from zero.
  const numerator = BigInt(whole + fraction) * 10n ** BigInt(Math.max(0, scale - fraction.length));
  const denominator = 10n ** BigInt(Math.max(0, fraction.length - scale));
  const units = (numerator + denominator / 2n) / denominator;
  const digits = units.toString();
  return {
    kind: "result",
    rounded: (value.startsWith("-") && units !== 0n ? "-" : "") + formatMagnitude(digits, scale),
    changed: numerator % denominator !== 0n,
    overflow: digits.length > precision,
    minimumPrecision: digits.length,
    maxAbsolute: formatMagnitude("9".repeat(precision), scale),
    step: formatMagnitude("1", scale),
  };
}
