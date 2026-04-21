import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Meal, MealDocument } from './schemas/meal.schema';

@Injectable()
export class MealsService implements OnModuleInit {
  private readonly logger = new Logger(MealsService.name);

  constructor(@InjectModel(Meal.name) private mealModel: Model<MealDocument>) {}

  async onModuleInit() {
    this.logger.log('Checking database and seeding if empty...');
    await this.seedDatabase();
  }

  async seedDatabase() {
    await this.mealModel.deleteMany({});
    
    const initialMeals = [
      {
        name: 'Classic Jollof Rice with Grilled Chicken',
        price: 2500,
        image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&q=80',
        vendor: 'Iya Moria Canteen',
        vendorId: '507f1f77bcf86cd799439011',
        category: 'Rice Meals',
        tags: ['spicy', 'high-protein', 'popular'],
        isBudget: false,
        isTrending: true,
        city: 'Lagos',
        area: 'Lagos Mainland (Yaba)',
        street: 'Commercial Avenue',
        calories: 850, protein: 45, carbs: 110, fat: 22
      },
      {
        name: 'Budget Ewa Agoyin & Bread',
        price: 800,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80',
        vendor: 'Baba Ewa',
        vendorId: '507f1f77bcf86cd799439012',
        category: 'Breakfast',
        tags: ['cheap', 'vegetarian', 'filling'],
        isBudget: true,
        isTrending: true,
        city: 'Lagos',
        area: 'Lagos Mainland (Yaba)',
        street: 'Herbert Macaulay Way',
        calories: 650, protein: 18, carbs: 95, fat: 15
      },
      {
        name: 'Pounded Yam & Egusi Soup Beef',
        price: 3200,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80',
        vendor: 'Calabar Kitchen',
        vendorId: '507f1f77bcf86cd799439013',
        category: 'Swallow',
        tags: ['heavy', 'traditional'],
        isBudget: false,
        isTrending: false,
        city: 'Lagos',
        area: 'Surulere',
        street: 'Bode Thomas',
        calories: 1100, protein: 55, carbs: 140, fat: 35
      },
      {
        name: 'Chicken Shawarma (Double Sausage)',
        price: 1800,
        image: 'https://images.unsplash.com/photo-1648823153578-8380bb4bb004?w=500&q=80',
        vendor: 'Bite & Sip',
        vendorId: '507f1f77bcf86cd799439014',
        category: 'Snacks',
        tags: ['fast-food', 'late-night'],
        isBudget: true,
        isTrending: true,
        city: 'Warri',
        area: 'Uvwie (Effurun)',
        street: 'PTI Road',
        calories: 750, protein: 32, carbs: 65, fat: 28
      },
      {
        name: 'ChopFit Grilled Turkey Salad',
        price: 4500,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80',
        vendor: 'FitFam Kitchen',
        vendorId: '507f1f77bcf86cd799439015',
        category: 'Healthy',
        tags: ['low-calorie', 'high-protein', 'balanced'],
        isBudget: false,
        isTrending: false,
        city: 'Lagos',
        area: 'Lagos Mainland (Yaba)',
        street: 'Akoka Road',
        calories: 420, protein: 48, carbs: 15, fat: 12
      },
      {
        name: 'Fried Rice & Roast Turkey',
        price: 2800,
        image: 'https://images.unsplash.com/photo-1626771339179-5633a19e4440?w=500&q=80',
        vendor: 'Iya Moria Canteen',
        vendorId: '507f1f77bcf86cd799439011',
        category: 'Rice Meals',
        tags: ['high-protein', 'dinner'],
        isBudget: false,
        isTrending: true,
        city: 'Lagos',
        area: 'Lagos Mainland (Yaba)',
        street: 'Commercial Avenue',
        calories: 920, protein: 55, carbs: 115, fat: 25
      },
      {
        name: 'Breakfast Noodles (Indomie & Egg)',
        price: 1000,
        image: 'https://images.unsplash.com/photo-1612929633738-8fe01f7280c2?w=500&q=80',
        vendor: 'Aboki Chef',
        vendorId: '507f1f77bcf86cd799439016',
        category: 'Breakfast',
        tags: ['quick', 'spicy'],
        isBudget: true,
        isTrending: true,
        city: 'Warri',
        area: 'Warri South (Main Warri)',
        street: 'Airport Road',
        calories: 550, protein: 14, carbs: 75, fat: 22
      },
      {
        name: 'Suya Platter (Beef & Chicken)',
        price: 3500,
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80',
        vendor: 'Mallam Spice',
        vendorId: '507f1f77bcf86cd799439017',
        category: 'Snacks',
        tags: ['spicy', 'high-protein', 'late-night'],
        isBudget: false,
        isTrending: true,
        city: 'Lagos',
        area: 'Ikeja',
        street: 'Allen Avenue',
        calories: 800, protein: 70, carbs: 10, fat: 45
      },
      {
        name: 'Amala, Ewedu & Gbegiri',
        price: 2200,
        image: 'https://images.unsplash.com/photo-1612929633738-8fe01f7280c2?w=500&q=80',
        vendor: 'Iya Oyo Amala Joint',
        vendorId: '507f1f77bcf86cd799439018',
        category: 'Swallow',
        tags: ['traditional', 'spicy'],
        isBudget: false,
        isTrending: true,
        city: 'Lagos',
        area: 'Lagos Mainland (Yaba)',
        street: 'Herbert Macaulay Way',
        calories: 750, protein: 25, carbs: 130, fat: 12
      },
      {
        name: 'Student Budget Rice & Stew',
        price: 900,
        image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&q=80',
        vendor: 'Mama Put Hostel',
        vendorId: '507f1f77bcf86cd799439019',
        category: 'Rice Meals',
        tags: ['cheap', 'filling'],
        isBudget: true,
        isTrending: false,
        city: 'Lagos',
        area: 'Lagos Mainland (Yaba)',
        street: 'Akoka Road',
        calories: 600, protein: 12, carbs: 120, fat: 8
      },
      {
        name: 'Ofada Rice & Ayamese Sauce',
        price: 3000,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80',
        vendor: 'Lagos Kitchen',
        vendorId: '507f1f77bcf86cd79943901a',
        category: 'Rice Meals',
        tags: ['spicy', 'traditional', 'popular'],
        isBudget: false,
        isTrending: false,
        city: 'Lagos',
        area: 'Eti-Osa (Ikoyi/VI/Lekki)',
        street: 'Admiralty Way',
        calories: 880, protein: 35, carbs: 105, fat: 34
      },
      {
        name: 'Puff Puff & Zobo Combo',
        price: 600,
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80',
        vendor: 'Bite & Sip',
        vendorId: '507f1f77bcf86cd799439014',
        category: 'Snacks',
        tags: ['sweet', 'cheap', 'drink'],
        isBudget: true,
        isTrending: true,
        city: 'Warri',
        area: 'Uvwie (Effurun)',
        street: 'PTI Road',
        calories: 350, protein: 5, carbs: 65, fat: 12
      },
      {
        name: 'Grilled Catfish & Chips',
        price: 4500,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80',
        vendor: 'Fish Point',
        vendorId: '507f1f77bcf86cd79943901b',
        category: 'Seafood',
        tags: ['high-protein', 'dinner'],
        isBudget: false,
        isTrending: false,
        city: 'Lagos',
        area: 'Eti-Osa (Ikoyi/VI/Lekki)',
        street: 'Adeola Odeku',
        calories: 780, protein: 65, carbs: 45, fat: 28
      }
    ];

    await this.mealModel.insertMany(initialMeals);
    this.logger.log(`Successfully seeded ${initialMeals.length} newly matched meals!`);
  }

