'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('User_details', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      user_Id:{
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      email:{
        type: Sequelize.STRING(150),
        allowNull: false,
        unique: true
      },
      contact:{
        type: Sequelize.STRING(10),
        allowNull: true
      },
      designation:{
        type: Sequelize.STRING(100),
        allowNull: true
      },
      school_name:{
        type: Sequelize.STRING,
        allowNull: false
      },
      address:{
        type: Sequelize.STRING,
        allowNull: true,
      },
      description:{
        type: Sequelize.TEXT,
        allowNull:true
      },
      school_logo:{
        type: Sequelize.STRING,
        allowNull:true
      },
      school_website_url:{
        type: Sequelize.STRING,
        allowNull:true
      },
      school_assets:{
        type: Sequelize.STRING,
        allowNull:true,
      },
      status:{
        type:Sequelize.BOOLEAN,
        allowNull:false,
        defaultValue:true
      },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('User_details');
  }
};