import { getZodiacCompatibility } from '../zodiac-compatibility';

describe('getZodiacCompatibility', () => {
  it('should return the correct compatibility for Ox', () => {
    const result = getZodiacCompatibility('Ox');

    expect(result).toEqual({
      compatible: ['Snake', 'Rooster'],
      harmonious: ['Rat'],
      challenging: ['Goat'],
    });
  });

  it('should return the correct compatibility for Rat', () => {
    const result = getZodiacCompatibility('Rat');

    expect(result).toEqual({
      compatible: ['Dragon', 'Monkey'],
      harmonious: ['Ox'],
      challenging: ['Horse'],
    });
  });

  it('should return the correct compatibility for Tiger', () => {
    const result = getZodiacCompatibility('Tiger');

    expect(result).toEqual({
      compatible: ['Horse', 'Dog'],
      harmonious: ['Pig'],
      challenging: ['Monkey'],
    });
  });

  it('should reject an invalid zodiac animal', () => {
    expect(() => getZodiacCompatibility('Invalid')).toThrow(
      'Invalid Chinese zodiac animal.',
    );
  });
});