  async findAll(query?: { city?: string; area?: string; street?: string; vendorId?: string }): Promise<any[]> {
    // If vendorId is provided, return that vendor's meals directly — no proximity scoring needed
    if (query?.vendorId) {
      const meals = await this.mealModel.find({ vendorId: query.vendorId }).lean().exec();
      return meals.map(meal => ({ ...meal, score: 0 }));
    }

    const rawMeals = await this.mealModel.find().lean().exec();

    if (!query || (!query.city && !query.area && !query.street)) {
      return rawMeals.map(meal => ({ ...meal, score: 0 }));
    }

    const { city, area, street } = query;

    return rawMeals.map(meal => {
      let score = 0;
      if (street && meal.street && meal.street.toLowerCase() === street.toLowerCase()) score = 3;
      else if (area && meal.area && meal.area.toLowerCase() === area.toLowerCase()) score = 2;
      else if (city && meal.city && meal.city.toLowerCase() === city.toLowerCase()) score = 1;
      
      return { ...meal, score };
    }).sort((a, b) => b.score - a.score);
  }

  async createMeal(data: Partial<Meal>): Promise<Meal> {
    const created = new this.mealModel(data);
    return created.save();
  }

  async deleteMeal(id: string): Promise<{ deleted: boolean }> {
    const result = await this.mealModel.findByIdAndDelete(id).exec();
    return { deleted: !!result };
  }
}
