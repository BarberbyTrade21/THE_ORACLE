import {
  ChineseZodiacAnimal,
} from '../zodiac-animal';

import {
  ZODIAC_DETAILS,
} from '../zodiac-details';

describe('ZODIAC_DETAILS', () => {
  it('should contain details for all 12 zodiac animals', () => {
    const animals = Object.values(ChineseZodiacAnimal);

    expect(Object.keys(ZODIAC_DETAILS)).toHaveLength(12);

    animals.forEach((animal) => {
      expect(ZODIAC_DETAILS[animal]).toBeDefined();
    });
  });

  it('should provide complete details for every zodiac animal', () => {
    Object.values(ChineseZodiacAnimal).forEach((animal) => {
      const details = ZODIAC_DETAILS[animal];

      expect(details.personality).toBeTruthy();
      expect(details.strengths.length).toBeGreaterThan(0);
      expect(details.weaknesses.length).toBeGreaterThan(0);
      expect(details.element).toBeTruthy();
    });
  });

  it('should provide three strengths and three weaknesses for every animal', () => {
    Object.values(ChineseZodiacAnimal).forEach((animal) => {
      const details = ZODIAC_DETAILS[animal];

      expect(details.strengths).toHaveLength(3);
      expect(details.weaknesses).toHaveLength(3);
    });
  });
});