import { getRandomMagic8BallAnswer } from '../domain/magic-8-ball';

export class GetMagic8BallAnswerUseCase {
  execute(): string {
    return getRandomMagic8BallAnswer();
  }
}