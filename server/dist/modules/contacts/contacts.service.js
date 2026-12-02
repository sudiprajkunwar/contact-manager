"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const contact_schema_1 = require("./schemas/contact.schema");
let ContactsService = class ContactsService {
    constructor(contactModel) {
        this.contactModel = contactModel;
    }
    async create(dto) {
        const oldContact = await this.contactModel
            .findOne({ phone: dto.phone, user_id: dto.user_id })
            .exec();
        if (oldContact) {
            throw new common_1.ConflictException({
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
    findAllByUser(userId) {
        return this.contactModel.find({ user_id: userId }).lean().exec();
    }
    async setFavourite(dto) {
        const contact = await this.contactModel
            .findOne({ user_id: dto.user_id, _id: dto.contact_id })
            .exec();
        if (!contact) {
            return null;
        }
        return this.contactModel
            .findByIdAndUpdate(dto.contact_id, { favourite: dto.favourite }, { new: true })
            .exec();
    }
    async remove(id, userId) {
        const oldContact = await this.contactModel
            .findOne({ _id: id, user_id: userId })
            .exec();
        if (!oldContact) {
            throw new common_1.NotFoundException({ detail: 'User does not exist' });
        }
        return this.contactModel.deleteOne({ _id: id, user_id: userId }).exec();
    }
    async update(dto) {
        const contactData = {
            full_name: dto.full_name,
            email: dto.email,
            phone: dto.phone,
            address: dto.address,
            image: dto.image,
        };
        const oldContact = await this.contactModel.findOne(contactData).exec();
        if (oldContact) {
            throw new common_1.ConflictException({ detail: 'Already Updated.' });
        }
        return this.contactModel
            .findByIdAndUpdate(dto._id, contactData, { new: true })
            .exec();
    }
};
exports.ContactsService = ContactsService;
exports.ContactsService = ContactsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(contact_schema_1.Contact.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], ContactsService);
//# sourceMappingURL=contacts.service.js.map