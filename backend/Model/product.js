const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    position: {
      type: String,
      required: true
    },

    user_id: {
      type: mongoose.Schema.ObjectId,
      require: true,
      ref: 'user'
    }
  }
);

module.exports = mongoose.model("product", productSchema);
