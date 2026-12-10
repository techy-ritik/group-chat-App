const express = require('express');
const router = express.Router();

const chatController = require('../controllers/chat');
const authMiddleware = require('../middleware/auth')

router.post("/add-chat",authMiddleware.userAuthentication,chatController.addChatMsg);

router.get("/fetch-msgs",authMiddleware.userAuthentication,chatController.getChatMsgs);


module.exports = router;