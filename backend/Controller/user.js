const user = require("../Model/userModel");
const bcrypt = require("bcrypt");
const moment = require("moment");
const jwt = require("jsonwebtoken");
const privateKey = "hjcewfbdfjkewfwemnhfvbsjd";
const newData = require("../Model/userSchema");
const AddToCart = require("../Model/userAddToCart");

exports.createUser = async (req, res) => {
  try {
    const { name, phone, email, password } = req.body;
    console.log(req.body.name);
    if (!(name && phone && email && password)) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await user.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User already exists, please login" });
    }

    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);

    const newUser = await user.create({
      name,
      phone,
      email,
      password: hash,
    });

    return res.status(201).json({
      message: "User created successfully",
      data: newUser,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const alreadyEmail = await user.findOne({ email });

  if (!alreadyEmail) {
    return res.status(404).send({ message: "please signup first" });
  }

  const dbPassword = alreadyEmail.password;

  const match = await bcrypt.compare(password, dbPassword);
  console.log(`>>>>match>>>>`, match);

  if (!match) {
    return res.status(404).send({ message: "incorrect password" });
  } else {
    const token = jwt.sign({ email }, privateKey, { expiresIn: "7d" });
    return res.status(201).send({ message: "user login successfully", token });
  }
};

exports.add = async (req, res) => {
  try {
    const { name, phone, email, password } = req.body;

    const data = await user.create({
      name,
      phone,
      email,
      password,
    });

    console.log(">>>>data>>>>>", data);

    res.status(201).json({
      message: "User created successfully",
      data: data,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong",
      error: error.message,
    });
  }
};

exports.getData = async (req, res) => {
  try {
    const data = await user.find();
    res.status(202).send(data);
  } catch (error) {
    return res.status(500).send({ error: error.message });
  }
};

exports.allData = async (req, res) => {
  console.log(`>>>>>>>req.userDetails`, req.userDetail);
  try {
    const getData = await user.find();
    console.log(`>>>>getData>>>>>`, getData);
    res.status(200).json(getData);
  } catch (error) {
    return res.status(500).send({ error: error.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const id = req.params.id;
    console.log(`>>>>>>>id>>>>>`, id);
    const getOne = await user.findById(id);
    res.status(200).json(getOne);
  } catch (error) {
    return res.status(500).send({ error: error.message });
  }
};

exports.uniqueOne = async (req, res) => {
  try {
    const id = req.query.id;
    console.log(`>>>>>>>>queryId>>>>>>>`, id);
    const uniqOne = await user.findById(id);
    console.log(`>>>>>uniqOne>>>>>>`, uniqOne);
    res.status(200).json(uniqOne);
  } catch (error) {
    return res.status(500).send({ error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const id = req.params.id;
    console.log(`>>>>>>>>>id>>>>>>>>>>`, id);
    const removeData = await user.findByIdAndDelete(id);
    console.log(`>>>>>>>removeData>>>>>>`, removeData);
    res.status(200).json({
      isActive: "remove data",
      data: removeData,
    });
  } catch (error) {
    return res.status(500).send({ error: error.message });
  }
};

// exports.update = async (req, res) => {
//   try {
//     console.log(`>>>>>>req.body>>>>>`, req.body);
//     const id = req.body.id;
//     const data = req.body;
//     const updateData = await user.findByIdAndUpdate(id, data);
//     console.log(`>>>>>updateData>>>>`, updateData);
//     return res.status(202).send(updateData);
//   } catch (error) {
//     return res.status(500).send({ error: error.message });
//   }
// };

exports.update = async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    const updateData = await user.findByIdAndUpdate(id, data);
    res.status(202).send(updateData);
  } catch (error) {
    return res.status(500).send({ error: error.message });
  }
};

// exports.update = async (req, res) => {
//   try {
//     // const id = req.query.id;
//     const { id } = req.query;
//     const data = req.body;
//     const updateData = await user.findByIdAndUpdate(id, data);
//     res.status(202).send(updateData);
//   } catch (error) {
//     return res.status(500).send({ error: error.message });
//   }
// };

exports.reset = async (req, res) => {
  const { email, oldPassword, newPassword } = req.body;

  const alreadyEmail = await user.findOne({ email });

  if (!alreadyEmail) {
    return res.status(404).send({ message: "invalid user" });
  }

  const dbPassword = alreadyEmail.password;
  const id = alreadyEmail._id;

  const match = await bcrypt.compare(oldPassword, dbPassword);
  console.log(`>>match>>>>`, match);

  if (!match) {
    return res.status(404).send({ message: "incorrect password" });
  } else {
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(newPassword, salt);

    const data = {
      password: hash,
    };

    const result = await user.findOneAndUpdate(id, data);
    return res
      .status(202)
      .send({ message: "password update successfully!!", result });
  }
};

exports.forget = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    const alreadyEmail = await user.findOne({ email });
    if (!alreadyEmail) {
      return res.status(404).send({ message: "invalid user" });
    }

    const salt = bcrypt.genSaltSync(10);
    const hashPassword = bcrypt.hashSync(newPassword, salt);

    const id = alreadyEmail._id;
    const data = {
      password: hashPassword,
    };

    const result = await user.findOneAndUpdate(id, data);
    return res
      .status(202)
      .send({ message: "forgot password update successfully!!", result });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
};

exports.sortData = async (req, res) => {
  try {
    const { sort } = req.body;
    const order = sort === "hightolow" ? -1 : 1;

    const data = await newData.find().sort({ price: order });
    console.log(`>>>data>>`, data);
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const {
      name,
      price,
      description,
      category,
      stock,
      image,
      Dimensions,
      Quantity,
      ManufacturingDate,
      Brand,
      Features,
      Condition,
      Apple,
      Samsung,
      Nike,
      Local,
      Warranty,
      FreeDelivery,
      EcoFriendly,
      DiscountAvailable,
    } = req.body;
    const item = new AddToCart({
      name,
      price,
      description,
      category,
      stock,
      image,
      Dimensions,
      Quantity,
      ManufacturingDate,
      Brand,
      Features,
      Condition,
      Apple,
      Samsung,
      Nike,
      Local,
      Warranty,
      FreeDelivery,
      EcoFriendly,
      DiscountAvailable,
    });
    console.log(`>>item>>`, item);
    await item.save();
    res.status(202).send({ message: "Add to cart successfully", item });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
};

exports.getCart = async (req, res) => {
  try {
    const items = await AddToCart.find();
    res
      .status(202)
      .send({ message: "your card will be show on the UI", items });
  } catch (error) {
    res.status(500).status({ error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const id = req.params.id;
    console.log(`>>>>>>>>>id>>>>>>>>>>`, id);
    const removeData = await AddToCart.findByIdAndDelete(id);
    console.log(`>>>>>>>removeData>>>>>>`, removeData);
    res.status(200).json({
      isActive: "remove data",
      data: removeData,
    });
  } catch (error) {
    return res.status(500).send({ error: error.message });
  }
};

exports.calculater = async (req, res) => {
  try {
    const { a, b, c } = req.body;

    switch (b) {
      case "+":
        return res.status(202).send(a + c);
      case "-":
        return res.status(202).send(a - c);
      case "*":
        return res.status(202).send(a * c);
      case "/":
        return res.status(202).send(a / c);
      default:
        return res.status(400).send("Invalid operator");
    }
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
};

exports.otp = async (req, res) => {
  try {
    const { length } = req.body;
    console.log(length);

    let otp = "";

    for (let i = 0; i < length; i++) {
      otp += Math.floor(Math.random() * 10);
    }
    return res.status(202).send(otp);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.dob = async (req, res) => {
  try {
    const date = moment(req.body.date);
    const now = moment();
    const final = date.diff(now, "days");
    console.log(`diffrences: `, final);
    res.status(202).json(final);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
};

exports.bmi = async (req, res) => {
  try {
    const { height, weight } = req.body;

    const heightInMeter = height / 100;
    const bmiCalculate = weight / (heightInMeter * heightInMeter);

    console.log(">>>>>bmi>>", bmiCalculate);

    res.status(202).send(bmiCalculate.toFixed(2));
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
};
