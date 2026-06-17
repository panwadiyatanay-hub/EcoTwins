import { describe, expect, it, beforeEach, vi } from 'vitest';
import { loadStoredInput, saveStoredInput, clearStoredInput } from '../services/storageService.js';
import { APP_STORAGE_KEY } from '../constants/appConfig.js';

describe('storageService', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  describe('loadStoredInput', () => {
    it('returns null if localStorage is empty', () => {
      expect(loadStoredInput()).toBeNull();
    });

    it('returns parsed object if localStorage has a valid JSON object string', () => {
      const data = { dailyCarKm: 15, dietType: 'vegan' };
      localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(data));
      expect(loadStoredInput()).toEqual(data);
    });

    it('returns null if JSON is invalid or corrupt', () => {
      localStorage.setItem(APP_STORAGE_KEY, '{invalid json}');
      expect(loadStoredInput()).toBeNull();
    });

    it('returns null if parsed JSON is not a plain object (e.g. array, string, number, null)', () => {
      localStorage.setItem(APP_STORAGE_KEY, JSON.stringify([1, 2, 3]));
      expect(loadStoredInput()).toBeNull();

      localStorage.setItem(APP_STORAGE_KEY, JSON.stringify('just-a-string'));
      expect(loadStoredInput()).toBeNull();

      localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(42));
      expect(loadStoredInput()).toBeNull();

      localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(null));
      expect(loadStoredInput()).toBeNull();
    });

    it('returns null gracefully if localStorage.getItem throws an error', () => {
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new Error('Access denied');
      });
      expect(loadStoredInput()).toBeNull();
    });
  });

  describe('saveStoredInput', () => {
    it('saves the input object as a stringified JSON in localStorage', () => {
      const data = { dailyCarKm: 25, dietType: 'vegetarian' };
      saveStoredInput(data);
      expect(localStorage.getItem(APP_STORAGE_KEY)).toBe(JSON.stringify(data));
    });

    it('handles localStorage.setItem errors gracefully without throwing', () => {
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('Quota exceeded');
      });
      expect(() => saveStoredInput({ data: 1 })).not.toThrow();
    });
  });

  describe('clearStoredInput', () => {
    it('removes the key from localStorage', () => {
      localStorage.setItem(APP_STORAGE_KEY, JSON.stringify({ a: 1 }));
      clearStoredInput();
      expect(localStorage.getItem(APP_STORAGE_KEY)).toBeNull();
    });

    it('handles localStorage.removeItem errors gracefully without throwing', () => {
      vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
        throw new Error('Permission denied');
      });
      expect(() => clearStoredInput()).not.toThrow();
    });
  });
});
