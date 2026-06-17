import { describe, expect, it } from 'vitest';
import { defaultInput } from '../data/defaultInput.js';
import { generateRecommendations } from '../services/recommendationEngine.js';

describe('recommendationEngine', () => {
  it('returns the highest-priority recommendations first', () => {
    const recommendations = generateRecommendations(defaultInput);

    expect(recommendations).toHaveLength(5);
    expect(recommendations.map((item) => item.id)).toEqual(['transport', 'energy', 'ac', 'diet', 'water']);
  });

  it('omits recommendations when the profile is efficient', () => {
    const recommendations = generateRecommendations({
      dailyCarKm: 0,
      dailyPublicTransitKm: 0,
      dailyRideShareKm: 0,
      monthlyFlights: 0,
      electricityKwhPerDay: 2,
      acHoursPerDay: 0,
      dietType: 'vegan',
      waterLitersPerDay: 60,
      shoppingTripsPerMonth: 1,
      wasteKgPerWeek: 0.5
    });

    expect(recommendations).toHaveLength(0);
  });

  it('handles null/undefined/empty input profiles defensively', () => {
    const recommendationsNull = generateRecommendations(null);
    expect(recommendationsNull).toHaveLength(1); // diet shift recommendation is triggered since default is omnivore

    const recommendationsEmpty = generateRecommendations({});
    expect(recommendationsEmpty).toHaveLength(1);
  });
});

