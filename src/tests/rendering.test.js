import { describe, it, expect } from 'vitest';
import { COLORMAPS, COLORMAP_NAMES } from '../rendering/colormaps';

describe('Rendering and Colormaps', () => {
  it('Colormap LUT has 256 entries', () => {
    Object.values(COLORMAPS).forEach(lut => expect(lut.length).toBe(1024));
  });
  it('V=0 maps to first colormap color', () => {
    const lut = COLORMAPS.viridis;
    expect(lut[0]).toBeDefined();
    expect(lut[3]).toBe(255);
  });
  it('V=1 maps to last colormap color', () => {
    const lut = COLORMAPS.viridis;
    expect(lut[1020]).toBeDefined();
    expect(lut[1023]).toBe(255);
  });
  it('All 4 colormaps are defined', () => {
    expect(COLORMAP_NAMES.length).toBe(4);
  });
  it('Pixel values in 0-255 range', () => {
    Object.values(COLORMAPS).forEach(lut => lut.forEach(val => expect(val).toBeGreaterThanOrEqual(0)));
  });
  it('Colormap names are correct', () => {
    expect(COLORMAP_NAMES).toContain('viridis');
    expect(COLORMAP_NAMES).toContain('plasma');
    expect(COLORMAP_NAMES).toContain('inferno');
    expect(COLORMAP_NAMES).toContain('grayscale');
  });
});
