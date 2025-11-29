const { Driver,Expense } = require("../models");
const { sequelize } = require('../config/db'); // Adjust the path if necessary

const { Op } = require('sequelize');
module.exports={
    registerDriver :async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const newDriver = await Driver.create({ name, email, password });
    res.status(201).json({ message: "Driver registered successfully", driver: newDriver });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
},

driverList: async (req,res) => {
    try {
        const driver = await Driver.findAll();
        
        if (!driver.length) {
            return res.status(404).json({ message: 'No Driver found' });
        }
        return res.status(200).json(driver);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
},

editDriver: async (req, res) => {
    try {
      const { id, name, email, password } = req.body;
      
      // Check if all fields are provided
      if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: "All fields are required!" });
      }
  
      // Update the driver in the database
      const updateDriver = await Driver.update(
        { name, email, password }, // Fields to update
        { where: { id } }          // Update condition
      );
  
      // Check if any rows were affected
      if (updateDriver[0] === 0) {
        return res.status(404).json({ success: false, message: "Driver not found!" });
      }
  
      res.status(200).json({ success: true, message: "Driver updated successfully!" });
    } catch (error) {
      console.error("Error updating driver:", error);
      res.status(500).json({ success: false, message: "Internal server error!" });
    }
  },
  deleteDriver: async (req,res)=>{
    try {
        const { id } = req.body; // Extract driver ID from the request body
        if (!id) {
          return res.status(400).json({ success: false, message: "Driver ID is required" });
        }
    
        const result = await Driver.destroy({ where: { id } });
        if (result) {
          res.status(200).json({ success: true, message: "Driver deleted successfully" });
        } else {
          res.status(404).json({ success: false, message: "Driver not found" });
        }
      } catch (error) {
        console.error("Error deleting driver:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
      }
  },
  
  unassignedDrivers: async (req, res) => {
    try {
      const unassignedDrivers = await Driver.findAll({
        where: {
          [Op.and]: [
            {
              id: {
                [Op.notIn]: sequelize.literal(`
                  (SELECT "morningShiftDriverId" FROM "Cars" WHERE "morningShiftDriverId" IS NOT NULL)
                `)
              }
            },
            {
              id: {
                [Op.notIn]: sequelize.literal(`
                  (SELECT "eveningShiftDriverId" FROM "Cars" WHERE "eveningShiftDriverId" IS NOT NULL)
                `)
              }
            }
          ]
        }
      });
  
      if (!unassignedDrivers.length) {
        return res.status(404).json({ success: false, message: 'No unassigned drivers found.' });
      }
  
      res.status(200).json({ success: true, data: unassignedDrivers });
    } catch (error) {
      console.error('Error fetching unassigned drivers:', error);
      res.status(500).json({ success: false, message: 'Error fetching unassigned drivers.' });
    }
  },

  addExpenses: async (req, res) => {
   
    const { driverId, name, amount, date, type } = req.body;
    console.log(req.body)
    if (!driverId || !name || !amount || !date || !type) {
      return res.status(400).json({ error: "All fields are required" });
    }

    try {
      const newExpense = await Expense.create({ driverId, name, amount, date, type });
      res.status(201).json(newExpense);
    } catch (error) {
      res.status(500).json({ error: "Failed to add expense" });
    }
  },



  getDriverExpenses: async (req, res) => {
    const { driverId } = req.params;

    try {
      const expenses = await Expense.findAll({ where: { driverId }, include: [Driver] });

      if (expenses.length === 0) {
        return res.status(404).json({ message: "No expenses found for this driver" });
      }

      res.status(200).json(expenses);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch expenses" });
    }
  },

  DriverLogin: async(req,res)=>{

try {
    const { email, password } = req.body;

    // Check if email and password are provided
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    // Find the driver by email
    const driver = await Driver.findOne({ where: { email } });

    if (!driver) {
      return res.status(404).json({ success: false, message: "Driver not found" });
    }

    // Check if the password matches
    if (driver.password !== password) {
      return res.status(401).json({ success: false, message: "Invalid password" });
    }

    // Return success response with driver ID
    return res.status(200).json({
      success: true,
      message: "Login successful",
      driverId: driver.id,
    });
  } catch (error) {
    console.error("Error in DriverLogin:", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
  },
  editExpense: async (req, res) => {
    try {
        const { id } = req.params;
        const { name, amount, date, type } = req.body;
        if (!name || !amount || !date || !type) {
            return res.status(400).json({ error: "All fields are required" });
        }
        const updatedExpense = await Expense.update(
            { name, amount, date, type },
            { where: { id } }
        );
        if (updatedExpense[0] === 0) {
            return res.status(404).json({ error: "Expense not found" });
        }
        res.status(200).json({ message: "Expense updated successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to update expense" });
    }
},

deleteExpense: async (req, res) => {
    try {
        const { id } = req.params;
        const result = await Expense.destroy({ where: { id } });
        if (result) {
            res.status(200).json({ message: "Expense deleted successfully" });
        } else {
            res.status(404).json({ error: "Expense not found" });
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to delete expense" });
    }
}
  
};