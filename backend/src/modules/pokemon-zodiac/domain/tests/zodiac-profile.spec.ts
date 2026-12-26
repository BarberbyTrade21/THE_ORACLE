import { createZodiacProfile } from '../zodiac-profile';

describe('createZodiacProfile', () => {
  it('should return the complete Ox zodiac profile', () => {
    const profile = createZodiacProfile(12, 2, 2021);

    expect(profile).toEqual({
      birthDate: {
        day: 12,
        month: 2,
        year: 2021,
      },
      animal: 'Ox',
      pokemon: 'Tauros',
      details: {
        personality: 'Patient, dependable, and determined.',
        strengths: ['Reliability', 'Persistence', 'Honesty'],
        weaknesses: ['Stubbornness', 'Rigidity', 'Reserved nature'],
        element: 'Earth',
      },
      compatibility: {
        compatible: ['Snake', 'Rooster'],
        harmonious: ['Rat'],
        challenging: ['Goat'],
      },
    });
  });

  it('should preserve the supplied birth date', () => {
    const profile = createZodiacProfile(12, 2, 2021);

    expect(profile.birthDate).toEqual({
      day: 12,
      month: 2,
      year: 2021,
    });
  });
});