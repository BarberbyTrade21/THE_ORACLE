import { Test, TestingModule } from '@nestjs/testing';
import { WisdomOracleController } from './wisdom-oracle.controller';
import { GetRandomWisdomUseCase } from '../application/get-random-wisdom.use-case';

describe('WisdomOracleController', () => {
  let controller: WisdomOracleController;

  const mockUseCase = {
    execute: jest.fn().mockReturnValue({
      id: 'wisdom-001',
      originalText: 'Placeholder wisdom entry one.',
      originalLanguage: 'English',
      englishTranslation: 'Placeholder wisdom entry one.',
      spanishTranslation: 'Entrada provisional de sabiduría uno.',
      author: null,
      origin: null,
      source: 'Temporary development placeholder',
      attributionType: 'paraphrase',
    }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WisdomOracleController],
      providers: [
        {
          provide: GetRandomWisdomUseCase,
          useValue: mockUseCase,
        },
      ],
    }).compile();

    controller = module.get<WisdomOracleController>(
      WisdomOracleController,
    );

    jest.clearAllMocks();
  });

  it('should return a wisdom entry', () => {
    const result = controller.getWisdom();

    expect(result.id).toBe('wisdom-001');
    expect(mockUseCase.execute).toHaveBeenCalledTimes(1);
  });
});