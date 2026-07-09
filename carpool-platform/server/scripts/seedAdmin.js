const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
const Admin = require('../models/Admin');

// Load env vars
dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Seeding...');

    const email = process.env.ADMIN_GMAIL;
    const password = process.env.ADMIN_PASS;

    if (!email || !password) {
      console.error('Please define ADMIN_GMAIL and ADMIN_PASS in .env');
      process.exit(1);
    }

    // Check if admin already exists
    const adminExists = await Admin.findOne({ email });
    if (adminExists) {
      console.log('Admin already seeded. Skipping...');
      process.exit(0);
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create admin
    await Admin.create({
      email,
      password: hashedPassword,
    });

    console.log(`Admin account (${email}) successfully seeded!`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();
