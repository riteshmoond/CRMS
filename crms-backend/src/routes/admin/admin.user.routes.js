const express = require('express');
const {AdminController}=require('../../controller');
const validateUpdatePassword = require('../../middleware/admin/user.middleware');
const router = express.Router();

router.post('/',AdminController.UserController.createUser)
router.get('/',AdminController.UserController.getUser)
router.put('/access/:id',AdminController.UserController.isBlockedUser)
router.put('/password/:id',validateUpdatePassword, AdminController.UserController.updatePassword)


module.exports = router;