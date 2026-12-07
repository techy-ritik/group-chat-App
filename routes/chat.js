const express = require('express');
const router = express.Router();

const chatModel = require('../controllers/chat');
const authMiddleware = require('../middleware/auth')

router.post("/add-chat",authMiddleware.userAuthentication,chatModel.addChatMsg);


module.exports = router;