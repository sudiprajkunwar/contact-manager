import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email }).exec();
  }

  findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id).exec();
  }

  create(data: {
    full_name: string;
    email: string;
    password: string;
  }): Promise<UserDocument> {
    return this.userModel.create(data);
  }

  async getProfile(userId: string) {
    const user = await this.userModel.findById(userId).lean().exec();

    if (!user) {
      throw new NotFoundException({ detail: 'User does not exist' });
    }

    return {
      id: user._id,
      full_name: user.full_name,
      email: user.email,
    };
  }
}
