
export enum ChineseZodiacAnimal {
  RAT = 'Rat',
  OX = 'Ox',
  TIGER = 'Tiger',
  RABBIT = 'Rabbit',
  DRAGON = 'Dragon',
  SNAKE = 'Snake',
  HORSE = 'Horse',
  GOAT = 'Goat',
  MONKEY = 'Monkey',
  ROOSTER = 'Rooster',
  DOG = 'Dog',
  PIG = 'Pig',
}

export const POKEMON_BY_ANIMAL: Record<ChineseZodiacAnimal, string> = {
  [ChineseZodiacAnimal.RAT]: 'Rattata',
  [ChineseZodiacAnimal.OX]: 'Tauros',
  [ChineseZodiacAnimal.TIGER]: 'Raikou',
  [ChineseZodiacAnimal.RABBIT]: 'Buneary',
  [ChineseZodiacAnimal.DRAGON]: 'Charizard',
  [ChineseZodiacAnimal.SNAKE]: 'Ekans',
  [ChineseZodiacAnimal.HORSE]: 'Ponyta',
  [ChineseZodiacAnimal.GOAT]: 'Mareep',
  [ChineseZodiacAnimal.MONKEY]: 'Mankey',
  [ChineseZodiacAnimal.ROOSTER]: 'Torchic',
  [ChineseZodiacAnimal.DOG]: 'Growlithe',
  [ChineseZodiacAnimal.PIG]: 'Tepig',
};
