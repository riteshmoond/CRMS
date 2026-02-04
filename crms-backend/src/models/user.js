'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // User.hasOne(models.User_details, { foreignKey: 'userId', as: 'details' , onDelete: 'CASCADE' , onUpdate: 'CASCADE' });
    }
  }
  User.init({
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate:{
          notEmpty:true,
          len:[2,100]
        },
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate:{
          isEmail:true,
          notEmpty:true
        }
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate:{
          notEmpty:true,
          len:[6,100]
        }
      },
        isBlocked:{
          type: DataTypes.INTEGER,
          allowNull: false,
          after: 'email'
        },
      status:{
        type:DataTypes.BOOLEAN,
        allowNull:false,
        defaultValue:true
      },
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};