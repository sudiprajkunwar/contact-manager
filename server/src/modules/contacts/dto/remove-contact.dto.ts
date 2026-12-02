import { IsMongoId } from 'class-validator';

export class RemoveContactDto {
  @IsMongoId()
  _id: string;

  @IsMongoId()
  user_id: string;
}
