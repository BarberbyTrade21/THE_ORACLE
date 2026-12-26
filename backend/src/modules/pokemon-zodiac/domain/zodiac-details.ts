import { ChineseZodiacAnimal } from './zodiac-animal';

export interface ZodiacDetails {
  personality: string;
  strengths: string[];
  weaknesses: string[];
  element: string;
}

export const ZODIAC_DETAILS: Record<
  ChineseZodiacAnimal,
  ZodiacDetails
> = {
  [ChineseZodiacAnimal.RAT]: {
    personality: 'Clever, adaptable, and resourceful.',
    strengths: ['Intelligence', 'Adaptability', 'Charm'],
    weaknesses: ['Overthinking', 'Restlessness', 'Caution'],
    element: 'Water',
  },
  [ChineseZodiacAnimal.OX]: {
    personality: 'Patient, dependable, and determined.',
    strengths: ['Reliability', 'Persistence', 'Honesty'],
    weaknesses: ['Stubbornness', 'Rigidity', 'Reserved nature'],
    element: 'Earth',
  },
  [ChineseZodiacAnimal.TIGER]: {
    personality: 'Brave, confident, and independent.',
    strengths: ['Courage', 'Leadership', 'Confidence'],
    weaknesses: ['Impulsiveness', 'Impatience', 'Pride'],
    element: 'Wood',
  },
  [ChineseZodiacAnimal.RABBIT]: {
    personality: 'Gentle, thoughtful, and diplomatic.',
    strengths: ['Kindness', 'Sensitivity', 'Diplomacy'],
    weaknesses: ['Indecision', 'Sensitivity', 'Avoidance'],
    element: 'Wood',
  },
  [ChineseZodiacAnimal.DRAGON]: {
    personality: 'Ambitious, charismatic, and energetic.',
    strengths: ['Leadership', 'Determination', 'Creativity'],
    weaknesses: ['Pride', 'Impatience', 'Dominance'],
    element: 'Earth',
  },
  [ChineseZodiacAnimal.SNAKE]: {
    personality: 'Wise, intuitive, and analytical.',
    strengths: ['Wisdom', 'Intuition', 'Strategic thinking'],
    weaknesses: ['Jealousy', 'Secrecy', 'Distrust'],
    element: 'Fire',
  },
  [ChineseZodiacAnimal.HORSE]: {
    personality: 'Energetic, independent, and adventurous.',
    strengths: ['Enthusiasm', 'Independence', 'Sociability'],
    weaknesses: ['Impatience', 'Impulsiveness', 'Restlessness'],
    element: 'Fire',
  },
  [ChineseZodiacAnimal.GOAT]: {
    personality: 'Creative, compassionate, and gentle.',
    strengths: ['Creativity', 'Compassion', 'Patience'],
    weaknesses: ['Insecurity', 'Pessimism', 'Indecision'],
    element: 'Earth',
  },
  [ChineseZodiacAnimal.MONKEY]: {
    personality: 'Curious, inventive, and intelligent.',
    strengths: ['Innovation', 'Quick thinking', 'Adaptability'],
    weaknesses: ['Mischievousness', 'Restlessness', 'Overconfidence'],
    element: 'Metal',
  },
  [ChineseZodiacAnimal.ROOSTER]: {
    personality: 'Observant, confident, and organized.',
    strengths: ['Honesty', 'Precision', 'Confidence'],
    weaknesses: ['Critical nature', 'Pride', 'Perfectionism'],
    element: 'Metal',
  },
  [ChineseZodiacAnimal.DOG]: {
    personality: 'Loyal, sincere, and protective.',
    strengths: ['Loyalty', 'Justice', 'Reliability'],
    weaknesses: ['Anxiety', 'Stubbornness', 'Pessimism'],
    element: 'Earth',
  },
  [ChineseZodiacAnimal.PIG]: {
    personality: 'Generous, sincere, and compassionate.',
    strengths: ['Generosity', 'Honesty', 'Kindness'],
    weaknesses: ['Naivety', 'Overindulgence', 'Gullibility'],
    element: 'Water',
  },
};