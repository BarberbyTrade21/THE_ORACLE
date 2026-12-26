
import { calculateChineseZodiac } from '../zodiac-calculator';
import { ChineseZodiacAnimal } from '../zodiac-animal';

describe('Chinese Zodiac Calculator', () => {
  it('should identify Rat for January 20, 2020', () => {
    expect(calculateChineseZodiac(20, 1, 2020))
      .toBe(ChineseZodiacAnimal.PIG);
  });

  it('should identify Rat for January 25, 2020', () => {
    expect(calculateChineseZodiac(25, 1, 2020))
      .toBe(ChineseZodiacAnimal.RAT);
  });

  it('should identify Ox for February 12, 2021', () => {
    expect(calculateChineseZodiac(12, 2, 2021))
      .toBe(ChineseZodiacAnimal.OX);
  });

  it('should reject an invalid date', () => {
    expect(() => calculateChineseZodiac(31, 2, 2025))
      .toThrow('Invalid date of birth.');
  });
});
