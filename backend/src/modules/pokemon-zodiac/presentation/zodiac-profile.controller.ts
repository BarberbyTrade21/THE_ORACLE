
import {
  BadRequestException,
  Controller,
  Get,
  Query,
  ParseIntPipe,
} from '@nestjs/common';

import { GetZodiacProfileUseCase } from '../application/get-zodiac-profile.use-case';

@Controller('pokemon-zodiac')
export class ZodiacProfileController {
  constructor(
    private readonly getZodiacProfileUseCase: GetZodiacProfileUseCase,
  ) {}

  @Get('profile')
  getProfile(
    @Query('day', ParseIntPipe) day: number,
    @Query('month', ParseIntPipe) month: number,
    @Query('year', ParseIntPipe) year: number,
  ) {
    try {
      return this.getZodiacProfileUseCase.execute(day, month, year);
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === 'Invalid date of birth.'
      ) {
        throw new BadRequestException(error.message);
      }

      throw error;
    }
  }
}
