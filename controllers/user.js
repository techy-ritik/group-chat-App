const path = require("path");
const rootDir = require("../util/path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user");
const dotenv = require("dotenv");
dotenv.config();
const { v4 } = require('uuid');

exports.getSignUpPage = (req, res) => {
  res.sendFile(path.join(rootDir, "views/signup.html"));
};

exports.userSignUp = async (req, res) => {
  try {
    console.log('req.body',req.body);
    const { username, email, phone, password } = req.body;

    const addedUserAvailable = await userModel.findAll({
      where: { email: email },
    });
    const userAvailable = addedUserAvailable[0];
    if (userAvailable) {
      console.log("user available");
      res.status(403).json({ message: "user already exist !" });
      return;
    }

    const saltrounds = 10;
    const hashPassword = await bcrypt.hash(password, saltrounds);

    const newUser = await userModel.create({
      username,
      email,
      phone,
      password: hashPassword,
    });

    console.log("newUser", newUser);
    res.status(200).json(newUser);
  } catch (err) {
    console.log(err);
  }
};

exports.userLogin = async (req, res) => {
  try {
    console.log("req.body",req.body);
    const { email, password } = req.body;

    const loggedInUserAvailable = await userModel.findAll({
      where: { email: email },
    });
    loggedInUser = loggedInUserAvailable[0];
    if (!loggedInUser) {
      res.status(404).json({ message: "user not available" });
      return;
    }
    const matchPassword = await bcrypt.compare(password, loggedInUser.password);
    if (matchPassword == false) {
      res
        .status(401)
        .json({ message: "User not authorized: incorrect password" });
      return;
    }

    console.log("password matched");
    res
      .status(200)
      .json({
        user: loggedInUser,
        message: "User login successfull..",
        token: generateTokens(loggedInUser.id),
      });
  } catch (err) {
    console.log(err);
  }
};

function generateTokens(userId) {
  return (token = jwt.sign(
    { userId: userId },
    process.env.SECRET_ENCRYPTION_KEY,
  ));
}
