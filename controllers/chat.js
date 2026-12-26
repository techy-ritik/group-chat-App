const chatModel = require("../models/chat");

// let clientresObjects = [];   // it's temporary array for storing the res object of each user while using long polling

exports.addChatMsg = async (req, res) => {
  try {
    const loggedInUser = req.user;
    const { sentChat } = req.body;

    if (sentChat.length == 0) {
      return res.status(500).json({ message: "no message found" });
    }

    const newStoredMsg = await chatModel.create({
      chatMsg: sentChat,
      UserId: loggedInUser.id,
    });

    res.status(200).json(newStoredMsg);

    /** long polling implementation */
    //-----------------------------------------
    // clientresObjects.forEach((clientElement) => {
    //   clearTimeout(clientElement.timeOut);
    //   clientElement.res.json([newStoredMsg]);
    // });
    // clientresObjects = [];
    // res.status(200).json('new chat sent through fetchChat api call');
    //------------------------------------------------------------------
    
  } catch (err) {
    console.log(err);
  }
};

exports.getChatMsgs = async (req, res) => {
  try {
    console.log("get chat msgs");

    /** long polling implementation */
    //---------------------------
    // const timeOut = setTimeout(() => {
    //   res.json([]);    // here when empty array response is sent back to the client then at same time a new request got created by the client
    //   clientresObjects = clientresObjects.filter((clientElement) => {
    //     clientElement.res != res;
    //   });
    // }, 20000); //  here multiple timeout response will be created for multiple different users of the application . this timeout callback is going to send empty array response if no new msg have been recieved by the server
    // //  we are using filter in clientresobject for keeping only those response object in the array whose timer is running and those res object which is expired are got removed so that whenever new msg arrive then no expired res object should be there in the array otherwise it's going to make err for sending second response even after 1st response of empty array has been sent after timer expiration

    // clientresObjects.push({ res, timeOut }); // here a response object for each user's request and it's timer callback getting stored in the temporary clientresobjects array
    //----------------------------------

    /** we are fetching complete saved chat msg at each user's request */
    //-------------------------------------------------------------------
    const allChat = await chatModel.findAll({
      attributes: ["id", "chatMsg", "UserId"],
    });
    res.status(200).json(allChat);
    //-------------------------------------------------------------------
  } catch (err) {
    console.log(err);
  }
};
