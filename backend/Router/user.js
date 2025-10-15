const express = require("express");
const route = express.Router();
const userController = require("../Controller/user");

// express usecase:- route nikalne ke liye, http method nikalne ke liye

route.post("/create", userController.createUser);
route.post("/insert", userController.add);
route.patch("/reset", userController.reset);
route.post("/login", userController.login);
route.get("/getData", userController.getData);
route.get("/allData", userController.allData);
route.get("/getOne/:id", userController.getOne);
route.get("/uniqueOne/:id", userController.uniqueOne);
route.get("/uniqueOne", userController.uniqueOne);
route.delete("/remove/:id", userController.remove);
route.put("/update", userController.update);
route.put("/update/:id", userController.update);
route.put("/update", userController.update);
route.post("/calculater", userController.calculater);
route.post("/otp", userController.otp);
route.post("/dob", userController.dob);

module.exports = route;
