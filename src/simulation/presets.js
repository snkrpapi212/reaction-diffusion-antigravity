/**
 * Presets for the Gray-Scott Reaction-Diffusion model.
 * Each preset defines 'f' (feed rate) and 'k' (kill rate) values.
 */
export const PRESETS = {
  coral: { f: 0.0545, k: 0.062 },
  spots: { f: 0.035, k: 0.065 },
  stripes: { f: 0.022, k: 0.051 },
  mitosis: { f: 0.028, k: 0.062 },
  labyrinth: { f: 0.029, k: 0.057 },
  worms: { f: 0.078, k: 0.061 },
};

/**
 * Gets a preset by name.
 * @param {string} name - The name of the preset.
 * @returns {object} The preset object with f and k values.
 */
export const getPreset = (name) => {
  return PRESETS[name] || PRESETS.coral;
};
