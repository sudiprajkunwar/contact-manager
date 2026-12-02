import { IsMongoId } from 'class-validator';

export class FetchContactsDto {
  @IsMongoId()
  user_id: string;
}
