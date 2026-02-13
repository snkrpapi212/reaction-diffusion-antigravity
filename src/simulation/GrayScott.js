import { clamp } from '../utils/math';

/**
 * Gray-Scott Reaction-Diffusion Simulation Engine.
 */
export class GrayScott {
  constructor(width = 512, height = 512) {
    this.width = width;
    this.height = height;
    this.size = width * height;

    this.u = new Float32Array(this.size);
    this.v = new Float32Array(this.size);
    this.nextU = new Float32Array(this.size);
    this.nextV = new Float32Array(this.size);

    this.du = 0.2097;
    this.dv = 0.105;
    this.f = 0.0545;
    this.k = 0.062;

    this.reset();
  }

  reset() {
    for (let i = 0; i < this.size; i++) {
      this.u[i] = 1.0;
      this.v[i] = 0.0;
    }
  }

  seed(x, y, radius = 10) {
    const r2 = radius * radius;
    for (let j = -radius; j <= radius; j++) {
      for (let i = -radius; i <= radius; i++) {
        if (i * i + j * j <= r2) {
          const sx = (Math.floor(x) + i + this.width) % this.width;
          const sy = (Math.floor(y) + j + this.height) % this.height;
          const idx = sy * this.width + sx;
          this.v[idx] = 1.0;
        }
      }
    }
  }

  step() {
    const { width, height, u, v, nextU, nextV, du, dv, f, k } = this;
    const dt = 1.0;

    for (let y = 0; y < height; y++) {
      const yUp = ((y - 1 + height) % height) * width;
      const yDown = ((y + 1) % height) * width;
      const yCenter = y * width;

      for (let x = 0; x < width; x++) {
        const xLeft = (x - 1 + width) % width;
        const xRight = (x + 1) % width;
        const idx = yCenter + x;
        
        const lapU = u[yUp + x] + u[yDown + x] + u[yCenter + xLeft] + u[yCenter + xRight] - 4 * u[idx];
        const lapV = v[yUp + x] + v[yDown + x] + v[yCenter + xLeft] + v[yCenter + xRight] - 4 * v[idx];

        const uv2 = u[idx] * v[idx] * v[idx];
        
        nextU[idx] = clamp(u[idx] + dt * (du * lapU - uv2 + f * (1.0 - u[idx])), 0, 1);
        nextV[idx] = clamp(v[idx] + dt * (dv * lapV + uv2 - (f + k) * v[idx]), 0, 1);
      }
    }

    this.u.set(nextU);
    this.v.set(nextV);
  }

  setParams({ f, k, du, dv }) {
    if (f !== undefined) this.f = f;
    if (k !== undefined) this.k = k;
    if (du !== undefined) this.du = du;
    if (dv !== undefined) this.dv = dv;
  }
}
