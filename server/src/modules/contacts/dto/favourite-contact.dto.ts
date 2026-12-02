import { IsMongoId, IsNumber } from 'class-validator';

export class FavouriteContactDto {
  @IsMongoId()
  contact_id: string;

  @IsMongoId()
  user_id: string;

  @IsNumber()
  favourite: number;
}
