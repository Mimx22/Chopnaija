import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type MealDocument = HydratedDocument<Meal>;

@Schema({ timestamps: true })
export class Meal {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  price: number;

  @Prop()
  image: string;

  @Prop()
  vendor: string;

  @Prop({ required: true })
  vendorId: string;

  @Prop()
  category: string;

  @Prop([String])
  tags: string[];

  @Prop({ default: false })
  isBudget: boolean;

  @Prop({ default: false })
  isTrending: boolean;

  @Prop({ required: true })
  city: string;

  @Prop({ required: true })
  area: string;

  @Prop()
  street: string;

  // ─── Nutrition Info ──────────────────────────────────
  @Prop({ type: Number })
  calories: number;

  @Prop({ type: Number })
  protein: number;

  @Prop({ type: Number })
  carbs: number;

  @Prop({ type: Number })
  fat: number;
}

export const MealSchema = SchemaFactory.createForClass(Meal);
