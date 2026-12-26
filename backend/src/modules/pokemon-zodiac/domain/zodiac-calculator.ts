
import { ChineseZodiacAnimal } from './zodiac-animal';

interface LunarNewYearDate {
  month: number;
  day: number;
}

const LUNAR_NEW_YEAR_DATES: Record<number, LunarNewYearDate> = {
  2020: { month: 1, day: 25 },
  2021: { month: 2, day: 12 },
  2022: { month: 2, day: 1 },
  2023: { month: 1, day: 22 },
  2024: { month: 2, day: 10 },
  2025: { month: 1, day: 29 },
  2026: { month: 2, day: 17 },
  2027: { month: 2, day: 6 },
  2028: { month: 1, day: 26 },
  2029: { month: 2, day: 13 },
  2030: { month: 2, day: 3 },
};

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

  const newYear = LUNAR_NEW_YEAR_DATES[year];

  if (!newYear) {
    throw new Error('Lunar New Year date is not available for this year.');
  }

  const lunarYear =
    month < newYear.month ||
    (month === newYear.month && day < newYear.day)
      ? year - 1
      : year;

  const index = ((lunarYear - 2020) % 12 + 12) % 12;

  return ZODIAC_CYCLE[index];
}
