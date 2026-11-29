const express = require('express');
const router = express.Router();

const userController= require('../controllers/user')

router.get('/',userController.getSignUpPage)

// router.post();

module.exports = router;