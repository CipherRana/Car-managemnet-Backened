const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const Driver = require("./Driver"); // Ensure this is correctly imported

const Expense = sequelize.define("Expense", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  amount: {
    type: DataTypes.FLOAT,
    allowNull: false,
    validate: { min: 0 },
  },
  date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  type: {
    type: DataTypes.ENUM("credit", "debit"),
    allowNull: false,
  },
  driverId: {
    type: DataTypes.INTEGER,
    references: {
      model: Driver,
      key: "id",
    },
    allowNull: false,
  }
});

// Defining associations
Driver.hasMany(Expense, { foreignKey: "driverId" });
Expense.belongsTo(Driver, { foreignKey: "driverId" });

module.exports = Expense;
