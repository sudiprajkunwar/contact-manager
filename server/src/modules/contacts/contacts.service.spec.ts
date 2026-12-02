import { ConflictException, NotFoundException } from '@nestjs/common';
import { getModelToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { Model } from 'mongoose';

import { ContactsService } from './contacts.service';
import { Contact } from './schemas/contact.schema';

describe('ContactsService', () => {
  let contactsService: ContactsService;
  let contactModel: jest.Mocked<Model<Contact>>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ContactsService,
        {
          provide: getModelToken(Contact.name),
          useValue: {
            findOne: jest.fn(),
            find: jest.fn(),
            create: jest.fn(),
            findByIdAndUpdate: jest.fn(),
            deleteOne: jest.fn(),
          },
        },
      ],
    }).compile();

    contactsService = module.get(ContactsService);
    contactModel = module.get(getModelToken(Contact.name));
  });

  it('throws a conflict when the phone number already exists for the user', async () => {
    contactModel.findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue({ _id: '1' }),
    } as any);

    await expect(
      contactsService.create({
        full_name: 'Jane',
        email: 'jane@example.com',
        phone: '1234567890',
        address: 'Street 1',
        user_id: 'user-1',
        image: 'image.png',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('throws not found when removing a contact that does not belong to the user', async () => {
    contactModel.findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue(null),
    } as any);

    await expect(contactsService.remove('contact-1', 'user-1')).rejects.toThrow(
      NotFoundException,
    );
  });
});
