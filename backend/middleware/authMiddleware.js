const jwt = require("jsonwebtoken");
const user = require("../Model/userModel");

module.exports = async (req, res, next) => {
  console.log(`>>>>>req>>>`, req.headers);
  console.log(`>>>>>req>>>`, req.headers.authorization);

  const bearearToken = req.headers.authorization;
  if (!bearearToken) {
    res.status(500).send({ message: "token is not found" });
  }

  const token = bearearToken.split(" ")[1];
  console.log(`>>token>>`, token);

  if (!token) {
    res.status(500).send({ message: "Invalid token" });
  }

  const decode = jwt.verify(token, "hjcewfbdfjkewfwemnhfvbsjd");
  console.log(`>>Decode>>`, decode);

  if (!decode) {
    res.status(500).send({ message: "user not found" });
  }

  const email = decode.email;
  console.log(`>>email>>`, email);

  const userDetail = await user.find();
  console.log(`>>>userDetail>>`, userDetail);

  if (!userDetail) {
    res.status(500).send({ message: "no user found" });
  }
  req.userDetail = userDetail;

  next();
};

//req.url
//req.originalurl
// what is the diffrence between populate and lookup
// roll base api kese banate hain
// how to make refrence in user model
// how to store the jwt from cookie
