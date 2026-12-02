import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ContactsService } from './contacts.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { FavouriteContactDto } from './dto/favourite-contact.dto';
import { FetchContactsDto } from './dto/fetch-contacts.dto';
import { RemoveContactDto } from './dto/remove-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';

@Controller()
@UseGuards(JwtAuthGuard)
export class ContactsController {
  constructor(private readonly contactsService: ContactsService) {}

  @Post('create-contact')
  create(@Body() dto: CreateContactDto) {
    return this.contactsService.create(dto);
  }

  @Put('favourite')
  setFavourite(@Body() dto: FavouriteContactDto) {
    return this.contactsService.setFavourite(dto);
  }

  @Get('fetch-contacts')
  fetchContacts(
    @Query() query: FetchContactsDto,
  ): ReturnType<ContactsService['findAllByUser']> {
    return this.contactsService.findAllByUser(query.user_id);
  }

  @Delete('remove-contact')
  removeContact(@Query() query: RemoveContactDto) {
    return this.contactsService.remove(query._id, query.user_id);
  }

  @Put('update-contact')
  updateContact(@Body() dto: UpdateContactDto) {
    return this.contactsService.update(dto);
  }
}
