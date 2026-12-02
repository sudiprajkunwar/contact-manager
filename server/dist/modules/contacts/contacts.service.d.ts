import { Model } from 'mongoose';
import { CreateContactDto } from './dto/create-contact.dto';
import { FavouriteContactDto } from './dto/favourite-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { Contact, ContactDocument } from './schemas/contact.schema';
export declare class ContactsService {
    private contactModel;
    constructor(contactModel: Model<ContactDocument>);
    create(dto: CreateContactDto): Promise<ContactDocument>;
    findAllByUser(userId: string): Promise<Array<Contact & {
        _id: string;
    }>>;
    setFavourite(dto: FavouriteContactDto): Promise<ContactDocument | null>;
    remove(id: string, userId: string): Promise<import("mongodb").DeleteResult>;
    update(dto: UpdateContactDto): Promise<ContactDocument | null>;
}
