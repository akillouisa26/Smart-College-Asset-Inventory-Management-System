const mongoose = require("mongoose");

const assetSchema = new mongoose.Schema({
  assetName: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  status: {
    type: String,
    enum: ["Available", "Issued", "Damaged"],
    required: true,
    default: "Available",
  },
});

module.exports = mongoose.model("Asset", assetSchema);
