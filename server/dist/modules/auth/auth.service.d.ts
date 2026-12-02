import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { SigninDto } from './dto/signin.dto';
import { SignupDto } from './dto/signup.dto';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    signup(dto: SignupDto): Promise<{
        token: string;
    }>;
    signin(dto: SigninDto): Promise<{
        token: string;
    }>;
    private buildAuthResponse;
}
