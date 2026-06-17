import { LIMITS } from '../constants/appConfig.js';
import { toFiniteNumber, clampNumber } from './mathUtils.js';

export { toFiniteNumber, clampNumber };

/**
 * Normalizes and validates a numeric input.
 * @param {unknown} value
 * @param {{ min?: number, max?: number, integer?: boolean, fallback?: number }} options
 * @returns {{ value: number, error: string }}
 */
export function validateNumericInput(value, options = {}) {
  const { min = 0, max = Number.POSITIVE_INFINITY, integer = false, fallback = 0 } = options;
  const numericValue = toFiniteNumber(value, fallback);

  if (!Number.isFinite(numericValue)) {
    return { value: fallback, error: 'Please enter a valid number.' };
  }

  const normalized = integer ? Math.round(numericValue) : numericValue;

  if (normalized < min) {
    return { value: min, error: `Value must be at least ${min}.` };
  }

  if (normalized > max) {
    return { value: max, error: `Value must be at most ${max}.` };
  }

  return { value: normalized, error: '' };
}

/**
 * Validates the full EcoTwin input object.
 * @param {Record<string, unknown>} input
 * @returns {{ values: Record<string, unknown>, errors: Record<string, string> }}
 */
export function validateCarbonInput(input) {
  const safeInput = input && typeof input === 'object' ? input : {};

  const values = {
    dailyCarKm: validateNumericInput(safeInput.dailyCarKm, { min: 0, max: LIMITS.dailyKm }).value,
    dailyPublicTransitKm: validateNumericInput(safeInput.dailyPublicTransitKm, { min: 0, max: LIMITS.dailyKm }).value,
    dailyRideShareKm: validateNumericInput(safeInput.dailyRideShareKm, { min: 0, max: LIMITS.dailyKm }).value,
    monthlyFlights: validateNumericInput(safeInput.monthlyFlights, { min: 0, max: LIMITS.monthlyFlights, integer: true }).value,
    electricityKwhPerDay: validateNumericInput(safeInput.electricityKwhPerDay, { min: 0, max: LIMITS.electricityKwhPerDay }).value,
    acHoursPerDay: validateNumericInput(safeInput.acHoursPerDay, { min: 0, max: LIMITS.acHoursPerDay }).value,
    dietType: typeof safeInput.dietType === 'string' ? safeInput.dietType : 'omnivore',
    waterLitersPerDay: validateNumericInput(safeInput.waterLitersPerDay, { min: 0, max: LIMITS.waterLitersPerDay }).value,
    shoppingTripsPerMonth: validateNumericInput(safeInput.shoppingTripsPerMonth, { min: 0, max: LIMITS.shoppingTripsPerMonth, integer: true }).value,
    wasteKgPerWeek: validateNumericInput(safeInput.wasteKgPerWeek, { min: 0, max: LIMITS.wasteKgPerWeek }).value,
    householdSize: validateNumericInput(safeInput.householdSize, { min: 1, max: LIMITS.householdSize, integer: true, fallback: 1 }).value
  };

  const errors = {};

  if (!['vegan', 'vegetarian', 'pescatarian', 'omnivore', 'highMeat'].includes(values.dietType)) {
    errors.dietType = 'Select a diet profile.';
    values.dietType = 'omnivore';
  }

  return { values, errors };
}

