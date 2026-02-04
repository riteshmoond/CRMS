'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn(
      'Users', // table name
      'isBlocked',   // new column
      {
        type: Sequelize.INTEGER,
        allowNull: false,
        after: 'email' // optional (MySQL)
      }
    );
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('Users', 'isBlocked');
  }
};
