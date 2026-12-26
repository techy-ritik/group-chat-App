const express = require("express");

const http = require('http')
const path = require("path");
const dotenv = require("dotenv");
dotenv.config();
const webSocket = require('ws');
const socketIo = require('socket.io');
const sequelize = require("./util/database");
const userRoutes = require("./routes/user");
const chatRoute = require('./routes/chat')
require('./models');
const chatSocket = require('./socket/chat');

const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(express.static('views'))

app.use(express.json({ extended: false }));

app.use(userRoutes);
app.use('/chat',chatRoute);

const server = http.createServer(app);
/** websocket connection setUp */
//-----------------------------------
// const wss = new webSocket.Server({server});       //  here it's created the server with webSocket server and it needs to be connected further for one time only and after that all the communication takes place on that server 
// if(wss){
//   console.log("web socket server created")
// chatSocket(wss);
// }
//--------------------------------------

/** socket.io connection setup */
//-----------------------------------
const socketIoserver = new socketIo.Server(server);
if(socketIoserver){
  console.log('socket.io server created');
  chatSocket(socketIoserver);
}
//-------------------------------------


async function serverStart() {
  try {
    await sequelize.sync();
    server.listen(process.env.PORT || 4000, () => {
      console.log("server is running on port 4000");
    });
  } catch (err) {
    console.log(err);
  }
}
serverStart();