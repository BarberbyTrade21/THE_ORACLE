
import {
  ChineseZodiacAnimal,
  POKEMON_BY_ANIMAL,
} from './zodiac-animal';

import { calculateChineseZodiac } from './zodiac-calculator';

export interface ZodiacProfile {
  birthDate: {
    day: number;
    month: number;
    year: number;
  };
  animal: ChineseZodiacAnimal;
  pokemon: string;
}

export function createZodiacProfile(
  day: number,
  month: number,
  year: number,
): ZodiacProfile {
  const animal = calculateChineseZodiac(day, month, year);

  return {
    birthDate: { day, month, year },
    animal,
    pokemon: POKEMON_BY_ANIMAL[animal],
  };
}
