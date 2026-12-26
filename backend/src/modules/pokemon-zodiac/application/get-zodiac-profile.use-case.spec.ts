
import { GetZodiacProfileUseCase } from './get-zodiac-profile.use-case';
import { ChineseZodiacAnimal } from '../domain/zodiac-animal';

describe('GetZodiacProfileUseCase', () => {
  const useCase = new GetZodiacProfileUseCase();

  it('should return the correct zodiac profile', () => {
    const result = useCase.execute(12, 2, 2021);

    expect(result.animal).toBe(ChineseZodiacAnimal.OX);
    expect(result.pokemon).toBe('Tauros');
    expect(result.birthDate).toEqual({
      day: 12,
      month: 2,
      year: 2021,
    });
  });

  it('should reject an invalid birth date', () => {
    expect(() => useCase.execute(31, 2, 2025)).toThrow(
      'Invalid date of birth.',
    );
  });
});
