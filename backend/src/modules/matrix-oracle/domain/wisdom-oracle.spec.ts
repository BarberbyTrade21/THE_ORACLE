import { getRandomWisdom } from './wisdom-oracle';
import { WISDOM_ENTRIES } from './wisdom-entries';

describe('Wisdom Oracle', () => {
  it('should return one of the predefined wisdom entries', () => {
    const wisdom = getRandomWisdom();

    expect(WISDOM_ENTRIES).toContain(wisdom);
  });

  it('should return a valid wisdom entry structure', () => {
    const wisdom = getRandomWisdom();

    expect(wisdom).toHaveProperty('id');
    expect(wisdom).toHaveProperty('originalText');
    expect(wisdom).toHaveProperty('englishTranslation');
    expect(wisdom).toHaveProperty('spanishTranslation');
    expect(wisdom).toHaveProperty('source');
  });

  it('should have at least one wisdom entry', () => {
    expect(WISDOM_ENTRIES.length).toBeGreaterThan(0);
  });
});