import { describe, expect, it } from 'vitest';
import { defaultInput } from '../data/defaultInput.js';
import { calculateAnnualFootprint, calculateCarbonResult, calculateMonthlyFootprint, classifyImpact } from '../services/carbonCalculator.js';

describe('carbonCalculator', () => {
  it('calculates the monthly footprint for the default profile', () => {
    const monthly = calculateMonthlyFootprint(defaultInput);
    expect(monthly).toBeCloseTo(615.5, 1);
  });

  it('calculates annual footprint from monthly footprint', () => {
    expect(calculateAnnualFootprint(100)).toBe(1200);
  });

  it('builds a full carbon result with impact classification', () => {
    const result = calculateCarbonResult(defaultInput);
    expect(result.monthlyFootprint).toBeCloseTo(615.5, 1);
    expect(result.annualFootprint).toBeCloseTo(7386.0, 0);
    expect(result.impact).toBe('Critical');
    expect(classifyImpact(50)).toBe('Low');
    expect(classifyImpact(150)).toBe('Moderate');
    expect(classifyImpact(300)).toBe('High');
  });

  it('handles empty/null/undefined inputs defensively in all calculation methods', () => {
    expect(calculateMonthlyFootprint(null)).toBe(108.0); // Food default diet omnivore (3.6 * 30)
    expect(calculateMonthlyFootprint(undefined)).toBe(108.0);
    expect(calculateMonthlyFootprint({})).toBe(108.0);

    const emptyResult = calculateCarbonResult(null);
    expect(emptyResult.monthlyFootprint).toBe(108.0);
    expect(emptyResult.annualFootprint).toBe(1296.0);
    expect(emptyResult.impact).toBe('Moderate');

    expect(classifyImpact(undefined)).toBe('Low');
    expect(classifyImpact('not-a-number')).toBe('Low');
    expect(classifyImpact(Infinity)).toBe('Low');
    expect(calculateAnnualFootprint(undefined)).toBe(0);

    const foodResult = calculateCarbonResult({ dietType: 'unknown' });
    expect(foodResult.monthlyFootprint).toBe(108.0);
  });
});

