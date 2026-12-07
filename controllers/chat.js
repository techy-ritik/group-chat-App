const chatModel = require("../models/chat");

exports.addChatMsg = async (req, res) => {
  try {
    const loggedInUser = req.user;
    const { sentChat } = req.body;

    const newStoredMsg = await chatModel.create({
      chatMsg: sentChat,
      UserId: loggedInUser.id,
    });

    res.status(200).json(newStoredMsg);

  } catch (err) {
    console.log(err);
  }
};
