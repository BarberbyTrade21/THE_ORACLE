import { Module } from '@nestjs/common';

import { GetMagic8BallAnswerUseCase } from './application/get-magic-8-ball-answer.use-case';
import { GetRandomWisdomUseCase } from './application/get-random-wisdom.use-case';

import { Magic8BallController } from './presentation/magic-8-ball.controller';
import { WisdomOracleController } from './presentation/wisdom-oracle.controller';

@Module({
  imports: [],
  controllers: [
    Magic8BallController,
    WisdomOracleController,
  ],
  providers: [
    GetMagic8BallAnswerUseCase,
    GetRandomWisdomUseCase,
  ],
  exports: [
    GetMagic8BallAnswerUseCase,
    GetRandomWisdomUseCase,
  ],
})
export class MatrixOracleModule {}