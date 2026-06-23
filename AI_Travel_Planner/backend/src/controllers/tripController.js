const Trip = require("../models/Trip");

const createTrip = async (req, res) => {
  try {
    const trip = await Trip.create({
      user: req.user.id,
      destination: req.body.destination,
      days: req.body.days,
      budgetType: req.body.budgetType,
      interests: req.body.interests,
      itinerary: req.body.itinerary || {},
      budgetEstimate: req.body.budgetEstimate || {},
      hotels: req.body.hotels || []
    });

    res.status(201).json(trip);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({
      user: req.user.id
    });

    res.json(trips);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createTrip,
  getTrips
};