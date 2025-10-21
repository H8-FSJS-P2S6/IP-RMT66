'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Users', [
      {
        name: 'Super Admin',
        email: 'admin@healthapp.com',
        password: bcrypt.hashSync('admin123', 10),
        role: 'admin',
        specialization: null,
        profilePicture: null,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'dr. Andi',
        email: 'andi@healthapp.com',
        password: bcrypt.hashSync('doctor123', 10),
        role: 'doctor',
        specialization: 'Umum',
        profilePicture: null,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', null, {});
  }
};