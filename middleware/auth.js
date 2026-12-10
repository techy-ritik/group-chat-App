const jwt = require("jsonwebtoken");
const dotenv = require('dotenv');
dotenv.config();
const userModel = require('../models/user')


exports.userAuthentication = async (req, res, next) => {
  try {
    const token = req.header("Authorization");
    console.log('token',token);

    if(!token){
        res.status(401).json({message : "please login again..!"});
        return;
    }

    const currentUserDetailInToken = jwt.verify(token, process.env.SECRET_ENCRYPTION_KEY);
    console.log(currentUserDetailInToken)

    const currentUser = await userModel.findByPk(
      currentUserDetailInToken.userId,
    );

    req.user = currentUser;

    next();
  } catch (err) {
    console.log(err);
  }
};
