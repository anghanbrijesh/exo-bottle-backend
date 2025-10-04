import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from './models/Product.js';
import User from './models/User.js';

dotenv.config();

const products = [
  {
    name: 'Classic Eco Bottle',
    description: 'Our signature 750ml stainless steel bottle. Perfect for everyday use.',
    price: 29.99,
    originalPrice: 39.99,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800',
    category: 'standard',
    features: ['750ml capacity', 'Stainless steel', 'BPA-free', 'Keeps cold 24h'],
    stock: 150
  },
  {
    name: 'Premium Insulated Bottle',
    description: 'Double-wall vacuum insulation for maximum temperature retention.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800',
    category: 'premium',
    features: ['1L capacity', 'Vacuum insulated', 'Leak-proof', 'Keeps hot 12h'],
    stock: 100
  },
  {
    name: 'Sports Performance Bottle',
    description: 'Designed for athletes with quick-flow cap and carry loop.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1601024445121-e5b82f020549?w=800',
    category: 'sports',
    features: ['1L capacity', 'Quick-flow cap', 'Easy grip', 'Dishwasher safe'],
    stock: 200
  },
  {
    name: 'Kids Adventure Bottle',
    description: 'Fun, colorful, and perfectly sized for little hands.',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800',
    category: 'kids',
    features: ['500ml capacity', 'BPA-free', 'Easy to clean', 'Fun colors'],
    stock: 250
  },
  {
    name: 'Executive Glass Bottle',
    description: 'Elegant borosilicate glass bottle with bamboo lid.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1603833797131-3c0d0e4e9f3b?w=800',
    category: 'premium',
    features: ['600ml capacity', 'Glass body', 'Bamboo lid', 'Eco-friendly'],
    stock: 80
  },
  {
    name: 'Trail Runner Bottle',
    description: 'Lightweight and compact for serious runners.',
    price: 27.99,
    image: 'https://images.unsplash.com/photo-1594735186481-a0f6c232b4d8?w=800',
    category: 'sports',
    features: ['600ml capacity', 'Ultra-light', 'Squeeze design', 'Handheld'],
    stock: 180
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert products
    await Product.insertMany(products);
    console.log('✅ Products seeded');

    // Create admin user
    await User.create({
      name: 'Admin User',
      email: 'admin@ecobottle.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('✅ Admin user created');

    console.log('🎉 Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedDatabase();