// The further from the selected one, the fainter
export function fade(offset: number, strength = 1) {
  return Math.max(0, 1 - Math.abs(offset) * 0.2 * strength);
}
