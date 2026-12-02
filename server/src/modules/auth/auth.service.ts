import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';

import { UsersService } from '../users/users.service';
import { SigninDto } from './dto/signin.dto';
import { SignupDto } from './dto/signup.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async signup(dto: SignupDto) {
    const oldUser = await this.usersService.findByEmail(dto.email);

    if (oldUser) {
      throw new ConflictException({
        detail: 'User Already Exist. Please Sign in',
      });
    }

    const encryptedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.usersService.create({
      full_name: dto.full_name,
      email: dto.email.toLowerCase(),
      password: encryptedPassword,
    });

    return this.buildAuthResponse(user._id.toString(), user.email, user);
  }

  async signin(dto: SigninDto) {
    const user = await this.usersService.findByEmail(dto.email);

    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new BadRequestException({ detail: 'Invalid Credentials' });
    }

    return this.buildAuthResponse(user._id.toString(), user.email, user);
  }

  private buildAuthResponse(
    userId: string,
    email: string,
    user: { toObject: () => Record<string, unknown> },
  ) {
    const token = this.jwtService.sign({ user_id: userId, email });
    const { password: _password, ...safeUser } = user.toObject();

    return { ...safeUser, token };
  }
}
