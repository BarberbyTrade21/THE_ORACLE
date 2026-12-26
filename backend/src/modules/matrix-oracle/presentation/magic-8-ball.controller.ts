import { Controller, Get } from '@nestjs/common';
import { GetMagic8BallAnswerUseCase } from '../application/get-magic-8-ball-answer.use-case';

@Controller('matrix-oracle')
export class Magic8BallController {
  constructor(
    private readonly getMagic8BallAnswerUseCase: GetMagic8BallAnswerUseCase,
  ) {}

  @Get('magic-8-ball')
  getAnswer() {
    return {
      answer: this.getMagic8BallAnswerUseCase.execute(),
    };
  }
}