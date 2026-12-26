export type ZodiacCompatibility = {
  compatible: string[];
  harmonious: string[];
  challenging: string[];
};

const zodiacGroups = [
  ['Rat', 'Dragon', 'Monkey'],
  ['Ox', 'Snake', 'Rooster'],
  ['Tiger', 'Horse', 'Dog'],
  ['Rabbit', 'Goat', 'Pig'],
];

const zodiacHarmonies: Record<string, string> = {
  Rat: 'Ox',
  Ox: 'Rat',
  Tiger: 'Pig',
  Pig: 'Tiger',
  Rabbit: 'Dog',
  Dog: 'Rabbit',
  Dragon: 'Rooster',
  Rooster: 'Dragon',
  Snake: 'Monkey',
  Monkey: 'Snake',
  Horse: 'Goat',
  Goat: 'Horse',
};

const zodiacChallenges: Record<string, string> = {
  Rat: 'Horse',
  Horse: 'Rat',
  Ox: 'Goat',
  Goat: 'Ox',
  Tiger: 'Monkey',
  Monkey: 'Tiger',
  Rabbit: 'Rooster',
  Rooster: 'Rabbit',
  Dragon: 'Dog',
  Dog: 'Dragon',
  Snake: 'Pig',
  Pig: 'Snake',
};

export function getZodiacCompatibility(
  animal: string,
): ZodiacCompatibility {
  const group = zodiacGroups.find((animals) =>
    animals.includes(animal),
  );

  if (!group) {
    throw new Error('Invalid Chinese zodiac animal.');
  }

  return {
    compatible: group.filter((item) => item !== animal),
    harmonious: [zodiacHarmonies[animal]],
    challenging: [zodiacChallenges[animal]],
  };
}