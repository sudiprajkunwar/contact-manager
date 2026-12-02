import { Model } from 'mongoose';
import { UserDocument } from './schemas/user.schema';
export declare class UsersService {
    private userModel;
    constructor(userModel: Model<UserDocument>);
    findByEmail(email: string): Promise<UserDocument | null>;
    findById(id: string): Promise<UserDocument | null>;
    create(data: {
        full_name: string;
        email: string;
        password: string;
    }): Promise<UserDocument>;
    getProfile(userId: string): Promise<{
        id: string;
        full_name: string | null;
        email: string;
    }>;
}
