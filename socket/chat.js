const webSocket = require("ws");

const chatHandle = (wss) => {
  let sockets = []; // In this array, all the user's connection will get stored

  wss.on("connection", (ws) => {
    // here those user who will connect with the port of this application will also get connected with the webSocket connection
    sockets.push(ws);   //  we are pushing the connected user's instance who are currently using the application

    ws.on("message", (message) => {
      sockets.forEach((connectedUser) => {
        connectedUser.send(message);
      }); // here it'll recieve the new msg from the client and will internally send it back to all the connected user's client side
    });
  });
};

module.exports = chatHandle;
