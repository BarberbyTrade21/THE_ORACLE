import { Controller, Get } from '@nestjs/common';
import { GetRandomWisdomUseCase } from '../application/get-random-wisdom.use-case';

@Controller('matrix-oracle')
export class WisdomOracleController {
  constructor(
    private readonly getRandomWisdomUseCase: GetRandomWisdomUseCase,
  ) {}

  @Get('wisdom')
  getWisdom() {
    return this.getRandomWisdomUseCase.execute();
  }
}