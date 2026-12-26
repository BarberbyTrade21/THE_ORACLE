
import { BadRequestException } from '@nestjs/common';
import { ZodiacProfileController } from './zodiac-profile.controller';
import { GetZodiacProfileUseCase } from '../application/get-zodiac-profile.use-case';

describe('ZodiacProfileController', () => {
  let controller: ZodiacProfileController;
  let useCase: GetZodiacProfileUseCase;

  beforeEach(() => {
    useCase = {
      execute: jest.fn(),
    } as unknown as GetZodiacProfileUseCase;

    controller = new ZodiacProfileController(useCase);
  });

  it('should return a zodiac profile for a valid birth date', () => {
    const expectedProfile = {
      animal: 'Dragon',
      pokemon: 'Charizard',
    };

    jest.spyOn(useCase, 'execute').mockReturnValue(expectedProfile as any);

    const result = controller.getProfile(5, 9, 1988);

    expect(result).toEqual(expectedProfile);
    expect(useCase.execute).toHaveBeenCalledWith(5, 9, 1988);
  });

  it('should return BadRequestException for an invalid birth date', () => {
    jest.spyOn(useCase, 'execute').mockImplementation(() => {
      throw new Error('Invalid date of birth.');
    });

    expect(() => controller.getProfile(1, 1, 2031))
      .toThrow(BadRequestException);
  });

  it('should rethrow unexpected errors', () => {
    jest.spyOn(useCase, 'execute').mockImplementation(() => {
      throw new Error('Unexpected error.');
    });

    expect(() => controller.getProfile(5, 9, 1988))
      .toThrow('Unexpected error.');
  });
});
