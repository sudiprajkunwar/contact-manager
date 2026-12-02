import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { CreateContactDto } from './dto/create-contact.dto';
import { FavouriteContactDto } from './dto/favourite-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { Contact, ContactDocument } from './schemas/contact.schema';

@Injectable()
export class ContactsService {
  constructor(
    @InjectModel(Contact.name) private contactModel: Model<ContactDocument>,
  ) {}

  async create(dto: CreateContactDto): Promise<ContactDocument> {
    const oldContact = await this.contactModel
      .findOne({ phone: dto.phone, user_id: dto.user_id })
      .exec();

    if (oldContact) {
      throw new ConflictException({
        detail: 'Contact number Exist with different name.',
      });
    }

    return this.contactModel.create({
      user_id: dto.user_id,
      full_name: dto.full_name,
      phone: dto.phone,
      email: dto.email.toLowerCase(),
      address: dto.address,
      image: dto.image,
    });
  }

  findAllByUser(userId: string): Promise<Array<Contact & { _id: string }>> {
    return this.contactModel.find({ user_id: userId }).lean().exec();
  }

  async setFavourite(
    dto: FavouriteContactDto,
  ): Promise<ContactDocument | null> {
    const contact = await this.contactModel
      .findOne({ user_id: dto.user_id, _id: dto.contact_id })
      .exec();

    if (!contact) {
      return null;
    }

    return this.contactModel
      .findByIdAndUpdate(
        dto.contact_id,
        { favourite: dto.favourite },
        { new: true },
      )
      .exec();
  }

  async remove(id: string, userId: string) {
    const oldContact = await this.contactModel
      .findOne({ _id: id, user_id: userId })
      .exec();

    if (!oldContact) {
      throw new NotFoundException({ detail: 'User does not exist' });
    }

    return this.contactModel.deleteOne({ _id: id, user_id: userId }).exec();
  }

  async update(dto: UpdateContactDto): Promise<ContactDocument | null> {
    const contactData = {
      full_name: dto.full_name,
      email: dto.email,
      phone: dto.phone,
      address: dto.address,
      image: dto.image,
    };

    const oldContact = await this.contactModel.findOne(contactData).exec();

    if (oldContact) {
      throw new ConflictException({ detail: 'Already Updated.' });
    }

    return this.contactModel
      .findByIdAndUpdate(dto._id, contactData, { new: true })
      .exec();
  }
}
