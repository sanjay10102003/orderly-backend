"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class userType extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here

      userType.hasMany(models.user, { foreignKey: "id" });
    }
  }
  userType.init(
    {
      title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: true,
          notEmpty: true,
        },
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "userType",
      tableName: "user_types",
      timestamps: false,
      paranoid: false,
    }
  );

  return userType;
};
