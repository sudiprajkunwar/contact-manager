import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type ContactDocument = HydratedDocument<Contact>;

@Schema({ collection: 'contacts', versionKey: false })
export class Contact {
  _id: string;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  user_id: Types.ObjectId;

  @Prop({ type: String, default: null })
  full_name: string | null;

  @Prop({ type: String, default: null })
  address: string | null;

  @Prop({ type: String })
  email: string;

  @Prop({ type: Number, default: null })
  phone: number | null;

  @Prop({ type: Number, default: 0 })
  favourite: number;

  @Prop({ type: String })
  image: string;
}

export const ContactSchema = SchemaFactory.createForClass(Contact);
