
const API_BASE = '/api'

export interface ZodiacProfile {
  birthDate: {
    day: number
    month: number
    year: number
  }
  animal: string
  pokemon: string
  details: {
    personality: string
    strengths: string[]
    weaknesses: string[]
    element: string
  }
  compatibility: {
    compatible: string[]
    harmonious: string[]
    challenging: string[]
  }
}

export interface MagicAnswer {
  answer: string
}

export interface WisdomEntry {
  id: string
  originalText: string
  originalLanguage: string
  englishTranslation: string
  spanishTranslation: string
  author: string
  origin: string
  source: string
  attributionType: string
}

async function request<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`)

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`)
  }

  return response.json() as Promise<T>
}

export function getZodiacProfile(
  day: number,
  month: number,
  year: number,
): Promise<ZodiacProfile> {
  return request(
    `/pokemon-zodiac/profile?day=${day}&month=${month}&year=${year}`,
  )
}

export function getMagicAnswer(): Promise<MagicAnswer> {
  return request('/matrix-oracle/magic-8-ball')
}

export function getRandomWisdom(): Promise<WisdomEntry> {
  return request('/matrix-oracle/wisdom')
}
