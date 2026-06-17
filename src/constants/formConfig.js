export const DIET_OPTIONS = [
  { label: 'Vegan', value: 'vegan' },
  { label: 'Vegetarian', value: 'vegetarian' },
  { label: 'Pescatarian', value: 'pescatarian' },
  { label: 'Omnivore', value: 'omnivore' },
  { label: 'High-meat diet', value: 'highMeat' }
];

export const fields = [
  { name: 'dailyCarKm', label: 'Daily car travel (km)', helperText: 'Approximate kilometers driven by car each day.' },
  { name: 'dailyPublicTransitKm', label: 'Daily public transit travel (km)', helperText: 'Bus, metro, or rail distance traveled each day.' },
  { name: 'dailyRideShareKm', label: 'Daily ride-share travel (km)', helperText: 'Distance covered through taxis or ride-share services.' },
  { name: 'monthlyFlights', label: 'Monthly flights', helperText: 'Number of short or medium-haul flights per month.', integer: true, min: 0, max: 40 },
  { name: 'electricityKwhPerDay', label: 'Daily electricity use (kWh)', helperText: 'Average electricity consumed per day.' },
  { name: 'acHoursPerDay', label: 'Air conditioning hours per day', helperText: 'Hours the cooling system is typically active.' },
  { name: 'dietType', label: 'Diet pattern', type: 'select', options: DIET_OPTIONS, helperText: 'Choose the closest match to your typical diet.' },
  { name: 'waterLitersPerDay', label: 'Daily water use (liters)', helperText: 'Estimated liters of water used each day.' },
  { name: 'shoppingTripsPerMonth', label: 'Shopping trips per month', helperText: 'How often you buy new goods or clothing.', integer: true, min: 0, max: 120 },
  { name: 'wasteKgPerWeek', label: 'Weekly waste generated (kg)', helperText: 'Approximate landfill waste produced each week.' },
  { name: 'householdSize', label: 'Household size', helperText: 'People sharing the household footprint.', integer: true, min: 1, max: 12 }
];
