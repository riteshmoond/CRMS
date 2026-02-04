const express = require('express');
// const { AdminControllers } = require('../../controller');

const { AdminController } = require("../../controller");

const router = express.Router();

router.post('/signin', AdminController.AuthController.signIn)
router.post('/signout', AdminController.AuthController.signout)

module.exports = router