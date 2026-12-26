import { GetRandomWisdomUseCase } from './get-random-wisdom.use-case';
import { WISDOM_ENTRIES } from '../domain/wisdom-entries';

describe('GetRandomWisdomUseCase', () => {
  let useCase: GetRandomWisdomUseCase;

  beforeEach(() => {
    useCase = new GetRandomWisdomUseCase();
  });

  it('should return a wisdom entry', () => {
    const result = useCase.execute();

    expect(WISDOM_ENTRIES).toContain(result);
  });

  it('should return a complete wisdom entry', () => {
    const result = useCase.execute();

    expect(result.id).toBeDefined();
    expect(result.originalText).toBeDefined();
    expect(result.englishTranslation).toBeDefined();
    expect(result.spanishTranslation).toBeDefined();
    expect(result.source).toBeDefined();
  });
});