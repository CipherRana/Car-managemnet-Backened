const { Car,Driver } = require("../models");

module.exports={
    registerCar : async (req, res) => {
  try {
    const { model, make, variant, color, plateNumber } = req.body;
    const newCar = await Car.create({ model, make, variant, color, plateNumber });
    res.status(201).json({ message: "Car registered successfully", car: newCar });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
},

getCarDetail: async (req,res)=>{
    try {
        const cars = await Car.findAll();
        
        if (!cars.length) {
            return res.status(404).json({ message: 'No cars found' });
        }
        
        return res.status(200).json(cars);
    } catch (error) {
    
        res.status(500).json({ error: error.message });
    }
},

editCar: async (req, res) => {
    try {
        const { id, make, model, variant, color, plateNumber } = req.body;

        // Validate the required fields
        if (!id || !make || !model || !variant || !color || !plateNumber) {
            return res.status(400).json({ success: false, message: "All fields are required!" });
        }

        // Update the car details by ID
        const updatedCar = await Car.update(
            { make, model, variant, color, plateNumber }, // Fields to update
            { where: { id } } // Condition for matching the car
        );

        // Check if the update affected any rows
        if (updatedCar[0] === 0) {
            return res.status(404).json({ success: false, message: "Car not found!" });
        }

        res.status(200).json({ success: true, message: "Car details updated successfully!" });
    } catch (error) {
        console.error("Error updating car:", error);
        res.status(500).json({ success: false, message: "Server error. Please try again later." });
    }
},

deleteCar: async (req, res) => {
    try {
      const { plateNumber } = req.params; // Get the plate number from the request parameters
  
      // Check if the plate number is provided
      if (!plateNumber) {
        return res.status(400).json({ success: false, message: "Plate number is required" });
      }
  
      // Perform the delete operation
      const deletedCar = await Car.destroy({ where: { plateNumber } }); // Adjust based on your ORM
  
      // Check if the car was found and deleted
      if (!deletedCar) {
        return res.status(404).json({ success: false, message: "Vehicle not found" });
      }
  
      // Respond with success
      return res.status(200).json({ success: true, message: "Vehicle deleted successfully" });
    } catch (error) {
      console.error("Error deleting vehicle:", error);
      res.status(500).json({ success: false, message: "An error occurred while deleting the vehicle" });
    }
  },  


  assignDriver: async (req, res) => {
    try {
      const { id, shift, driverId } = req.body;
  
      // Validate input
      if (!id || !shift || !driverId) {
        return res.status(400).json({ error: "carId, shift, and driverId are required." });
      }
  
      // Check if the driver exists
      const driver = await Driver.findByPk(driverId);
      if (!driver) {
        return res.status(404).json({ error: "Driver not found." });
      }
  
      // Find the car
      const car = await Car.findByPk(id);
      if (!car) {
        return res.status(404).json({ error: "Car not found." });
      }
  
      // Update the driver ID based on the shift
      if (shift === "Morning") {
        car.morningShiftDriverId = driverId;
      } else if (shift === "Evening") {
        car.eveningShiftDriverId = driverId;
      } else {
        return res.status(400).json({ error: "Invalid shift. Must be 'Morning' or 'Evening'." });
      }
  
      // Save the updated car record
      await car.save();
  
      // Respond with success
      res.status(200).json({
        message: `Driver assigned successfully.`,
        data: {
          carId: car.id,
          shift: shift,
          driverId: driverId,
        },
      });
    } catch (error) {
      console.error("Error assigning driver:", error);
      res.status(500).json({ error: "An error occurred while assigning the driver." });
    }
  }
  

}
