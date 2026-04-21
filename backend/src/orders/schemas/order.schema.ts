import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type OrderDocument = HydratedDocument<Order>;

// ─── Nested: Order Item ────────────────────────────────────────────────────────
@Schema({ _id: false })
export class OrderItem {
  @Prop({ required: true })
  mealId: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true, min: 1 })
  quantity: number;

  @Prop({ required: true })
  vendorId: string;
}

// ─── Nested: Delivery Location ─────────────────────────────────────────────────
@Schema({ _id: false })
export class DeliveryLocation {
  @Prop({ required: true })
  city: string;

  @Prop({ required: true })
  area: string;

  @Prop({ required: true })
  street: string;
}

// ─── Main Order Schema ─────────────────────────────────────────────────────────
@Schema({ timestamps: true })
export class Order {
  @Prop({ required: true })
  user: string; // email or phone number

  @Prop({ type: [{ mealId: String, name: String, price: Number, quantity: Number, vendorId: String }], required: true })
  items: OrderItem[];

  @Prop({ required: true })
  totalPrice: number;

  @Prop({ type: { city: String, area: String, street: String }, required: true })
  location: DeliveryLocation;

  @Prop({ default: 'pending' })
  status: string; // 'pending' | 'accepted' | 'delivering' | 'delivered' | 'cancelled'

  @Prop({ default: null })
  deliveryCode: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
