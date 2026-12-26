import { GetMagic8BallAnswerUseCase } from './get-magic-8-ball-answer.use-case';
import { MAGIC_8_BALL_ANSWERS } from '../domain/magic-8-ball.answers';

describe('GetMagic8BallAnswerUseCase', () => {
  let useCase: GetMagic8BallAnswerUseCase;

  beforeEach(() => {
    useCase = new GetMagic8BallAnswerUseCase();
  });

  it('should return one of the predefined Magic 8 Ball answers', () => {
    const answer = useCase.execute();

    expect(MAGIC_8_BALL_ANSWERS).toContain(answer);
  });

  it('should return a string', () => {
    const answer = useCase.execute();

    expect(typeof answer).toBe('string');
  });
});