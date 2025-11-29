const express = require("express");
const { registerCar, getCarDetail, editCar,deleteCar,assignDriver
} = require("../controllers/carController");
const router = express.Router();

router.post("/register", registerCar);
router.get('/carsDetail', getCarDetail);
router.put('/editCar', editCar)
router.delete('/deleteCar/:plateNumber', deleteCar);
router.post("/assignDriver",assignDriver);
module.exports = router;
