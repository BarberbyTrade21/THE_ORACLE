import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PokemonZodiacModule } from './modules/pokemon-zodiac/pokemon-zodiac.module';

@Module({
  imports: [PokemonZodiacModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
