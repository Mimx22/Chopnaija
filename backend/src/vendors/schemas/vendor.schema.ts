import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type VendorDocument = HydratedDocument<Vendor>;

@Schema({ timestamps: true })
export class Vendor {
  @Prop({ required: true })
  name: string;

  @Prop()
  image: string;

  @Prop({ required: true })
  city: string;

  @Prop({ required: true })
  area: string;

  @Prop({ required: true })
  street: string;

  @Prop()
  description: string;

  // ─── Auth Fields (MVP) ───────────────────────────────
  @Prop()
  email: string;

  @Prop()
  phone: string;

  // Simple access code — last 6 chars of vendor _id by default
  @Prop()
  accessCode: string;
}

export const VendorSchema = SchemaFactory.createForClass(Vendor);
