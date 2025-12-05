/**
 * Admin Account Setup Script
 * 
 * This script creates an admin account in Firebase.
 * Run this once to set up your admin account.
 */

import { registerUser } from './src/services/authService.js';

const createAdminAccount = async () => {
    const adminData = {
        email: 'admin@zilesello.com',
        password: 'Admin@123456',  // Change this to a secure password
        userData: {
            name: 'System Administrator',
            phone: '+266 5000 0000'
        },
        role: 'admin'
    };

    console.log('Creating admin account...');
    console.log('Email:', adminData.email);
    console.log('Password:', adminData.password);
    console.log('');

    const result = await registerUser(
        adminData.email,
        adminData.password,
        adminData.userData,
        adminData.role
    );

    if (result.success) {
        console.log('✅ Admin account created successfully!');
        console.log('');
        console.log('Login credentials:');
        console.log('Email:', adminData.email);
        console.log('Password:', adminData.password);
        console.log('');
        console.log('You can now login at: http://localhost:3000/login');
    } else {
        console.error('❌ Error creating admin account:', result.error);
    }
};

createAdminAccount();
