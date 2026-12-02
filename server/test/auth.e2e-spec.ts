import { ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import * as request from 'supertest';

import { AuthController } from '../src/modules/auth/auth.controller';
import { AuthService } from '../src/modules/auth/auth.service';
import { UsersService } from '../src/modules/users/users.service';

describe('AuthController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        JwtModule.register({
          secret: 'test-secret',
          signOptions: { expiresIn: '2h' },
        }),
      ],
      controllers: [AuthController],
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: {
            findByEmail: jest.fn().mockResolvedValue(null),
            create: jest.fn().mockImplementation((data) =>
              Promise.resolve({
                _id: 'user-1',
                ...data,
                toObject() {
                  return { _id: 'user-1', ...data };
                },
              }),
            ),
          },
        },
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, transform: true }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/signup (POST) rejects missing fields', () => {
    return request(app.getHttpServer())
      .post('/signup')
      .send({ email: 'missing-fields@example.com' })
      .expect(400);
  });

  it('/signup (POST) returns a token and strips the password', async () => {
    const response = await request(app.getHttpServer())
      .post('/signup')
      .send({
        full_name: 'Jane Doe',
        email: 'jane@example.com',
        password: 'super-secret',
      })
      .expect(201);

    expect(response.body.token).toBeDefined();
    expect(response.body.password).toBeUndefined();
  });
});
