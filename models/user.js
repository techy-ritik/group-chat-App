const Sequelize = require('sequelize');
const sequelize = require('../util/database');

const user = sequelize.define('User',{
    id:{
        type : Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement : true,
        allowNull: false,
    },
    username : {
        type : Sequelize.STRING,
        allowNull : false
    },
    email:{
        type : Sequelize.STRING,
        allowNull : false
    },
    phone:{
        type : Sequelize.STRING,
        allowNull : false,
    },
    password:{
        type:Sequelize.STRING,
        allowNull : false,
    }
})

module.exports = user;