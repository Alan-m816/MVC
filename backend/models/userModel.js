const users =[];

function getAllUsers(){
    return users;

}
function addUser(name){
    users.push({name});
}

module.exports ={getAllUsers,addUser}


