import { Test, TestingModule } from '@nestjs/testing';
import { UserPostgressService } from './user-postgress.service.js';

describe('UserPostgressService', () => {
  let service: UserPostgressService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserPostgressService],
    }).compile();

    service = module.get<UserPostgressService>(UserPostgressService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
