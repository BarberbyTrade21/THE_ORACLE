
import { createZodiacProfile } from '../domain/zodiac-profile';

export class GetZodiacProfileUseCase {
  execute(day: number, month: number, year: number) {
    return createZodiacProfile(day, month, year);
  }
}
