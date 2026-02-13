import { COLORMAPS } from './colormaps';

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.width = canvas.width;
    this.height = canvas.height;
    this.imageData = this.ctx.createImageData(this.width, this.height);
    this.colormap = COLORMAPS.viridis;
  }

  resize(width, height) {
    this.width = width;
    this.height = height;
    this.canvas.width = width;
    this.canvas.height = height;
    this.imageData = this.ctx.createImageData(width, height);
  }

  setColormap(name) {
    if (COLORMAPS[name]) this.colormap = COLORMAPS[name];
  }

  render(v) {
    const data = this.imageData.data;
    const lut = this.colormap;
    const size = v.length;
    for (let i = 0; i < size; i++) {
      const val = Math.floor(v[i] * 255.99);
      const lutIdx = val * 4;
      const pixelIdx = i * 4;
      data[pixelIdx + 0] = lut[lutIdx + 0];
      data[pixelIdx + 1] = lut[lutIdx + 1];
      data[pixelIdx + 2] = lut[lutIdx + 2];
      data[pixelIdx + 3] = 255;
    }
    this.ctx.putImageData(this.imageData, 0, 0);
  }
}
