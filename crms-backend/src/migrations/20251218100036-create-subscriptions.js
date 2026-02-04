'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('subscriptions', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      plan_id: {
        type: Sequelize.STRING,
        allowNull:false,
        references: {
          model: 'plans',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      start_date:{
        type: Sequelize.DATE,
        allowNull:false
      },
      end_date:{
        type: Sequelize.DATE,
        allowNull:false
      },
      purchage_price:{
        type: Sequelize.DECIMAL(10,2),
        allowNull:false,
        
      },
      payment_info:{
        type: Sequelize.STRING,
        allowNull:true,
        comment:"Transaction details or payment gateway response"
      },
      status:{
        type:Sequelize.BOOLEAN,
        allowNull:false,
        defaultValue:'Active',
        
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
    await queryInterface.dropTable('subscriptions');
  }
};