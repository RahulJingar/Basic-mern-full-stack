const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  phone: {
    type: Number,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
  },
  // middleName: {
  //   type: String,
  //   required: true
  // },

  // lastName: {
  //   type: String,
  //   required: true
  // },

  // caste: {
  //   type: String,
  //   required: true
  // },

  // religion: {
  //   type: String,
  //   required: true
  // },

  // address: {
  //   type: String,
  //   required: true
  // },

  // state: {
  //   type: String,
  //   required: true
  // }

  },
   {
    timestamps: true,
    versionKey: false,
    //  paranoid: true, 
    // default: true
  },
);



module.exports = mongoose.model("user",userSchema);