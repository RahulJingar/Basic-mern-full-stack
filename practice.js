const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 8080;

const mongoURL = 'mongodb://127.0.0.1:27017/users';
mongoose.connect(mongoURL)
.then(()=>console.log(`Server is connected`))
.catch((error)=>console.log(`server is show in an error`,error))

// const Schema = mongoose.Schema;
// const state = new Schema({
//   data: Schema.Types.Mixed
// })

app.use(express.json())

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  phone: {
    type: Number,
    required: true
  },


  email: {
    type: String,
    required: true
  },

  password: {
    type: String,
    required: true
  },
})

const allData = mongoose.model('users',userSchema);

app.get('/start',async(req,res)=>{
  console.log(`Hello World!!`);
  const all = await allData.find();
  console.log(`>>>>>>all>>>>>>`,all);
  res.status(200).send(all);
})


app.get('/getOne/:id',async(req,res)=>{
  const id = req.params.id;
  const singleData = await allData.findById({_id:id})
  res.status(200).send(singleData);
})

app.delete('/remove/:id',async(req,res)=>{
  const id = req.params.id;
  const removeData = await allData.findByIdAndDelete(id);
  res.status(200).send(removeData);
})

app.post('/create',async(req,res)=>{
  const data = req.body;
  console.log(`>>>>>data>>>>`,data);
  const userData = new allData(data);
  const savedData = await userData.save();
  res.status(202).send(savedData); 
})


app.put('/update',async(req,res)=>{
  console.log(`>>>>>>req.body>>>>>`,req.body);
  const id = req.body.id;
  const data = req.body;
  const updateData = await allData.findByIdAndUpdate(id,data);
  console.log(`>>>>>updateData>>>>`,updateData);
  return res.status(202).send(updateData);
})


app.listen(port,()=>{
  console.log(`Server is running on ${port}`);
})
