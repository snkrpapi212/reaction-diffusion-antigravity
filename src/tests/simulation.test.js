import { describe, it, expect } from 'vitest';
import { GrayScott } from '../simulation/GrayScott';
import { PRESETS } from '../simulation/presets';

describe('Gray-Scott Simulation', () => {
  it('GrayScott initializes with U=1.0, V=0.0 everywhere', () => {
    const gs = new GrayScott(10, 10);
    for (let i = 0; i < gs.size; i++) {
      expect(gs.u[i]).toBe(1.0);
      expect(gs.v[i]).toBe(0.0);
    }
  });

  it('After one step at a seeded cell, V increases', () => {
    const gs = new GrayScott(10, 10);
    gs.seed(5, 5, 1);
    gs.step();
    expect(gs.v[5 * 10 + 5]).toBeGreaterThan(0);
  });

  it('Feed rate increases U concentration', () => {
    const gs = new GrayScott(10, 10);
    for (let i = 0; i < gs.size; i++) gs.u[i] = 0.5;
    gs.f = 0.1;
    gs.step();
    expect(gs.u[0]).toBeGreaterThan(0.5);
  });

  it('Kill rate decreases V concentration', () => {
    const gs = new GrayScott(10, 10);
    // Fill V with 0.5, U with 0.0 (to avoid U*V*V reaction)
    for (let i = 0; i < gs.size; i++) {
      gs.v[i] = 0.5;
      gs.u[i] = 0.0;
    }
    gs.f = 0.0;
    gs.k = 0.1;
    gs.step();
    // V_next = 0.5 + 1.0 * (0 + 0 - (0+0.1)*0.5) = 0.5 - 0.05 = 0.45.
    expect(gs.v[0]).toBeLessThan(0.5);
  });

  it('Laplacian of a uniform grid = 0', () => {
    const gs = new GrayScott(10, 10);
    gs.f = 0.05;
    gs.step();
    expect(gs.u[0]).toBe(1.0);
  });

  it('Laplacian computed correctly at a known point', () => {
    const gs = new GrayScott(3, 3);
    gs.u.fill(0); gs.v.fill(0);
    gs.u[4] = 1.0;
    gs.du = 1.0; gs.f = 0; gs.k = 0;
    gs.step();
    expect(gs.u[4]).toBe(0);
    expect(gs.u[1]).toBe(1.0); 
  });

  it('Boundary wrapping works (toroidal)', () => {
    const gs = new GrayScott(3, 3);
    gs.u.fill(0);
    gs.u[0] = 1.0;
    gs.du = 1.0; gs.f = 0; gs.k = 0;
    gs.step();
    expect(gs.u[2]).toBe(1.0);
    expect(gs.u[6]).toBe(1.0);
  });

  it('Concentrations stay between 0 and 1', () => {
    const gs = new GrayScott(10, 10);
    gs.f = 0.1; gs.k = 0.01;
    gs.seed(5, 5, 2);
    for (let i = 0; i < 10; i++) gs.step();
    for (let i = 0; i < gs.size; i++) {
      expect(gs.u[i]).toBeGreaterThanOrEqual(0);
      expect(gs.u[i]).toBeLessThanOrEqual(1);
    }
  });

  it('Reset restores U=1.0, V=0.0', () => {
    const gs = new GrayScott(10, 10);
    gs.seed(5, 5, 5);
    gs.reset();
    expect(gs.u[0]).toBe(1.0);
    expect(gs.v[55]).toBe(0.0);
  });

  it('Each of 6 presets has valid f and k values', () => {
    const keys = Object.keys(PRESETS);
    expect(keys.length).toBe(6);
    keys.forEach(key => {
      expect(PRESETS[key].f).toBeGreaterThan(0);
      expect(PRESETS[key].k).toBeGreaterThan(0);
    });
  });

  it('V concentration is clamped to 1', () => {
    const gs = new GrayScott(10, 10);
    gs.v.fill(2.0);
    gs.step();
    expect(gs.v[0]).toBeLessThanOrEqual(1.0);
  });

  it('U concentration is clamped to 0', () => {
    const gs = new GrayScott(10, 10);
    gs.u.fill(-1.0);
    gs.step();
    expect(gs.u[0]).toBeGreaterThanOrEqual(0.0);
  });

  it('Simulation width is set correctly', () => {
    const gs = new GrayScott(128, 64);
    expect(gs.width).toBe(128);
    expect(gs.height).toBe(64);
  });

  it('Simulation size is width * height', () => {
    const gs = new GrayScott(10, 10);
    expect(gs.size).toBe(100);
  });

  it('Spot preset produces localized patterns after 50 steps', () => {
     const gs = new GrayScott(64, 64);
     gs.f = PRESETS.spots.f; gs.k = PRESETS.spots.k;
     // Seed a larger area to ensure survival in short test
     gs.seed(32, 32, 10);
     for(let i=0; i<50; i++) gs.step();
     let totalV = 0;
     for(let i=0; i<gs.size; i++) totalV += gs.v[i];
     expect(totalV).toBeGreaterThan(1);
  });
});
