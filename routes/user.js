const express = require('express');
const router = express.Router();

const userController= require('../controllers/user');
const authMiddleware = require('../middleware/auth');

router.get('/',userController.getSignUpPage)

router.post("/register",userController.userSignUp);

router.post('/login',userController.userLogin);

module.exports = router;
