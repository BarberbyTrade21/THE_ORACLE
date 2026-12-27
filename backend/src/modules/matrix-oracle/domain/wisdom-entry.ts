
export interface WisdomEntry {
  id: string;
  originalText: string;
  originalLanguage: string;
  englishTranslation: string;
  spanishTranslation: string;
  author: string | null;
  origin: string | null;
  source: string;
  attributionType: 'verified' | 'paraphrase' | 'historical' | 'traditional';
}
