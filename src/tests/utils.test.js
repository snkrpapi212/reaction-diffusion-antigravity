import { describe, it, expect } from 'vitest';
import { clamp, lerp } from '../utils/math';

describe('Math Utilities', () => {
  it('clamp(1.5, 0, 1) should be 1', () => { expect(clamp(1.5, 0, 1)).toBe(1); });
  it('clamp(-0.5, 0, 1) should be 0', () => { expect(clamp(-0.5, 0, 1)).toBe(0); });
  it('clamp(0.5, 0, 1) should be 0.5', () => { expect(clamp(0.5, 0, 1)).toBe(0.5); });
  it('lerp(0, 10, 0.5) should be 5', () => { expect(lerp(0, 10, 0.5)).toBe(5); });
});
