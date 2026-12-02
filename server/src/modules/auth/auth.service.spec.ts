import { ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import * as bcrypt from 'bcryptjs';

import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let authService: AuthService;
  let usersService: jest.Mocked<UsersService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: {
            findByEmail: jest.fn(),
            create: jest.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: { sign: jest.fn().mockReturnValue('signed-token') },
        },
      ],
    }).compile();

    authService = module.get(AuthService);
    usersService = module.get(UsersService);
  });

  it('throws a conflict when the user already exists on signup', async () => {
    usersService.findByEmail.mockResolvedValue({ _id: '1' } as any);

    await expect(
      authService.signup({
        full_name: 'John Doe',
        email: 'john@example.com',
        password: 'secret',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('returns a token and strips the password on successful signup', async () => {
    usersService.findByEmail.mockResolvedValue(null);
    usersService.create.mockResolvedValue({
      _id: '1',
      email: 'john@example.com',
      toObject: () => ({
        _id: '1',
        email: 'john@example.com',
        password: 'hashed',
      }),
    } as any);

    const result = await authService.signup({
      full_name: 'John Doe',
      email: 'john@example.com',
      password: 'secret',
    });

    expect(result).toEqual({
      _id: '1',
      email: 'john@example.com',
      token: 'signed-token',
    });
  });

  it('rejects signin with invalid credentials', async () => {
    usersService.findByEmail.mockResolvedValue({
      password: await bcrypt.hash('correct-password', 10),
    } as any);

    await expect(
      authService.signin({
        email: 'john@example.com',
        password: 'wrong-password',
      }),
    ).rejects.toMatchObject({ response: { detail: 'Invalid Credentials' } });
  });
});
