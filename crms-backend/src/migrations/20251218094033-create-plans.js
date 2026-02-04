'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('plans', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull:false,
        unique:true
      },
       features:{
        type: Sequelize.TEXT,
        allowNull:true
       },
       base_price:{
        type: Sequelize.DECIMAL(10,2),
        allowNull:false
       },
       offer_price:{
        type: Sequelize.DECIMAL(10,2),
        allowNull:true
       },
        validity:{
          type: Sequelize.INTEGER,
          allowNull:false,
          comment:"validity in days"
        },
        student_limit:{
          type: Sequelize.INTEGER,
          allowNull:false,
          defaultValue:0
        },
        team_limit:{
          type: Sequelize.INTEGER,
          allowNull:false,
          defaultValue:1
        },
        status:{
          type:Sequelize.BOOLEAN,
          allowNull:false,
          defaultValue:true
        },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('plans');
  }
};