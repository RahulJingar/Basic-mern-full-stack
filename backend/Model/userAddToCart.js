const mongoose = require("mongoose");

const AddToCart = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  stock: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true
  },
  Dimensions: {
    type: String,
    required: true,
  },
   Quantity: {
    type: String,
    required: true,
  },
   ManufacturingDate: {
    type: String,
    required: true,
  },
   Brand: {
    type: String,
    required: true,
  },
   Features: {
    type: String,
    required: true,
  },
  Condition: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("addToCart", AddToCart);
