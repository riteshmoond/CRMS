'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class subscriptions extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  subscriptions.init({
     plan_id: {
        type: DataTypes.STRING,
        allowNull:false,
        references: {
          model: 'plans',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      start_date:{
        type: DataTypes.DATE,
        allowNull:false
      },
      end_date:{
        type: DataTypes.DATE,
        allowNull:false
      },
      purchage_price:{
        type: DataTypes.DECIMAL(10,2),
        allowNull:false,
        
      },
      payment_info:{
        type: DataTypes.STRING,
        allowNull:true,
        comment:"Transaction details or payment gateway response"
      },
      status:{
        type:DataTypes.BOOLEAN,
        allowNull:false,
        defaultValue:'Active',
        
      },
  }, {
    sequelize,
    modelName: 'subscriptions',
  });
  return subscriptions;
};