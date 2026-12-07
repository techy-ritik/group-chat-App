const Sequelize = require('sequelize')
const sequelize = require('../util/database');

const chat = sequelize.define('Chat',{
    id:{
        type : Sequelize.INTEGER,
        primaryKey : true,
        allowNull : true,
        autoIncrement : true,
    },
    chatMsg : {
        type : Sequelize.STRING,
        allowNull : false,
    }
})

module.exports = chat;