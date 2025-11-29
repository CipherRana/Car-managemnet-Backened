const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Car = sequelize.define("Car", {
  model: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  make: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  variant: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  color: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  plateNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  morningShiftDriverId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  eveningShiftDriverId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
});

module.exports = Car;
