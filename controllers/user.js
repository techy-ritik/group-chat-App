const path = require('path')
const rootDir = require('../util/path')


exports.getSignUpPage = (req,res) =>{
    res.sendFile(path.join(rootDir , 'views/signup.html'))
}
