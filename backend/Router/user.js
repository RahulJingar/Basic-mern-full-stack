const express = require("express");
const route = express.Router();
const userController = require("../Controller/user");
const auth = require('../middleware/authMiddleware');


route.get("/allData", auth, userController.allData);
route.post("/create", userController.createUser);
route.post("/addToCart", userController.addToCart);
route.get("/getCart", userController.getCart);
route.post("/insert", userController.add);
route.post("/sortData", userController.sortData);
route.patch("/reset", userController.reset);
route.patch("/forget", userController.forget);
route.post("/login", userController.login);
route.get("/getData", userController.getData);
route.get("/getOne/:id", userController.getOne);
route.get("/uniqueOne/:id", userController.uniqueOne);
route.get("/uniqueOne", userController.uniqueOne);
route.delete("/remove/:id", userController.remove);
route.delete("/delete/:id", userController.delete);
route.put("/update", userController.update);
route.put("/update/:id", userController.update);
route.put("/update", userController.update);
route.post("/calculater", userController.calculater);
route.post("/otp", userController.otp);
route.post("/dob", userController.dob);
route.post("/bmi", userController.bmi);

module.exports = route;
