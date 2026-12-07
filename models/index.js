const userModel = require('./user');
const chatModel = require('./chat');


userModel.hasMany(chatModel);
chatModel.belongsTo(userModel);

module.exports = {
    userModel,chatModel
}