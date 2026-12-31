function parseHexChannels(hex: string): readonly [number, number, number] {
  const normalized = hex.replace("#", "");
  return [
    Number.parseInt(normalized.slice(0, 2), 16),
    Number.parseInt(normalized.slice(2, 4), 16),
    Number.parseInt(normalized.slice(4, 6), 16),
  ];
}

/** Mixes two `#RRGGBB` colors linearly using the same per-channel rounding as `blood-native`. */
export function mixHex(
  baseHex: string,
  tintHex: string,
  amount: number,
): string {
  const [r1, g1, b1] = parseHexChannels(baseHex);
  const [r2, g2, b2] = parseHexChannels(tintHex);
  const k = Math.min(Math.max(amount, 0), 1);
  const mixChannel = (x: number, y: number) =>
    Math.floor(x + (y - x) * k + 0.5)
      .toString(16)
      .padStart(2, "0")
      .toUpperCase();
  return `#${mixChannel(r1, r2)}${mixChannel(g1, g2)}${mixChannel(b1, b2)}`;
}

export function withAlpha(hex: string, alpha: number): string {
  const [r, g, b] = parseHexChannels(hex);
  const clamped = Math.min(Math.max(alpha, 0), 1);
  return `rgba(${r}, ${g}, ${b}, ${clamped})`;
}
