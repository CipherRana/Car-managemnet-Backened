const express = require("express");
const { registerDriver ,driverList,editDriver,deleteDriver,
    unassignedDrivers,addExpenses,getDriverExpenses,DriverLogin, editExpense,deleteExpense
 } = require("../controllers/driverController");
const router = express.Router();

router.post("/register", registerDriver);
router.get("/driverList", driverList);
router.put("/editDriver", editDriver);
router.delete("/deleteDriver", deleteDriver);
router.get('/unassignedDrivers',unassignedDrivers);

router.post('/DriverLogin',DriverLogin);
router.post("/addExpense", addExpenses);                    // Add an expense for a driver
router.get("/getDriverExpenses/:driverId", getDriverExpenses); // Get expenses for a specific driver
router.put('/editExpense/:id',editExpense)
router.delete('/deleteExpense/:id',deleteExpense)
module.exports = router;
