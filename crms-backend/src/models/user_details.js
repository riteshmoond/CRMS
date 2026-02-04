'use strict';
// const { use } = require('react');
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User_details extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
    //  User_details.belongsTo(models.User, { foreignKey: 'userId', as: 'user' , onDelete: 'CASCADE' , onUpdate: 'CASCADE' });
    }
  }
  User_details.init({
   user_Id:{
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      email:{
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      contact:{
        type: DataTypes.STRING,
        allowNull: true
      },
      designation:{
        type: DataTypes.STRING,
        allowNull: true
      },
      school_name:{
        type: DataTypes.STRING,
        allowNull: false
      },
      address:{
        type: DataTypes.STRING,
        allowNull: true,
      },
      description:{
        type: DataTypes.TEXT,
        allowNull:true
      },
      school_logo:{
        type: DataTypes.STRING,
        allowNull:true
      },
      school_website_url:{
        type: DataTypes.STRING,
        allowNull:true
      },
      school_assets:{
        type: DataTypes.STRING,
        allowNull:true,
      },
      status:{
        type:DataTypes.BOOLEAN,
        allowNull:false,
        defaultValue:true
      },
      }, {
    sequelize,
    modelName: 'User_details',
  });
  return User_details;
};