const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("car_management", "postgres", "1234", {
  host: "127.0.0.1",
  dialect: "postgres",
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected...");

    // Automatically create tables based on models
    await sequelize.sync({ force: false }); // Set `force: true` to drop tables and recreate them
    console.log("Database synced...");
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
};

module.exports = { sequelize, connectDB };
