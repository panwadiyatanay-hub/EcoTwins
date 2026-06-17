/**
 * Safely converts a raw value into a finite number.
 * @param {unknown} value - The value to convert.
 * @param {number} [fallback=0] - The fallback value if conversion fails.
 * @returns {number} The parsed finite number or fallback.
 */
export function toFiniteNumber(value, fallback = 0) {
  if (value === null || value === undefined) {
    return fallback;
  }
  const parsed = typeof value === 'number' ? value : Number.parseFloat(String(value));
  return Number.isFinite(parsed) ? parsed : fallback;
}

/**
 * Clamps a number between a minimum and maximum value.
 * @param {number} value - The value to clamp.
 * @param {number} min - The minimum bound.
 * @param {number} max - The maximum bound.
 * @returns {number} The clamped value.
 */
export function clampNumber(value, min, max) {
  const num = toFiniteNumber(value, 0);
  return Math.min(Math.max(num, min), max);
}
