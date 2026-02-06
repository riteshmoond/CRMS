'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class transaction extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  transaction.init({
     user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      transaction_id: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },

      amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },

      currency: {
        type: DataTypes.STRING(10),
        allowNull: false,
        defaultValue: 'INR',
      },

      payment_method: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      payment_status: {
        type: DataTypes.ENUM(
          'PENDING',
          'SUCCESS',
          'FAILED',
          'REFUNDED'
        ),
        allowNull: false,
        defaultValue: 'PENDING',
      },

      gateway_response: {
        type: DataTypes.TEXT,
      },
  }, {
    sequelize,
    modelName: 'transaction',
  });
  return transaction;
};