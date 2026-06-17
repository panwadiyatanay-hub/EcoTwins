import { describe, expect, it } from 'vitest';
import { defaultInput } from '../data/defaultInput.js';
import { estimateReductionRate, projectFutures } from '../services/futureProjection.js';
import { calculateCarbonResult } from '../services/carbonCalculator.js';

describe('futureProjection', () => {
  it('projects a greener future with lower annual emissions', () => {
    const projection = projectFutures(defaultInput);

    expect(projection.current.annualFootprint).toBeGreaterThan(projection.green.annualFootprint);
    expect(projection.co2Saved).toBeGreaterThan(0);
    expect(projection.reductionRate).toBeCloseTo(0.42, 2);
    expect(projection.treesEquivalent).toBeGreaterThan(0);
    expect(projection.energySavingsKwh).toBeGreaterThan(0);
    expect(projection.costSavings).toBeGreaterThan(0);
  });

  it('handles empty/null/undefined arguments defensively', () => {
    expect(estimateReductionRate(null)).toBe(0);
    expect(estimateReductionRate(undefined)).toBe(0);
    expect(estimateReductionRate([{}])).toBe(0);
    expect(estimateReductionRate([null])).toBe(0);
    expect(estimateReductionRate([{ savingsRate: 'not-a-number' }])).toBe(0);

    const projectionNull = projectFutures(null, null, null);
    expect(projectionNull.reductionRate).toBe(0.26);
    expect(projectionNull.co2Saved).toBeGreaterThanOrEqual(0);
    expect(projectionNull.recommendations).toHaveLength(1);

    const currentRes = calculateCarbonResult(defaultInput);
    const projectionWithCurrent = projectFutures(defaultInput, currentRes);
    expect(projectionWithCurrent.current.annualFootprint).toBe(currentRes.annualFootprint * 1.03);

    const projectionWithRecs = projectFutures(defaultInput, null, []);
    expect(projectionWithRecs.reductionRate).toBe(0);

    const projectionWithBadRecs = projectFutures(defaultInput, null, 'not-an-array');
    expect(projectionWithBadRecs.recommendations).toEqual([]);
  });
});

