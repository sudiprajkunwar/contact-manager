import {
  IsMongoId,
  IsNotEmpty,
  IsNumberString,
  IsString,
} from 'class-validator';

export class UpdateContactDto {
  @IsMongoId()
  _id: string;

  @IsMongoId()
  user_id: string;

  @IsString()
  @IsNotEmpty({ message: 'All input is required' })
  full_name: string;

  @IsString()
  @IsNotEmpty({ message: 'All input is required' })
  email: string;

  @IsNumberString({}, { message: 'All input is required' })
  phone: string;

  @IsString()
  @IsNotEmpty({ message: 'All input is required' })
  address: string;

  @IsString()
  @IsNotEmpty({ message: 'Please upload image' })
  image: string;
}
