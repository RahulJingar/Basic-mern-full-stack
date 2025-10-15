const express = require("express");
const mongoose = require("mongoose");
var moment = require("moment"); 
const app = express();
const port = 8080;
const cors = require('cors');
app.use(cors());

const mongoURL = "mongodb://127.0.0.1:27017/rahulCompany";
app.use(express.json());


mongoose
  .connect(mongoURL)
  .then(() => console.log(`mongoose connected successfully`))
  .catch((error) => console.log(`error in connection`, error));

  
// const Schema = mongoose.Schema

// const state = new Schema({
//   data: Schema.Types.Mixed
// })

const userRoutes = require('./Router/user');

app.use('/users',userRoutes);

// const userSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     require: true,
//   },
//   phone: {
//     type: Number,
//     require: true,
//   },
//   email: {
//     type: String,
//     require: true,
//   },
//   password: {
//     type: String,
//     require: true,
//   },
// });

// const user = mongoose.model("students", userSchema);

// app.post("/create", async (req, res) => {
  // try {
  //     const { name, phone, email, password } = req.body;
  // if (!(name && phone && email && password)) {
  //   return res.status(404).send({ message: "all field are required" });
  // }
  // const data = req.body;
  // const result = new user(data);
  // const response = await result.save();
  // return res.status(201).send(response);
  // } catch (error) {
  //   return res.status(500).send({error: error.message})
  // }
// });

// app.get("/getData", async (req, res) => {
  // try {
  // const data = await user.find();
  // res.status(202).send(data);
  // } catch (error) {
  //   return res.status(500).send({error: error.message})  
  // }
// });

// app.get("/allData", async (req, res) => {
//  try {
//   const getData = await user.find();
//   console.log(`>>>>getData>>>>>`, getData);
//   res.status(200).json(getData);
//  } catch (error) {
//   return res.status(500).send({error: error.message})  
//  }
// });

// app.get("/getOne/:id", async (req, res) => {
  // try {
  // const id = req.params.id;
  // console.log(`>>>>>>>id>>>>>`, id);
  // const getOne = await user.findById(id);
  // res.status(200).json(getOne);
  // } catch (error) {
  // return res.status(500).send({error: error.message})    
  // }
// });

// app.get("/uniqueOne", async (req, res) => {
  // try {
  // const id = req.query.id;
  // console.log(`>>>>>>>>queryId>>>>>>>`, id);
  // const uniqOne = await user.findById(id);
  // console.log(`>>>>>uniqOne>>>>>>`, uniqOne);
  // res.status(200).json(uniqOne);
  // } catch (error) {
  //   return res.status(500).send({error: error.message})
  // }
// });

// app.delete("/remove/:id", async (req, res) => {
// try {
//   const id = req.params.id;
//   console.log(`>>>>>>>>>id>>>>>>>>>>`, id);
//   const removeData = await user.findByIdAndDelete(id);
//   console.log(`>>>>>>>removeData>>>>>>`, removeData);
//   res.status(200).json({
//     message: "remove data",
//     data: removeData
//   });
// } catch (error) {
//   return res.status(500).send({error: error.message})
// }
// });

// app.put("/update", async (req, res) => {
  // try {
  // console.log(`>>>>>>req.body>>>>>`, req.body);
  // const id = req.body.id;
  // const data = req.body;
  // const updateData = await user.findByIdAndUpdate(id, data);
  // console.log(`>>>>>updateData>>>>`, updateData);
  // return res.status(202).send(updateData);
  // } catch (error) {
  // return res.status(500).send({error: error.message})  
  // }
// });

// app.put("/update/:id", async (req, res) => {
  // try {
  // const id = req.params.id;
  // const data = req.body;
  // const updateData = await user.findByIdAndUpdate(id, data);
  // res.status(202).send(updateData);
  // } catch (error) {
  //   return res.status(500).send({error: error.message})
  // }
// });

// app.put("/update", async (req, res) => {
// try {
//     // const id = req.query.id;
//   const { id } = req.query;
//   const data = req.body;
//   const updateData = await user.findByIdAndUpdate(id, data);
//   res.status(202).send(updateData);
// } catch (error) {
//   return res.status(500).send({error: error.message})
// }
// });

// app.post("/calc", async (req, res) => {
  // try {
  //   const { a, b, c } = req.body;

  //   switch (b) {
  //     case "+":
  //       return res.status(202).send(a + c);
  //     case "-":
  //       return res.status(202).send(a - c);
  //     case "*":
  //       return res.status(202).send(a * c);
  //     case "/":
  //       return res.status(202).send(a / c);
  //     default:
  //       return res.status(400).send("Invalid operator");
  //   }
  // } catch (error) {
  //   res.status(500).send({error: error.message});
  // }
// });

// app.post("/otp", async (req, res) => {
  // try {
  //   const { length } = req.body;
  //   console.log(length);

  //   let otp = "";

  //   for (let i = 0; i < length; i++) {
  //     otp += Math.floor(Math.random() * 10);
  //   }
  //   return res.status(202).send(otp);
  // } catch (error) {
  //   res.status(500).send(error);
  // }
// });

// app.post("/dob", async (req, res) => {
  // try {
  //   const date = moment(req.body.date);
  //   const now = moment();
  //   const final = date.diff(now, "days");
  //   console.log(`diffrences: `, final);
  //   res.status(202).json(final);
  // } catch (error) {
  //   res.status(500).send(error);
  // }
// });

app.listen(port, () => {
  console.log(`server is running on ${port}`);
});
