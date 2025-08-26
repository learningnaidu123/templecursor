'use strict';
const bcrypt = require('bcryptjs');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    await queryInterface.bulkInsert('users', [
      {
        phone_number: '+1234567890',
        first_name: 'Admin',
        last_name: 'User',
        email: 'admin@temple.com',
        is_active: true,
        is_verified: true,
        role: 'admin',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        phone_number: '+1234567891',
        first_name: 'Demo',
        last_name: 'User',
        email: 'demo@temple.com',
        is_active: true,
        is_verified: true,
        role: 'user',
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', null, {});
  }
};
