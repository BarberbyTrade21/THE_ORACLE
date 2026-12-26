import { getRandomMagic8BallAnswer } from './magic-8-ball';
import { MAGIC_8_BALL_ANSWERS } from './magic-8-ball.answers';

describe('Magic 8 Ball', () => {
  it('should return one of the 20 predefined answers', () => {
    const answer = getRandomMagic8BallAnswer();

    expect(MAGIC_8_BALL_ANSWERS).toContain(answer);
  });

  it('should contain exactly 20 answers', () => {
    expect(MAGIC_8_BALL_ANSWERS).toHaveLength(20);
  });

  it('should contain no duplicate answers', () => {
    const uniqueAnswers = new Set(MAGIC_8_BALL_ANSWERS);

    expect(uniqueAnswers.size).toBe(20);
  });
});