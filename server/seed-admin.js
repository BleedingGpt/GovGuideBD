import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

dotenv.config();

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    // Hash password
    const hashedPassword = await bcrypt.hash('admin123', 10);

    // Create admin user
    const admin = await mongoose.connection.collection('users').findOneAndUpdate(
      { email: 'admin@govguide.bd' },
      {
        $set: {
          name: 'Admin',
          email: 'admin@govguide.bd',
          password: hashedPassword,
          role: 'admin',
          subscription: 'premium',
          created_at: new Date()
        }
      },
      { upsert: true, returnDocument: 'after' }
    );

    console.log('✅ Admin created!');
    console.log('Email: admin@govguide.bd');
    console.log('Password: admin123');

    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

createAdmin();