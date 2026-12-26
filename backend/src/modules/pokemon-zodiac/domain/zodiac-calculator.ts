
import { Solar } from 'lunar-javascript';
import { ChineseZodiacAnimal } from './zodiac-animal';

const ZODIAC_CYCLE: ChineseZodiacAnimal[] = [
  ChineseZodiacAnimal.RAT,
  ChineseZodiacAnimal.OX,
  ChineseZodiacAnimal.TIGER,
  ChineseZodiacAnimal.RABBIT,
  ChineseZodiacAnimal.DRAGON,
  ChineseZodiacAnimal.SNAKE,
  ChineseZodiacAnimal.HORSE,
  ChineseZodiacAnimal.GOAT,
  ChineseZodiacAnimal.MONKEY,
  ChineseZodiacAnimal.ROOSTER,
  ChineseZodiacAnimal.DOG,
  ChineseZodiacAnimal.PIG,
];

export function calculateChineseZodiac(
  day: number,
  month: number,
  year: number,
): ChineseZodiacAnimal {
  const birthDate = new Date(Date.UTC(year, month - 1, day));

  if (
    !Number.isInteger(day) ||
    !Number.isInteger(month) ||
    !Number.isInteger(year) ||
    year < 1900 ||
    year > 2030 ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    birthDate.getUTCFullYear() !== year ||
    birthDate.getUTCMonth() !== month - 1 ||
    birthDate.getUTCDate() !== day
  ) {
    throw new Error('Invalid date of birth.');
  }

  const lunarYear = Solar.fromYmd(year, month, day)
    .getLunar()
    .getYear();

  const index = ((lunarYear - 2020) % 12 + 12) % 12;

  return ZODIAC_CYCLE[index];
}
