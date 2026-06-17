/**
 * Formats a numeric value as kilograms of carbon dioxide.
 * @param {number} value
 * @returns {string}
 */
export function formatKgCo2(value) {
  const safeValue = typeof value === 'number' && Number.isFinite(value) ? value : 0;
  return `${safeValue.toFixed(1)} kg CO₂`;
}

/**
 * Formats a numeric value as metric tons of carbon dioxide.
 * @param {number} value
 * @returns {string}
 */
export function formatTonsCo2(value) {
  const safeValue = typeof value === 'number' && Number.isFinite(value) ? value : 0;
  return `${safeValue.toFixed(2)} t CO₂`;
}

/**
 * Formats a currency amount in USD.
 * @param {number} value
 * @returns {string}
 */
export function formatCurrency(value) {
  const safeValue = typeof value === 'number' && Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(safeValue);
}

/**
 * Formats a plain number for display.
 * @param {number} value
 * @returns {string}
 */
export function formatNumber(value) {
  const safeValue = typeof value === 'number' && Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(safeValue);
}

