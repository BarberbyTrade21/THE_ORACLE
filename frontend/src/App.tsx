
import { useRef, useState, type FormEvent } from 'react'
import './App.css'
import {
  getZodiacProfile,
  getMagicAnswer,
  getRandomWisdom,
  type ZodiacProfile,
  type WisdomEntry,
} from './services/api'
import { ZODIAC_TRANSLATIONS } from './zodiac-translations'

type Language = 'en' | 'es'
type Screen = 'intro' | 'selection' | 'zodiac' | 'matrix' | 'magic' | 'wisdom'

function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [screen, setScreen] = useState<Screen>('intro')

  const [day, setDay] = useState('5')
  const [month, setMonth] = useState('9')
  const [year, setYear] = useState('1988')
  const [zodiac, setZodiac] = useState<ZodiacProfile | null>(null)

  const [question, setQuestion] = useState('')
  const [magicAnswer, setMagicAnswer] = useState('')
  const [wisdom, setWisdom] = useState<WisdomEntry | null>(null)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Background music
  const musicRef = useRef<HTMLAudioElement | null>(null)
  const [musicOn, setMusicOn] = useState(false)

  async function startMusic() {
    const audio = musicRef.current

    if (!audio) return

    audio.volume = 0.25

    try {
      await audio.play()
      setMusicOn(true)
    } catch {
      setMusicOn(false)
    }
  }

  async function toggleMusic() {
    const audio = musicRef.current

    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      setMusicOn(false)
      return
    }

    try {
      await audio.play()
      setMusicOn(true)
    } catch {
      setMusicOn(false)
    }
  }

  const content = {
    en: {
      eyebrow: 'A JOURNEY BEYOND THE KNOWN',
      title: 'THE ORACLE',
      line1: 'Every choice reveals something.',
      line2: 'Every question opens a door.',
      enter: 'ENTER THE EXPERIENCE',
      footer: 'CHOOSE YOUR PATH',
      introduction: 'TWO PATHS. ONE JOURNEY.',
      description: 'Choose the experience you wish to explore.',
      zodiac: 'POKÉMON ZODIAC',
      zodiacDescription: 'Discover your Chinese zodiac animal and its Pokémon counterpart.',
      matrix: 'THE MATRIX',
      matrixDescription: 'Choose a pill. Discover what awaits beyond the ordinary.',
      back: 'BACK',
      birthTitle: 'DISCOVER YOUR DESTINY',
      birthDescription: 'Enter your date of birth to reveal your zodiac profile.',
      day: 'DAY',
      month: 'MONTH',
      year: 'YEAR',
      reveal: 'REVEAL MY ZODIAC',
      animal: 'ZODIAC ANIMAL',
      pokemon: 'POKÉMON',
      personality: 'PERSONALITY',
      strengths: 'STRENGTHS',
      weaknesses: 'WEAKNESSES',
      element: 'ELEMENT',
      compatible: 'COMPATIBLE',
      harmonious: 'HARMONIOUS',
      challenging: 'CHALLENGING',
      choosePill: 'WHICH PILL WILL YOU CHOOSE?',
      blue: 'BLUE PILL',
      blueDescription: 'Ask a question. Discover your answer.',
      red: 'RED PILL',
      redDescription: 'Receive a message from the universe.',
      askQuestion: 'ASK THE ORACLE',
      questionPlaceholder: 'Type your yes or no question...',
      revealAnswer: 'REVEAL ANSWER',
      wisdomTitle: 'A MESSAGE FROM THE UNIVERSE',
      drawWisdom: 'RECEIVE WISDOM',
      origin: 'ORIGIN',
      author: 'AUTHOR',
      returnMatrix: 'RETURN TO THE MATRIX',
      loading: 'THE ORACLE IS RESPONDING...',
      error: 'Something went wrong. Please try again.',
      invalidDate: 'Please enter a valid date.',
      questionRequired: 'Please enter your question first.',
      oneSaying: 'Your message has been revealed. Return to the Matrix to continue.',
      musicOn: 'MUSIC ON',
      musicOff: 'MUSIC OFF',
    },
    es: {
      eyebrow: 'UN VIAJE MÁS ALLÁ DE LO CONOCIDO',
      title: 'THE ORACLE',
      line1: 'Cada elección revela algo.',
      line2: 'Cada pregunta abre una puerta.',
      enter: 'ENTRAR A LA EXPERIENCIA',
      footer: 'ELIGE TU CAMINO',
      introduction: 'DOS CAMINOS. UN VIAJE.',
      description: 'Elige la experiencia que deseas explorar.',
      zodiac: 'POKÉMON ZODIAC',
      zodiacDescription: 'Descubre tu animal del zodiaco chino y su Pokémon equivalente.',
      matrix: 'THE MATRIX',
      matrixDescription: 'Elige una píldora. Descubre lo que existe más allá de lo ordinario.',
      back: 'VOLVER',
      birthTitle: 'DESCUBRE TU DESTINO',
      birthDescription: 'Ingresa tu fecha de nacimiento para revelar tu perfil zodiacal.',
      day: 'DÍA',
      month: 'MES',
      year: 'AÑO',
      reveal: 'REVELAR MI ZODIACO',
      animal: 'ANIMAL ZODIACAL',
      pokemon: 'POKÉMON',
      personality: 'PERSONALIDAD',
      strengths: 'FORTALEZAS',
      weaknesses: 'DEBILIDADES',
      element: 'ELEMENTO',
      compatible: 'COMPATIBLES',
      harmonious: 'ARMÓNICOS',
      challenging: 'DESAFIANTES',
      choosePill: '¿QUÉ PÍLDORA ELEGIRÁS?',
      blue: 'PÍLDORA AZUL',
      blueDescription: 'Haz una pregunta. Descubre tu respuesta.',
      red: 'PÍLDORA ROJA',
      redDescription: 'Recibe un mensaje del universo.',
      askQuestion: 'PREGUNTA AL ORÁCULO',
      questionPlaceholder: 'Escribe una pregunta de sí o no...',
      revealAnswer: 'REVELAR RESPUESTA',
      wisdomTitle: 'UN MENSAJE DEL UNIVERSO',
      drawWisdom: 'RECIBIR SABIDURÍA',
      origin: 'ORIGEN',
      author: 'AUTOR',
      returnMatrix: 'VOLVER A MATRIX',
      loading: 'EL ORÁCULO ESTÁ RESPONDIENDO...',
      error: 'Algo salió mal. Inténtalo de nuevo.',
      invalidDate: 'Ingresa una fecha válida.',
      questionRequired: 'Primero escribe tu pregunta.',
      oneSaying: 'Tu mensaje ha sido revelado. Regresa a Matrix para continuar.',
      musicOn: 'MÚSICA ACTIVADA',
      musicOff: 'MÚSICA DESACTIVADA',
    },
  }

  const text = content[language]

  const zodiacDetails = zodiac
    ? language === 'es'
      ? ZODIAC_TRANSLATIONS[zodiac.animal] ?? zodiac.details
      : zodiac.details
    : null

  const translateAnimal = (animal: string) => {
    const names: Record<string, string> = {
      Rat: 'Rata',
      Ox: 'Buey',
      Tiger: 'Tigre',
      Rabbit: 'Conejo',
      Dragon: 'Dragón',
      Snake: 'Serpiente',
      Horse: 'Caballo',
      Goat: 'Cabra',
      Monkey: 'Mono',
      Rooster: 'Gallo',
      Dog: 'Perro',
      Pig: 'Cerdo',
    }

    return language === 'es' ? names[animal] ?? animal : animal
  }

  const pokemonImages: Record<string, string> = {
    Rattata: '/pokemon/rattata.png',
    Tauros: '/pokemon/tauros.png',
    Raikou: '/pokemon/raikou.png',
    Buneary: '/pokemon/buneary.png',
    Charizard: '/pokemon/charizard.png',
    Ekans: '/pokemon/ekans.png',
    Ponyta: '/pokemon/ponyta.png',
    Mareep: '/pokemon/mareep.png',
    Mankey: '/pokemon/mankey.png',
    Torchic: '/pokemon/torchic.png',
    Growlithe: '/pokemon/growlithe.png',
    Tepig: '/pokemon/tepig.png',
  }

  const magicAnswerTranslations: Record<string, string> = {
    'It is certain': 'Es seguro',
    'It is decidedly so': 'Definitivamente sí',
    'Without a doubt': 'Sin duda',
    'Yes definitely': 'Sí, definitivamente',
    'You may rely on it': 'Puedes confiar en ello',
    'As I see it, yes': 'Según mi perspectiva, sí',
    'Most likely': 'Lo más probable',
    'Outlook good': 'Las perspectivas son buenas',
    'Yes': 'Sí',
    'Signs point to yes': 'Todo apunta a que sí',
    'Reply hazy, try again': 'La respuesta no está clara, intenta de nuevo',
    'Ask again later': 'Pregunta más tarde',
    'Better not tell you now': 'Es mejor no decírtelo ahora',
    'Cannot predict now': 'No se puede predecir ahora',
    'Concentrate and ask again': 'Concéntrate y vuelve a preguntar',
    "Don't count on it": 'No cuentes con ello',
    'My reply is no': 'Mi respuesta es no',
    'My sources say no': 'Mis fuentes dicen que no',
    'Outlook not so good': 'Las perspectivas no son buenas',
    'Very doubtful': 'Muy poco probable',
  }

  function goBack(destination: Screen) {
    setError('')
    setScreen(destination)
  }

  async function revealZodiac(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setZodiac(null)

    const d = Number(day)
    const m = Number(month)
    const y = Number(year)
    const date = new Date(y, m - 1, d)

    if (
      !d || !m || !y ||
      date.getFullYear() !== y ||
      date.getMonth() !== m - 1 ||
      date.getDate() !== d
    ) {
      setError(text.invalidDate)
      return
    }

    setLoading(true)

    try {
      const result = await getZodiacProfile(d, m, y)
      setZodiac(result)
    } catch {
      setError(text.error)
    } finally {
      setLoading(false)
    }
  }

  async function revealMagicAnswer() {
    if (!question.trim()) {
      setError(text.questionRequired)
      return
    }

    setError('')
    setMagicAnswer('')
    setLoading(true)

    try {
      const result = await getMagicAnswer()

      const answer =
        language === 'es'
          ? magicAnswerTranslations[result.answer] ?? result.answer
          : result.answer

      setMagicAnswer(answer)
    } catch {
      setError(text.error)
    } finally {
      setLoading(false)
    }
  }

  async function revealWisdom() {
    setError('')
    setWisdom(null)
    setLoading(true)

    try {
      const result = await getRandomWisdom()
      setWisdom(result)
    } catch {
      setError(text.error)
    } finally {
      setLoading(false)
    }
  }

  function openWisdom() {
    setWisdom(null)
    setError('')
    setScreen('wisdom')
    void revealWisdom()
  }

  return (
    <main className="oracle-screen">
      <audio
        ref={musicRef}
        src="/oracle_theme.mp3"
        loop
        preload="auto"
      />

      <div className="oracle-background" />

      <section className="intro">
        <div className="language-selector">
          <button
            className={`language ${language === 'en' ? 'active' : ''}`}
            onClick={() => setLanguage('en')}
          >
            ENGLISH
          </button>

          <button
            className={`language ${language === 'es' ? 'active' : ''}`}
            onClick={() => setLanguage('es')}
          >
            ESPAÑOL
          </button>
        </div>

        <button
          className="music-toggle"
          onClick={toggleMusic}
          aria-label={musicOn ? text.musicOff : text.musicOn}
          aria-pressed={musicOn}
        >
          {musicOn ? text.musicOn : text.musicOff}
        </button>

        {screen === 'intro' && (
          <>
            <p className="eyebrow">{text.eyebrow}</p>
            <h1>{text.title}</h1>
            <p className="subtitle">
              {text.line1}
              <br />
              {text.line2}
            </p>
            <button
              className="enter-button"
              onClick={() => {
                void startMusic()
                setScreen('selection')
              }}
            >
              {text.enter}
            </button>
            <p className="footer-text">{text.footer}</p>
          </>
        )}

        {screen === 'selection' && (
          <>
            <p className="eyebrow">{text.introduction}</p>
            <h1>{text.title}</h1>
            <p className="subtitle">{text.description}</p>

            <div className="experience-options">
              <button
                className="experience-card"
                onClick={() => {
                  setZodiac(null)
                  setError('')
                  setScreen('zodiac')
                }}
              >
                <h2>{text.zodiac}</h2>
                <p>{text.zodiacDescription}</p>
              </button>

              <button
                className="experience-card"
                onClick={() => setScreen('matrix')}
              >
                <h2>{text.matrix}</h2>
                <p>{text.matrixDescription}</p>
              </button>
            </div>
          </>
        )}

        {screen === 'zodiac' && (
          <>
            <p className="eyebrow">{text.zodiac}</p>
            <h1>{text.birthTitle}</h1>
            <p className="subtitle">{text.birthDescription}</p>

            <form className="form-panel" onSubmit={revealZodiac}>
              <label>{text.day}</label>
              <input
                type="number"
                min="1"
                max="31"
                value={day}
                onChange={(e) => setDay(e.target.value)}
                required
              />

              <label>{text.month}</label>
              <input
                type="number"
                min="1"
                max="12"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                required
              />

              <label>{text.year}</label>
              <input
                type="number"
                min="1900"
                max="2030"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                required
              />

              <button className="primary-button" type="submit" disabled={loading}>
                {loading ? text.loading : text.reveal}
              </button>
            </form>

            {zodiac && (
              <div className={`result-card pokemon-result-card pokemon-${zodiac.pokemon.toLowerCase()}`}>
                <div className="pokemon-hero">
                  <div className="pokemon-identity">
                    <span className="pokemon-kicker">{text.animal}</span>
                    <h2>{translateAnimal(zodiac.animal)}</h2>
                    <span className="pokemon-name">{zodiac.pokemon}</span>
                    <div className="pokemon-element">
                      {text.element}: {zodiacDetails?.element}
                    </div>
                  </div>

                  <div className="pokemon-artwork-frame">
                    <img
                      className="pokemon-artwork"
                      src={pokemonImages[zodiac.pokemon]}
                      alt={zodiac.pokemon}
                    />
                  </div>
                </div>

                <div className="pokemon-details">
                  <div className="pokemon-info">
                    <h3>{text.personality}</h3>
                    <p>{zodiacDetails?.personality}</p>
                  </div>

                  <div className="pokemon-info">
                    <h3>{text.strengths}</h3>
                    <p>{zodiacDetails?.strengths.join(', ')}</p>
                  </div>

                  <div className="pokemon-info">
                    <h3>{text.weaknesses}</h3>
                    <p>{zodiacDetails?.weaknesses.join(', ')}</p>
                  </div>

                  <div className="pokemon-info compatibility-info">
                    <h3>{text.compatible}</h3>
                    <p>{zodiac.compatibility.compatible.map(translateAnimal).join(', ')}</p>
                  </div>

                  <div className="pokemon-info compatibility-info">
                    <h3>{text.harmonious}</h3>
                    <p>{zodiac.compatibility.harmonious.map(translateAnimal).join(', ')}</p>
                  </div>

                  <div className="pokemon-info compatibility-info">
                    <h3>{text.challenging}</h3>
                    <p>{zodiac.compatibility.challenging.map(translateAnimal).join(', ')}</p>
                  </div>
                </div>
              </div>
            )}

            <button className="secondary-button" onClick={() => goBack('selection')}>
              {text.back}
            </button>
          </>
        )}

        {screen === 'matrix' && (
          <>
            <p className="eyebrow">THE MATRIX</p>
            <h1>{text.choosePill}</h1>

            <div className="pill-options">
              <button
                className="pill-card"
                onClick={() => {
                  setMagicAnswer('')
                  setQuestion('')
                  setError('')
                  setScreen('magic')
                }}
              >
                <div className="pill-symbol">🔵</div>
                <h2>{text.blue}</h2>
                <p>{text.blueDescription}</p>
              </button>

              <button className="pill-card" onClick={openWisdom}>
                <div className="pill-symbol">🔴</div>
                <h2>{text.red}</h2>
                <p>{text.redDescription}</p>
              </button>
            </div>

            <button className="secondary-button" onClick={() => goBack('selection')}>
              {text.back}
            </button>
          </>
        )}

        {screen === 'magic' && (
          <>
            <p className="eyebrow">{text.blue}</p>
            <h1>8 BALL</h1>
            <p className="subtitle">{text.askQuestion}</p>

            <div className="form-panel">
              <input
                type="text"
                placeholder={text.questionPlaceholder}
                aria-label={text.questionPlaceholder}
                value={question}
                onChange={(e) => {
                  setQuestion(e.target.value)
                  if (error) setError('')
                }}
              />

              <button
                className="primary-button"
                onClick={revealMagicAnswer}
                disabled={loading}
              >
                {loading ? text.loading : text.revealAnswer}
              </button>

              {magicAnswer && (
                <div className="result-card">
                  <h2>{magicAnswer}</h2>
                </div>
              )}
            </div>

            <button className="secondary-button" onClick={() => goBack('matrix')}>
              {text.back}
            </button>
          </>
        )}

        {screen === 'wisdom' && (
          <>
            <p className="eyebrow">{text.red}</p>
            <h1>{text.wisdomTitle}</h1>

            {loading && <p className="loading-message">{text.loading}</p>}

            {wisdom && (
              <div className="result-card">
                <h2>
                  {language === 'en'
                    ? wisdom.englishTranslation
                    : wisdom.spanishTranslation}
                </h2>

                {wisdom.author && (
                  <p><strong>{text.author}:</strong> {wisdom.author}</p>
                )}

                {wisdom.origin && (
                  <p><strong>{text.origin}:</strong> {wisdom.origin}</p>
                )}

                <p>{text.oneSaying}</p>
              </div>
            )}

            <button className="secondary-button" onClick={() => goBack('matrix')}>
              {text.returnMatrix}
            </button>
          </>
        )}

        {error && <p className="error-message">{error}</p>}
      </section>
    </main>
  )
}

export default App
