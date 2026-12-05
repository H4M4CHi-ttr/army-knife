export const JSON_PATCH_TARGET_SAMPLE = '{"items":["a","b","c"],"meta":{"x/y":{"n":1}}}';

export const JSON_PATCH_SAMPLE = JSON.stringify([
  { op: "move", from: "/items/0", path: "/items/2" },
  { op: "test", path: "/items/0", value: "b" },
  { op: "copy", from: "/meta/x~1y", path: "/meta/snapshot" },
  { op: "replace", path: "/meta/x~1y/n", value: 2 },
], null, 2);

export const JSON_PATCH_EXAMPLE_RESULT = '{"items":["b","c","a"],"meta":{"x/y":{"n":2},"snapshot":{"n":1}}}';
