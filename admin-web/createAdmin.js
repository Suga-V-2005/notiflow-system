const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    // Check if admin exists
    const adminExists = await User.findOne({ email: 'admin@rec.edu' });
    if (adminExists) {
      console.log('✅ Admin user already exists');
      console.log('Email: admin@rec.edu');
      return;
    }

    // Create admin user
    const admin = new User({
      name: 'System Admin',
      email: 'admin@rec.edu',
      password: 'admin123',
      role: 'admin',
      department: 'Administration'
    });

    await admin.save();
    console.log('🎉 Admin user created successfully!');
    console.log('📧 Email: admin@rec.edu');
    console.log('🔑 Password: admin123');
    
  } catch (error) {
    console.error('❌ Error creating admin:', error);
  } finally {
    mongoose.connection.close();
    console.log('📊 Database connection closed');
  }
};

createAdmin();