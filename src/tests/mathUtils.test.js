import { describe, expect, it } from 'vitest';
import { toFiniteNumber, clampNumber } from '../utils/mathUtils.js';

describe('mathUtils', () => {
  describe('toFiniteNumber', () => {
    it('returns the number itself if it is a valid finite number', () => {
      expect(toFiniteNumber(5)).toBe(5);
      expect(toFiniteNumber(-10.5)).toBe(-10.5);
      expect(toFiniteNumber(0)).toBe(0);
    });

    it('parses numeric strings correctly', () => {
      expect(toFiniteNumber('42')).toBe(42);
      expect(toFiniteNumber('3.14')).toBe(3.14);
      expect(toFiniteNumber('-123.45')).toBe(-123.45);
    });

    it('returns the fallback if value is null or undefined', () => {
      expect(toFiniteNumber(null, 10)).toBe(10);
      expect(toFiniteNumber(undefined, 7)).toBe(7);
      expect(toFiniteNumber(null)).toBe(0); // default fallback is 0
    });

    it('returns the fallback if value is not a valid number/string', () => {
      expect(toFiniteNumber('not-a-number', 5)).toBe(5);
      expect(toFiniteNumber(NaN, 5)).toBe(5);
      expect(toFiniteNumber(Infinity, 5)).toBe(5);
      expect(toFiniteNumber(-Infinity, 5)).toBe(5);
      expect(toFiniteNumber({}, 8)).toBe(8);
      expect(toFiniteNumber([], 9)).toBe(9);
    });
  });

  describe('clampNumber', () => {
    it('keeps values within the min and max limits', () => {
      expect(clampNumber(5, 1, 10)).toBe(5);
      expect(clampNumber(1, 1, 10)).toBe(1);
      expect(clampNumber(10, 1, 10)).toBe(10);
    });

    it('clamps values below the minimum', () => {
      expect(clampNumber(0, 1, 10)).toBe(1);
      expect(clampNumber(-5, 0, 100)).toBe(0);
    });

    it('clamps values above the maximum', () => {
      expect(clampNumber(15, 1, 10)).toBe(10);
      expect(clampNumber(200, 0, 100)).toBe(100);
    });

    it('handles non-numeric or invalid parameters by converting them safely', () => {
      expect(clampNumber('5', 1, 10)).toBe(5);
      expect(clampNumber(null, 1, 10)).toBe(1); // null converts to 0, clamped to 1
      expect(clampNumber('invalid', 5, 20)).toBe(5); // invalid converts to 0, clamped to 5
    });
  });
});
