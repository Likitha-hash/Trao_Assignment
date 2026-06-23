const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    destination: String,

    days: Number,

    budgetType: String,

    interests: [String],

    itinerary: Object,

    budgetEstimate: Object,

    hotels: [String]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Trip", tripSchema);