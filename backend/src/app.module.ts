import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PokemonZodiacModule } from './modules/pokemon-zodiac/pokemon-zodiac.module';
import { MatrixOracleModule } from './modules/matrix-oracle/matrix-oracle.module';

@Module({
  imports: [PokemonZodiacModule, MatrixOracleModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}