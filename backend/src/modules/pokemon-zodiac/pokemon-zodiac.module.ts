import { Module } from '@nestjs/common';
import { GetZodiacProfileUseCase } from './application/get-zodiac-profile.use-case';
import { ZodiacProfileController } from './presentation/zodiac-profile.controller';

@Module({
  imports: [],
  controllers: [ZodiacProfileController],
  providers: [GetZodiacProfileUseCase],
  exports: [GetZodiacProfileUseCase],
})
export class PokemonZodiacModule {}