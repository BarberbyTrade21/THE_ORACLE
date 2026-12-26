import { Test, TestingModule } from '@nestjs/testing';
import { Magic8BallController } from './magic-8-ball.controller';
import { GetMagic8BallAnswerUseCase } from '../application/get-magic-8-ball-answer.use-case';

describe('Magic8BallController', () => {
  let controller: Magic8BallController;

  const mockUseCase = {
    execute: jest.fn().mockReturnValue('It is certain'),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [Magic8BallController],
      providers: [
        {
          provide: GetMagic8BallAnswerUseCase,
          useValue: mockUseCase,
        },
      ],
    }).compile();

    controller = module.get<Magic8BallController>(Magic8BallController);
    jest.clearAllMocks();
  });

  it('should return a Magic 8 Ball answer', () => {
    expect(controller.getAnswer()).toEqual({
      answer: 'It is certain',
    });

    expect(mockUseCase.execute).toHaveBeenCalledTimes(1);
  });
});