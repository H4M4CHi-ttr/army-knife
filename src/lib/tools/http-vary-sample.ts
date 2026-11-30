export const HTTP_VARY_SAMPLE = {
  vary: "Vary: Accept-Language, Accept-Encoding, X-Region, X-View",
  original: "Accept-Language: EN-US\nAccept-Language: fr;q=0.5\nAccept-Encoding: gzip\nX-View: compact",
  later: "accept-language: en-us, FR;q=0.500\nAccept-Encoding: br\nX-View: Compact",
} as const;
