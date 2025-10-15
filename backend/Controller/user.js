const user = require("../Model/user");
const bcrypt = require("bcrypt");
const moment = require("moment");
const jwt = require("jsonwebtoken");
const privateKey = "hjcewfbdfjkewfwemnhfvbsjd";

exports.createUser = async (req, res) => {
  try {
    const { name, phone, email, password } = req.body;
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
    const token = jwt.sign({ email }, privateKey);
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
    return res.status(202).send({ message: "password update successfully!!", result });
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
