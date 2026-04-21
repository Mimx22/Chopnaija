import { Injectable, OnModuleInit, Logger, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Vendor, VendorDocument } from './schemas/vendor.schema';
import { Meal, MealDocument } from '../meals/schemas/meal.schema';

@Injectable()
export class VendorsService implements OnModuleInit {
  private readonly logger = new Logger(VendorsService.name);

  constructor(
    @InjectModel(Vendor.name) private vendorModel: Model<VendorDocument>,
    @InjectModel(Meal.name) private mealModel: Model<MealDocument>,
  ) {}

  async onModuleInit() {
    this.logger.log('Checking database and seeding vendors if empty...');
    await this.seedDatabase();
  }

  async seedDatabase() {
    await this.vendorModel.deleteMany({});

    const initialVendors = [
      {
        _id: '507f1f77bcf86cd799439011',
        name: 'Iya Moria Canteen',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80',
        city: 'Lagos', area: 'Lagos Mainland (Yaba)', street: 'Commercial Avenue',
        description: 'Famous for the best locally made dishes and rice meals in Yaba.',
        email: 'iya.moria@chopnaija.com', phone: '08011111111', accessCode: '439011',
      },
      {
        _id: '507f1f77bcf86cd799439012',
        name: 'Baba Ewa',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80',
        city: 'Lagos', area: 'Lagos Mainland (Yaba)', street: 'Herbert Macaulay Way',
        description: 'Quality beans and fresh bread for perfect mornings.',
        email: 'baba.ewa@chopnaija.com', phone: '08022222222', accessCode: '439012',
      },
      {
        _id: '507f1f77bcf86cd799439013',
        name: 'Calabar Kitchen',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80',
        city: 'Lagos', area: 'Surulere', street: 'Bode Thomas',
        description: 'Traditional heavy swallow and local soups.',
        email: 'calabar@chopnaija.com', phone: '08033333333', accessCode: '439013',
      },
      {
        _id: '507f1f77bcf86cd799439014',
        name: 'Bite & Sip',
        image: 'https://images.unsplash.com/photo-1648823153578-8380bb4bb004?w=500&q=80',
        city: 'Warri', area: 'Uvwie (Effurun)', street: 'PTI Road',
        description: 'Fast food wrapper and late-night snacks.',
        email: 'biteandsip@chopnaija.com', phone: '08044444444', accessCode: '439014',
      },
      {
        _id: '507f1f77bcf86cd799439015',
        name: 'FitFam Kitchen',
        image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&q=80',
        city: 'Lagos', area: 'Lagos Mainland (Yaba)', street: 'Akoka Road',
        description: 'Your number one stop for healthy, low-calorie, and high-protein meals.',
        email: 'fitfam@chopnaija.com', phone: '08055555555', accessCode: '439015',
      },
      {
        _id: '507f1f77bcf86cd799439016',
        name: 'Aboki Chef',
        image: 'https://images.unsplash.com/photo-1612929633738-8fe01f7280c2?w=500&q=80',
        city: 'Warri', area: 'Warri South (Main Warri)', street: 'Airport Road',
        description: 'Quick spicy noodles by the junction.',
        email: 'abokichef@chopnaija.com', phone: '08066666666', accessCode: '439016',
      },
      {
        _id: '507f1f77bcf86cd799439017',
        name: 'Mallam Spice',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80',
        city: 'Lagos', area: 'Ikeja', street: 'Allen Avenue',
        description: 'Authentic Suya and grilled meats, 100% halal.',
        email: 'mallam@chopnaija.com', phone: '08077777777', accessCode: '439017',
      },
      {
        _id: '507f1f77bcf86cd799439018',
        name: 'Iya Oyo Amala Joint',
        image: 'https://images.unsplash.com/photo-1612929633738-8fe01f7280c2?w=500&q=80',
        city: 'Lagos', area: 'Lagos Mainland (Yaba)', street: 'Herbert Macaulay Way',
        description: 'The thickest Amala you will ever eat.',
        email: 'iyaoyo@chopnaija.com', phone: '08088888888', accessCode: '439018',
      },
      {
        _id: '507f1f77bcf86cd799439019',
        name: 'Mama Put Hostel',
        image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&q=80',
        city: 'Lagos', area: 'Lagos Mainland (Yaba)', street: 'Akoka Road',
        description: 'Cheap fulfilling daily rice.',
        email: 'mamaput@chopnaija.com', phone: '08099999999', accessCode: '439019',
      },
      {
        _id: '507f1f77bcf86cd79943901a',
        name: 'Lagos Kitchen',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80',
        city: 'Lagos', area: 'Eti-Osa (Ikoyi/VI/Lekki)', street: 'Admiralty Way',
        description: 'Premium local experiences.',
        email: 'lagoskitchen@chopnaija.com', phone: '08010101010', accessCode: '43901a',
      },
      {
        _id: '507f1f77bcf86cd79943901b',
        name: 'Fish Point',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80',
        city: 'Lagos', area: 'Eti-Osa (Ikoyi/VI/Lekki)', street: 'Adeola Odeku',
        description: 'Late night seafood goodness.',
        email: 'fishpoint@chopnaija.com', phone: '08020202020', accessCode: '43901b',
      },
    ];

    await this.vendorModel.insertMany(initialVendors);
    this.logger.log(`Successfully seeded ${initialVendors.length} fully synchronized vendors!`);
  }

  async findAll(city?: string, area?: string, street?: string): Promise<any[]> {
    const rawVendors = await this.vendorModel.find().lean().exec();

    // Attach proximity score to each vendor
    const vendorsWithScore = rawVendors.map((vendor) => {
      let score = 0;
      
      const vendorCity = vendor.city?.toLowerCase();
      const vendorArea = vendor.area?.toLowerCase();
      const vendorStreet = vendor.street?.toLowerCase();

      const userCity = city?.toLowerCase();
      const userArea = area?.toLowerCase();
      const userStreet = street?.toLowerCase();

      if (userCity && vendorCity && vendorCity.includes(userCity)) {
        score = 1;
        if (userArea && vendorArea && vendorArea.includes(userArea)) {
          score = 2;
          if (userStreet && vendorStreet && vendorStreet.includes(userStreet)) {
            score = 3;
          }
        }
      }

      return {
        ...vendor,
        score,
      };
    });

    // Sort descending by score, so score:3 (Street) appears before score:0 (Other)
    return vendorsWithScore.sort((a, b) => b.score - a.score);
  }

  async findOneWithMeals(id: string): Promise<{ vendor: Vendor; meals: Meal[] }> {
    const vendor = await this.vendorModel.findById(id).exec();
    if (!vendor) {
      throw new NotFoundException(`Vendor with ID ${id} not found`);
    }
    
    // Now querying properly over vendorId which was strictly mapped during the database seed
    const meals = await this.mealModel.find({ vendorId: id }).exec();
    
    return { vendor, meals };
  }

  async login(identifier: string, accessCode: string): Promise<{ success: boolean; vendor?: any; message?: string }> {
    // Find vendor by email OR phone AND accessCode
    const vendor = await this.vendorModel.findOne({
      $or: [{ email: identifier }, { phone: identifier }],
      accessCode,
    }).lean().exec();

    if (!vendor) {
      return { success: false, message: 'Invalid credentials. Check your email/phone and access code.' };
    }

    // Strip out the accessCode before returning — security hygiene even in MVP
    const { accessCode: _code, ...safeVendor } = vendor as any;

    return { success: true, vendor: safeVendor };
  }
}
