import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './schemas/order.schema';

export interface CreateOrderDto {
  user: string;
  items: { mealId: string; name: string; price: number; quantity: number; vendorId?: string }[];
  totalPrice: number;
  location: { city: string; area: string; street: string };
}

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
  ) {}

  async create(dto: CreateOrderDto): Promise<Order> {
    const created = new this.orderModel(dto);
    return created.save();
  }

  async findAll(): Promise<Order[]> {
    return this.orderModel.find().sort({ createdAt: -1 }).exec();
  }

  async findByUser(user: string): Promise<Order[]> {
    return this.orderModel.find({ user }).sort({ createdAt: -1 }).exec();
  }

  async findById(id: string): Promise<Order | null> {
    return this.orderModel.findById(id).exec();
  }

  /** Find orders that contain at least one item belonging to this vendor */
  async findByVendorId(vendorId: string): Promise<Order[]> {
    return this.orderModel
      .find({ 'items.vendorId': vendorId })
      .sort({ createdAt: -1 })
      .exec();
  }

  /** Update order status and generate delivery code if accepted */
  async updateStatus(id: string, status: string): Promise<Order | null> {
    const updateData: any = { status };
    
    // Generate code if accepted
    if (status === 'accepted') {
      updateData.deliveryCode = Math.floor(1000 + Math.random() * 9000).toString();
    }

    return this.orderModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .exec();
  }

  /** Verify delivery code and complete order */
  async verifyDelivery(id: string, code: string): Promise<Order | null> {
    const order = await this.orderModel.findById(id).exec();
    if (!order) return null;
    
    if (order.deliveryCode === code) {
      order.status = 'delivered';
      return order.save();
    }
    
    throw new Error('Invalid delivery code');
  }
}
