import { ContactsService } from './contacts.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { FavouriteContactDto } from './dto/favourite-contact.dto';
import { FetchContactsDto } from './dto/fetch-contacts.dto';
import { RemoveContactDto } from './dto/remove-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
export declare class ContactsController {
    private readonly contactsService;
    constructor(contactsService: ContactsService);
    create(dto: CreateContactDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/contact.schema").Contact, {}, {}> & import("./schemas/contact.schema").Contact & Required<{
        _id: string;
    }> & {
        __v: number;
    }>;
    setFavourite(dto: FavouriteContactDto): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/contact.schema").Contact, {}, {}> & import("./schemas/contact.schema").Contact & Required<{
        _id: string;
    }> & {
        __v: number;
    }) | null>;
    fetchContacts(query: FetchContactsDto): ReturnType<ContactsService['findAllByUser']>;
    removeContact(query: RemoveContactDto): Promise<import("mongodb").DeleteResult>;
    updateContact(dto: UpdateContactDto): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/contact.schema").Contact, {}, {}> & import("./schemas/contact.schema").Contact & Required<{
        _id: string;
    }> & {
        __v: number;
    }) | null>;
}
