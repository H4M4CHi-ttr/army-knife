/** Byte span for one dense glTF 2.0 accessor; no file or semantic validation. */
export const accessorComponents = {
  "5120": { name: "BYTE", bytes: 1 },
  "5121": { name: "UNSIGNED_BYTE", bytes: 1 },
  "5122": { name: "SHORT", bytes: 2 },
  "5123": { name: "UNSIGNED_SHORT", bytes: 2 },
  "5125": { name: "UNSIGNED_INT", bytes: 4 },
  "5126": { name: "FLOAT", bytes: 4 },
} as const;

export const accessorTypes = ["SCALAR", "VEC2", "VEC3", "VEC4", "MAT2", "MAT3", "MAT4"] as const;

export interface AccessorInput {
  type: (typeof accessorTypes)[number];
  component: keyof typeof accessorComponents;
  count: string;
  offset: string;
  viewOffset: string;
  viewLength: string;
  stride: string;
}

const shapes = {
  SCALAR: [1, 1], VEC2: [2, 1], VEC3: [3, 1], VEC4: [4, 1],
  MAT2: [2, 2], MAT3: [3, 3], MAT4: [4, 4],
} as const;

function uint32(text: string): number | null {
  if (!text.length || text.length > 10 || /[^0-9]/.test(text)) return null;
  const number = Number(text);
  return number <= 4294967295 ? number : null;
}

export function accessorLayout(input: AccessorInput) {
  if (!Object.hasOwn(shapes, input.type) || !Object.hasOwn(accessorComponents, input.component)) return null;
  const count = uint32(input.count), offset = uint32(input.offset);
  const viewOffset = uint32(input.viewOffset), length = uint32(input.viewLength);
  if (!count || offset === null || viewOffset === null || !length) return null;

  const [rows, columns] = shapes[input.type];
  const componentBytes = accessorComponents[input.component].bytes;
  const columnBytes = rows * componentBytes;
  const columnStride = columns > 1 ? Math.ceil(columnBytes / 4) * 4 : columnBytes;
  const packedBytes = columnBytes * columns;
  // Khronos glTF #2641 (2026-09-04): padded column size defines the full
  // matrix element, including its last column. Older validators differ.
  const elementBytes = columnStride * columns;
  const start = viewOffset + offset;
  if (offset % componentBytes || start % componentBytes || (columns > 1 && offset % 4)) return null;

  const stride = input.stride === "" ? elementBytes : uint32(input.stride);
  if (stride === null || stride < elementBytes ||
      (input.stride !== "" && (stride < 4 || stride > 252 || stride % 4))) return null;

  // Each input is bounded by uint32; the largest stride is 252, so the
  // products and sums below are exact safe integers without allocation.
  const span = stride * (count - 1) + elementBytes;
  const required = Math.max(offset + span, input.stride === "" ? 0 : stride);
  return { componentBytes, packedBytes, elementBytes, stride, span, required,
    start, end: start + span, remaining: length - required };
}
