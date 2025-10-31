const express = require("express");
const route = express.Router();
const userController = require("../Controller/product");
const auth = require('../middleware/authMiddleware');


route.post("/createproduct",auth, userController.addProduct);
route.get("/getProduct",auth, userController.getProduct);


module.exports = route;
