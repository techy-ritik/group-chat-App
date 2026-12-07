const express = require("express");

const sequelize = require("./util/database");
const path = require("path");
const dotenv = require("dotenv");
dotenv.config();
const userRoutes = require("./routes/user");
const chatRoute = require('./routes/chat')
require('./models');

const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(express.static('views'))

app.use(express.json({ extended: false }));

app.use(userRoutes);
app.use('/chat',chatRoute);

async function serverStart() {
  try {
    await sequelize.sync();
    app.listen(process.env.PORT || 4000, () => {
      console.log("server is running on port 4000");
    });
  } catch (err) {
    console.log(err);
  }
}
serverStart();