const Car = require("./Car");
const Driver = require("./Driver");

// Define associations
Car.belongsTo(Driver, { as: "MorningShiftDriver", foreignKey: "morningShiftDriverId" });
Car.belongsTo(Driver, { as: "EveningShiftDriver", foreignKey: "eveningShiftDriverId" });

Driver.hasMany(Car, { as: "MorningCars", foreignKey: "morningShiftDriverId" });
Driver.hasMany(Car, { as: "EveningCars", foreignKey: "eveningShiftDriverId" });

module.exports = { Car, Driver };
