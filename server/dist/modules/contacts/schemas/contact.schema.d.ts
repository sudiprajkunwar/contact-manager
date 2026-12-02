import { HydratedDocument, Types } from 'mongoose';
export type ContactDocument = HydratedDocument<Contact>;
export declare class Contact {
    _id: string;
    user_id: Types.ObjectId;
    full_name: string | null;
    address: string | null;
    email: string;
    phone: number | null;
    favourite: number;
    image: string;
}
export declare const ContactSchema: import("mongoose").Schema<Contact, import("mongoose").Model<Contact, any, any, any, import("mongoose").Document<unknown, any, Contact, any, {}> & Contact & Required<{
    _id: string;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Contact, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Contact>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Contact> & Required<{
    _id: string;
}> & {
    __v: number;
}>;
