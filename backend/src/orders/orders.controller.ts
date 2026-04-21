import { Controller, Post, Get, Param, Body, Patch } from '@nestjs/common';
import { OrdersService } from './orders.service';
import type { CreateOrderDto } from './orders.service';
import type { Order } from './schemas/order.schema';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  /**
   * POST /orders
   * Place a new order.
   */
  @Post()
  async create(@Body() dto: CreateOrderDto): Promise<Order> {
    return this.ordersService.create(dto);
  }

  /**
   * GET /orders
   * Fetch all orders (admin / dev use).
   */
  @Get()
  async findAll(): Promise<Order[]> {
    return this.ordersService.findAll();
  }

  /**
   * GET /orders/user/:user
   * Fetch all orders for a specific user (email or phone).
   */
  @Get('user/:user')
  async findByUser(@Param('user') user: string): Promise<Order[]> {
    return this.ordersService.findByUser(user);
  }

  /**
   * GET /orders/vendor/:vendorId
   * Fetch all orders containing meals from a specific vendor.
   */
  @Get('vendor/:vendorId')
  async findByVendorId(@Param('vendorId') vendorId: string): Promise<Order[]> {
    return this.ordersService.findByVendorId(vendorId);
  }

  /**
   * PATCH /orders/:id/status
   * Update the status of an order.
   */
  @Patch(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body('status') status: string,
  ): Promise<Order | null> {
    return this.ordersService.updateStatus(id, status);
  }

  /**
   * GET /orders/:id
   * Fetch a single order by its ID.
   */
  @Get(':id')
  async findById(@Param('id') id: string): Promise<Order | null> {
    return this.ordersService.findById(id);
  }

  /**
   * PATCH /orders/:id/verify
   * Verify delivery code to complete order.
   */
  @Patch(':id/verify')
  async verifyDelivery(
    @Param('id') id: string,
    @Body('code') code: string,
  ): Promise<Order | null> {
    return this.ordersService.verifyDelivery(id, code);
  }
}
