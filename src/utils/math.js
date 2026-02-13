/**
 * Utility mathematical functions for the simulation.
 */

/**
 * Clamps a number between a minimum and maximum value.
 * @param {number} value - The value to clamp.
 * @param {number} min - The minimum bound.
 * @param {number} max - The maximum bound.
 * @returns {number} The clamped value.
 */
export const clamp = (value, min, max) => {
  return Math.max(min, Math.min(max, value));
};

/**
 * Linearly interpolates between two values.
 * @param {number} a - Start value.
 * @param {number} b - End value.
 * @param {number} t - Interpolation factor (0-1).
 * @returns {number} Interpolated value.
 */
export const lerp = (a, b, t) => {
  return a + (b - a) * t;
};
