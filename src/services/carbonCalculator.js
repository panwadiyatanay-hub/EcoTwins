import {
  CONSUMPTION_FACTORS,
  ENERGY_FACTORS,
  IMPACT_THRESHOLDS,
  LIFESTYLE_FACTORS,
  TRANSPORT_FACTORS
} from '../constants/carbonFactors.js';
import { formatKgCo2 } from '../utils/formatters.js';
import { toFiniteNumber } from '../utils/mathUtils.js';
import { IMPACT_LABELS } from '../constants/appConfig.js';

const MONTHS_PER_YEAR = 12;
const DAYS_PER_MONTH = 30;
const WEEKS_PER_MONTH = 4.345;
const FLIGHT_DISTANCE_PER_TRIP_KM = 1100;

/**
 * Calculates transport emissions for a full month.
 * @param {{ dailyCarKm?: number, dailyPublicTransitKm?: number, dailyRideShareKm?: number, monthlyFlights?: number }} input
 * @returns {number}
 */
export function calculateTransportMonthly(input) {
  const safeInput = input && typeof input === 'object' ? input : {};
  const dailyCarKm = toFiniteNumber(safeInput.dailyCarKm, 0);
  const dailyPublicTransitKm = toFiniteNumber(safeInput.dailyPublicTransitKm, 0);
  const dailyRideShareKm = toFiniteNumber(safeInput.dailyRideShareKm, 0);
  const monthlyFlights = toFiniteNumber(safeInput.monthlyFlights, 0);

  const dailyGroundKm = dailyCarKm * TRANSPORT_FACTORS.carKm
    + dailyPublicTransitKm * TRANSPORT_FACTORS.publicTransitKm
    + dailyRideShareKm * TRANSPORT_FACTORS.rideshareKm;

  const monthlyGround = dailyGroundKm * DAYS_PER_MONTH;
  const monthlyFlightsEmissions = monthlyFlights * FLIGHT_DISTANCE_PER_TRIP_KM * TRANSPORT_FACTORS.flightKm;
  return monthlyGround + monthlyFlightsEmissions;
}

/**
 * Calculates household energy emissions for a full month.
 * @param {{ electricityKwhPerDay?: number, acHoursPerDay?: number, waterLitersPerDay?: number }} input
 * @returns {number}
 */
export function calculateEnergyMonthly(input) {
  const safeInput = input && typeof input === 'object' ? input : {};
  const electricityKwhPerDay = toFiniteNumber(safeInput.electricityKwhPerDay, 0);
  const acHoursPerDay = toFiniteNumber(safeInput.acHoursPerDay, 0);
  const waterLitersPerDay = toFiniteNumber(safeInput.waterLitersPerDay, 0);

  const electricity = electricityKwhPerDay * DAYS_PER_MONTH * ENERGY_FACTORS.electricityKwh;
  const ac = acHoursPerDay * DAYS_PER_MONTH * ENERGY_FACTORS.acHour;
  const water = waterLitersPerDay * DAYS_PER_MONTH * ENERGY_FACTORS.waterLiter;
  return electricity + ac + water;
}

/**
 * Calculates food emissions for a full month.
 * @param {{ dietType?: string }} input
 * @returns {number}
 */
export function calculateFoodMonthly(input) {
  const safeInput = input && typeof input === 'object' ? input : {};
  const dietType = typeof safeInput.dietType === 'string' ? safeInput.dietType : 'omnivore';
  const dietFactor = LIFESTYLE_FACTORS[dietType] ?? LIFESTYLE_FACTORS.omnivore;
  return dietFactor * DAYS_PER_MONTH;
}

/**
 * Calculates consumption emissions for a full month.
 * @param {{ shoppingTripsPerMonth?: number, wasteKgPerWeek?: number }} input
 * @returns {number}
 */
export function calculateConsumptionMonthly(input) {
  const safeInput = input && typeof input === 'object' ? input : {};
  const shoppingTripsPerMonth = toFiniteNumber(safeInput.shoppingTripsPerMonth, 0);
  const wasteKgPerWeek = toFiniteNumber(safeInput.wasteKgPerWeek, 0);

  const shopping = shoppingTripsPerMonth * CONSUMPTION_FACTORS.shoppingTrip;
  const waste = wasteKgPerWeek * WEEKS_PER_MONTH * CONSUMPTION_FACTORS.wasteKg;
  return shopping + waste;
}

/**
 * Calculates the full monthly footprint from an input object.
 * @param {Record<string, unknown>} input
 * @returns {number}
 */
export function calculateMonthlyFootprint(input) {
  return calculateTransportMonthly(input)
    + calculateEnergyMonthly(input)
    + calculateFoodMonthly(input)
    + calculateConsumptionMonthly(input);
}

/**
 * Calculates annual footprint from a monthly footprint.
 * @param {number} monthlyFootprint
 * @returns {number}
 */
export function calculateAnnualFootprint(monthlyFootprint) {
  const monthly = typeof monthlyFootprint === 'number' && Number.isFinite(monthlyFootprint) ? monthlyFootprint : 0;
  return monthly * MONTHS_PER_YEAR;
}

/**
 * Classifies the monthly footprint into an impact band.
 * @param {number} monthlyFootprint
 * @returns {string}
 */
export function classifyImpact(monthlyFootprint) {
  const value = typeof monthlyFootprint === 'number' && Number.isFinite(monthlyFootprint) ? monthlyFootprint : 0;

  if (value <= IMPACT_THRESHOLDS.lowMonthlyKg) {
    return IMPACT_LABELS.low;
  }

  if (value <= IMPACT_THRESHOLDS.moderateMonthlyKg) {
    return IMPACT_LABELS.moderate;
  }

  if (value <= IMPACT_THRESHOLDS.highMonthlyKg) {
    return IMPACT_LABELS.high;
  }

  return IMPACT_LABELS.critical;
}

/**
 * Builds a breakdown of carbon sources.
 * @param {Record<string, unknown>} input
 * @returns {Array<{ label: string, value: number }>}
 */
export function buildBreakdown(input) {
  return [
    { label: 'Transportation', value: calculateTransportMonthly(input) },
    { label: 'Energy', value: calculateEnergyMonthly(input) },
    { label: 'Food', value: calculateFoodMonthly(input) },
    { label: 'Shopping & Waste', value: calculateConsumptionMonthly(input) }
  ];
}

/**
 * Creates the canonical carbon result object.
 * @param {Record<string, unknown>} input
 * @returns {{ monthlyFootprint: number, annualFootprint: number, impact: string, breakdown: Array<{ label: string, value: number }>, monthlyLabel: string, annualLabel: string }}
 */
export function calculateCarbonResult(input) {
  const monthlyFootprint = calculateMonthlyFootprint(input);
  const annualFootprint = calculateAnnualFootprint(monthlyFootprint);

  return {
    monthlyFootprint,
    annualFootprint,
    impact: classifyImpact(monthlyFootprint),
    breakdown: buildBreakdown(input),
    monthlyLabel: formatKgCo2(monthlyFootprint),
    annualLabel: formatKgCo2(annualFootprint)
  };
}

