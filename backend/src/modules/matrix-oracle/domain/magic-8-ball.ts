import { MAGIC_8_BALL_ANSWERS } from './magic-8-ball.answers';

export function getRandomMagic8BallAnswer(): string {
  const randomIndex = Math.floor(
    Math.random() * MAGIC_8_BALL_ANSWERS.length,
  );

  return MAGIC_8_BALL_ANSWERS[randomIndex];
}