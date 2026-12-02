import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class SignupDto {
  @IsString()
  @IsNotEmpty({ message: 'All input is required' })
  full_name: string;

  @IsEmail({}, { message: 'All input is required' })
  email: string;

  @IsString()
  @MinLength(1, { message: 'All input is required' })
  password: string;
}
