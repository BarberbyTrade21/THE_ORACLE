import { WISDOM_ENTRIES } from './wisdom-entries';
import { WisdomEntry } from './wisdom-entry';

export function getRandomWisdom(): WisdomEntry {
  const randomIndex = Math.floor(
    Math.random() * WISDOM_ENTRIES.length,
  );

  return WISDOM_ENTRIES[randomIndex];
}