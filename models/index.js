const { sequelize } = require("../config/db");
const Driver = require("./Driver");
const Car = require("./Car");
const Expense=require('./Expense')
require("./associations"); // Ensure associations are loaded

const initModels = async () => {
  await sequelize.sync({ alter: true }); // Sync database
  console.log("Models synced successfully.");
};

module.exports = { sequelize, Driver, Car, initModels ,Expense };
