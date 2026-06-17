import { describe, expect, it } from 'vitest';
import { formatKgCo2, formatTonsCo2, formatCurrency, formatNumber } from '../utils/formatters.js';

describe('formatters', () => {
  describe('formatKgCo2', () => {
    it('formats valid numbers to 1 decimal place', () => {
      expect(formatKgCo2(12.34)).toBe('12.3 kg CO₂');
      expect(formatKgCo2(0)).toBe('0.0 kg CO₂');
      expect(formatKgCo2(-5.6)).toBe('-5.6 kg CO₂');
    });

    it('handles non-numeric or invalid parameters by falling back to 0', () => {
      expect(formatKgCo2(null)).toBe('0.0 kg CO₂');
      expect(formatKgCo2(undefined)).toBe('0.0 kg CO₂');
      expect(formatKgCo2('not-a-number')).toBe('0.0 kg CO₂');
      expect(formatKgCo2(NaN)).toBe('0.0 kg CO₂');
      expect(formatKgCo2(Infinity)).toBe('0.0 kg CO₂');
    });
  });

  describe('formatTonsCo2', () => {
    it('formats valid numbers to 2 decimal places', () => {
      expect(formatTonsCo2(1.2345)).toBe('1.23 t CO₂');
      expect(formatTonsCo2(0)).toBe('0.00 t CO₂');
      expect(formatTonsCo2(-10.5)).toBe('-10.50 t CO₂');
    });

    it('handles non-numeric or invalid parameters by falling back to 0', () => {
      expect(formatTonsCo2(null)).toBe('0.00 t CO₂');
      expect(formatTonsCo2(undefined)).toBe('0.00 t CO₂');
      expect(formatTonsCo2('invalid')).toBe('0.00 t CO₂');
      expect(formatTonsCo2(NaN)).toBe('0.00 t CO₂');
    });
  });

  describe('formatCurrency', () => {
    it('formats currency in USD with no fraction digits', () => {
      // Note: new Intl.NumberFormat might output non-breaking spaces or specific formatting depending on environment
      // We will match regex or direct substring if appropriate, or exact formatting.
      // Usually, formatCurrency(120) formats to "$120"
      expect(formatCurrency(120).replace(/\u00a0/g, ' ')).toBe('$120');
      expect(formatCurrency(0).replace(/\u00a0/g, ' ')).toBe('$0');
    });

    it('handles non-numeric or invalid parameters by falling back to 0', () => {
      expect(formatCurrency(null).replace(/\u00a0/g, ' ')).toBe('$0');
      expect(formatCurrency(undefined).replace(/\u00a0/g, ' ')).toBe('$0');
      expect(formatCurrency('invalid').replace(/\u00a0/g, ' ')).toBe('$0');
    });
  });

  describe('formatNumber', () => {
    it('formats plain numbers correctly', () => {
      expect(formatNumber(1234567.89)).toBe('1,234,568');
      expect(formatNumber(0)).toBe('0');
      expect(formatNumber(-500)).toBe('-500');
    });

    it('handles non-numeric or invalid parameters by falling back to 0', () => {
      expect(formatNumber(null)).toBe('0');
      expect(formatNumber(undefined)).toBe('0');
      expect(formatNumber('invalid')).toBe('0');
    });
  });
});
