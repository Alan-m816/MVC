const userModel = require('../models/userModel.js')

function showHomepage(req, res){
    const users = userModel.getAllUsers();
    res.render ('home', {users})

}
function handleAddUser (req,res){
    const {name }= req.body;
    if(name) userModel.addUser(name);
    res.redirect('/')
}

module.exports = {showHomepage,handleAddUser};

