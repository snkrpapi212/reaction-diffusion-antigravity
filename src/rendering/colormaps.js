const hexToRgb = (hex) => {
  const r = parseInt(hex.substring(1, 3), 16);
  const g = parseInt(hex.substring(3, 5), 16);
  const b = parseInt(hex.substring(5, 7), 16);
  return [r, g, b];
};

const createLUT = (colors) => {
  const lut = new Uint8ClampedArray(256 * 4);
  const rgbs = colors.map(hexToRgb);
  for (let i = 0; i < 256; i++) {
    const t = i / 255;
    const segment = t * (rgbs.length - 1);
    const low = Math.floor(segment);
    const high = Math.ceil(segment);
    const f = segment - low;
    const c1 = rgbs[low];
    const c2 = rgbs[high];
    lut[i * 4 + 0] = c1[0] + (c2[0] - c1[0]) * f;
    lut[i * 4 + 1] = c1[1] + (c2[1] - c1[1]) * f;
    lut[i * 4 + 2] = c1[2] + (c2[2] - c1[2]) * f;
    lut[i * 4 + 3] = 255;
  }
  return lut;
};

export const VIRIDIS = createLUT(['#440154', '#3b528b', '#21918c', '#5ec962', '#fde725']);
export const PLASMA = createLUT(['#0d0887', '#7e03a8', '#cb4679', '#f89441', '#f0f921']);
export const INFERNO = createLUT(['#000004', '#420a68', '#ae305c', '#f18805', '#fcfdbf']);
export const GRAYSCALE = createLUT(['#000000', '#ffffff']);

export const COLORMAPS = { viridis: VIRIDIS, plasma: PLASMA, inferno: INFERNO, grayscale: GRAYSCALE };
export const COLORMAP_NAMES = Object.keys(COLORMAPS);
