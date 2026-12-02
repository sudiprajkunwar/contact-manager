import { IsEmail, IsString, MinLength } from 'class-validator';

export class SigninDto {
  @IsEmail({}, { message: 'All input is required' })
  email: string;

  @IsString()
  @MinLength(1, { message: 'All input is required' })
  password: string;
}
