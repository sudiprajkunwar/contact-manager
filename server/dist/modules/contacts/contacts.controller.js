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
exports.ContactsController = void 0;
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const contacts_service_1 = require("./contacts.service");
const create_contact_dto_1 = require("./dto/create-contact.dto");
const favourite_contact_dto_1 = require("./dto/favourite-contact.dto");
const fetch_contacts_dto_1 = require("./dto/fetch-contacts.dto");
const remove_contact_dto_1 = require("./dto/remove-contact.dto");
const update_contact_dto_1 = require("./dto/update-contact.dto");
let ContactsController = class ContactsController {
    constructor(contactsService) {
        this.contactsService = contactsService;
    }
    create(dto) {
        return this.contactsService.create(dto);
    }
    setFavourite(dto) {
        return this.contactsService.setFavourite(dto);
    }
    fetchContacts(query) {
        return this.contactsService.findAllByUser(query.user_id);
    }
    removeContact(query) {
        return this.contactsService.remove(query._id, query.user_id);
    }
    updateContact(dto) {
        return this.contactsService.update(dto);
    }
};
exports.ContactsController = ContactsController;
__decorate([
    (0, common_1.Post)('create-contact'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_contact_dto_1.CreateContactDto]),
    __metadata("design:returntype", void 0)
], ContactsController.prototype, "create", null);
__decorate([
    (0, common_1.Put)('favourite'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [favourite_contact_dto_1.FavouriteContactDto]),
    __metadata("design:returntype", void 0)
], ContactsController.prototype, "setFavourite", null);
__decorate([
    (0, common_1.Get)('fetch-contacts'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [fetch_contacts_dto_1.FetchContactsDto]),
    __metadata("design:returntype", void 0)
], ContactsController.prototype, "fetchContacts", null);
__decorate([
    (0, common_1.Delete)('remove-contact'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [remove_contact_dto_1.RemoveContactDto]),
    __metadata("design:returntype", void 0)
], ContactsController.prototype, "removeContact", null);
__decorate([
    (0, common_1.Put)('update-contact'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_contact_dto_1.UpdateContactDto]),
    __metadata("design:returntype", void 0)
], ContactsController.prototype, "updateContact", null);
exports.ContactsController = ContactsController = __decorate([
    (0, common_1.Controller)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [contacts_service_1.ContactsService])
], ContactsController);
//# sourceMappingURL=contacts.controller.js.map