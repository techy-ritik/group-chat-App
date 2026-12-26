
/** webSocket implementation */
//--------------------------------
// const chatHandle = (wss) => {
//   let sockets = []; // In this array, all the user's connection will get stored

//   wss.on("connection", (ws) => {
//     // here all those user who will connect with the localhost port of this application will get connected with the webSocket server also
//     sockets.push(ws);   //  we are pushing the connected user's instance who are currently using the application

//     ws.on("message", (message) => {
//       sockets.forEach((connectedUser) => {
//         connectedUser.send(message);
//       }); // here it'll recieve the new msg from the client and will internally send it back to all the connected user's client side
//     });
//   });
// };

// module.exports = chatHandle;
//-------------------------------------

/** socket.io implementation */
//-------------------------------
const socketChatHandle = (socketIoserver) => {
  socketIoserver.on('connection',(socket)=>{
    console.log("user connected with connection id:",socket.id);

    socket.on('chat-message',(message)=>{     // here by calling .on() method it will recieve the new msg from the client 
      console.log(`new msg from ${socket.id}:`,message);

      socketIoserver.emit("chat-message",{connectionId : socket.id , message : message});         //  here when we call emit with socketIoServer (which is the created server in app.js which connects with all the online users) then it sends the recieved msg to all the connected user on the server
    })  // here 1st argument "chat-message" string should be same in client and server both side on both .on() and .emit() method call
  })
};

module.exports = socketChatHandle;
//---------------------------------


