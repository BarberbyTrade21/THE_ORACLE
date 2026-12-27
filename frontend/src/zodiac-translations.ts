
export interface ZodiacTranslation {
  personality: string;
  strengths: string[];
  weaknesses: string[];
  element: string;
}

export const ZODIAC_TRANSLATIONS: Record<string, ZodiacTranslation> = {
  Rat: {
    personality: 'Inteligente, adaptable y resolutivo.',
    strengths: ['Inteligencia', 'Adaptabilidad', 'Carisma'],
    weaknesses: ['Pensar demasiado', 'Inquietud', 'Exceso de cautela'],
    element: 'Agua',
  },
  Ox: {
    personality: 'Paciente, confiable y decidido.',
    strengths: ['Confiabilidad', 'Perseverancia', 'Honestidad'],
    weaknesses: ['Terquedad', 'Rigidez', 'Carácter reservado'],
    element: 'Tierra',
  },
  Tiger: {
    personality: 'Valiente, seguro de sí mismo e independiente.',
    strengths: ['Valentía', 'Liderazgo', 'Confianza'],
    weaknesses: ['Impulsividad', 'Impaciencia', 'Orgullo'],
    element: 'Madera',
  },
  Rabbit: {
    personality: 'Amable, reflexivo y diplomático.',
    strengths: ['Amabilidad', 'Sensibilidad', 'Diplomacia'],
    weaknesses: ['Indecisión', 'Sensibilidad excesiva', 'Evasión'],
    element: 'Madera',
  },
  Dragon: {
    personality: 'Ambicioso, carismático y enérgico.',
    strengths: ['Liderazgo', 'Determinación', 'Creatividad'],
    weaknesses: ['Orgullo', 'Impaciencia', 'Dominancia'],
    element: 'Tierra',
  },
  Snake: {
    personality: 'Sabio, intuitivo y analítico.',
    strengths: ['Sabiduría', 'Intuición', 'Pensamiento estratégico'],
    weaknesses: ['Celos', 'Secretismo', 'Desconfianza'],
    element: 'Fuego',
  },
  Horse: {
    personality: 'Enérgico, independiente y aventurero.',
    strengths: ['Entusiasmo', 'Independencia', 'Sociabilidad'],
    weaknesses: ['Impaciencia', 'Impulsividad', 'Inquietud'],
    element: 'Fuego',
  },
  Goat: {
    personality: 'Creativo, compasivo y amable.',
    strengths: ['Creatividad', 'Compasión', 'Paciencia'],
    weaknesses: ['Inseguridad', 'Pesimismo', 'Indecisión'],
    element: 'Tierra',
  },
  Monkey: {
    personality: 'Curioso, ingenioso e inteligente.',
    strengths: ['Innovación', 'Agilidad mental', 'Adaptabilidad'],
    weaknesses: ['Travesuras', 'Inquietud', 'Exceso de confianza'],
    element: 'Metal',
  },
  Rooster: {
    personality: 'Observador, seguro de sí mismo y organizado.',
    strengths: ['Honestidad', 'Precisión', 'Confianza'],
    weaknesses: ['Actitud crítica', 'Orgullo', 'Perfeccionismo'],
    element: 'Metal',
  },
  Dog: {
    personality: 'Leal, sincero y protector.',
    strengths: ['Lealtad', 'Justicia', 'Confiabilidad'],
    weaknesses: ['Ansiedad', 'Terquedad', 'Pesimismo'],
    element: 'Tierra',
  },
  Pig: {
    personality: 'Generoso, sincero y compasivo.',
    strengths: ['Generosidad', 'Honestidad', 'Amabilidad'],
    weaknesses: ['Ingenuidad', 'Excesos', 'Credulidad'],
    element: 'Agua',
  },
};
