const user = require("../Model/userModel");
const product = require("../Model/product");

exports.addProduct = async (req, res) => {
  try {
    console.log(`>>>>>>>req.body>>>>>>`, req.body);
    const abc = new product(req.body);
    await abc.save();
    return res.status(201).send(abc);
  } catch (error) {
    return res.status(500).send({ error: error.message });
  }
};

// exports.getProduct = async (req,res) => {
//  try {
//    console.log(`>>>req.userDetails`,req.userDetail);
//   const result = await product.findOne({user_id: req.userDetail.user_id}).populate("user_id");
//   return res.status(202).send(result);
//  } catch (error) {
//   return res.status(404).send({error: error.message})
//   console.log(`>>>>>>>error>>>>>`,error)
//  }
// }

exports.getProduct = async (req, res) => {
  try {
    console.log(req.userDetail._id);
    const result = await product.find().populate("user_id");
    console.log(`>>>>>>>>>ans>>>>>>`,ans);
    res.status(202).send(result);
  } catch (error) {
    console.log(`>>>>>>>error>>>>>`, error);
    return res.status(404).send({ error: error.message });
  }
};
