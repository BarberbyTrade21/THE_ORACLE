import { getRandomWisdom } from '../domain/wisdom-oracle';

export class GetRandomWisdomUseCase {
  execute() {
    return getRandomWisdom();
  }
}