const express = require('express')
const router = express.Router();
const userController = require ("../controllers/userController.js");  



router.get('/',userController.showHomepage)
router.post('/add-user', userController.handleAddUser);


module.exports = router;

