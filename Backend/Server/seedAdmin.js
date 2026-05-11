const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');

dotenv.config();

const seedAdmin = async () => {
    try {
        await connectDB();

        const adminEmail = 'admin@church.com';
        // IMPORTANT: Change this password immediately after first login!
        const adminPassword = '123456';

        // Check if admin exists
        const userExists = await User.findOne({ email: adminEmail });

        if (userExists) {
            console.log('Admin user already exists');
            userExists.role = 'admin';
            userExists.status = 'approved';
            await userExists.save();
            console.log('Updated existing user to admin');
        } else {
            console.log('Creating new admin user...');
            const hashedPassword = await bcrypt.hash(adminPassword, 10);

            await User.create({
                name: 'Admin User',
                email: adminEmail,
                password: hashedPassword,
                phone: '01000000000',
                role: 'admin',
                service: 'الاجتماع العام', // Default service
                status: 'approved'
            });
            console.log('Admin user created successfully');
        }

        console.log(`Email: ${adminEmail}`);
        console.log(`Password: ${adminPassword}`);

        process.exit();
    } catch (error) {
        console.error('Error seeding admin:', error);
        process.exit(1);
    }
};

seedAdmin();
