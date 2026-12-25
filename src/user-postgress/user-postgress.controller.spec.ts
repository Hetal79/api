import { Test, TestingModule } from '@nestjs/testing';
import { UserPostgressController } from './user-postgress.controller.js';

describe('UserPostgressController', () => {
  let controller: UserPostgressController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserPostgressController],
    }).compile();

    controller = module.get<UserPostgressController>(UserPostgressController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
