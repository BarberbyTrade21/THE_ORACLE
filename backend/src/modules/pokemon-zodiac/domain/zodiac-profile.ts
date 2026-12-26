import {
  ChineseZodiacAnimal,
  POKEMON_BY_ANIMAL,
} from './zodiac-animal';

import { calculateChineseZodiac } from './zodiac-calculator';

import {
  getZodiacCompatibility,
  ZodiacCompatibility,
} from './zodiac-compatibility';

import {
  ZODIAC_DETAILS,
  ZodiacDetails,
} from './zodiac-details';

export interface ZodiacProfile {
  birthDate: {
    day: number;
    month: number;
    year: number;
  };
  animal: ChineseZodiacAnimal;
  pokemon: string;
  details: ZodiacDetails;
  compatibility: ZodiacCompatibility;
}

export function createZodiacProfile(
  day: number,
  month: number,
  year: number,
): ZodiacProfile {
  const animal = calculateChineseZodiac(day, month, year);

  const compatibility = getZodiacCompatibility(animal);

  const details = ZODIAC_DETAILS[animal];

  return {
    birthDate: { day, month, year },
    animal,
    pokemon: POKEMON_BY_ANIMAL[animal],
    details,
    compatibility,
  };
}