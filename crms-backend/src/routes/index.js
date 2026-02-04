const express = require('express');
const router = express.Router();
const AdminRoutes = require('./admin');
// const UserRoutes = require('./users');

router.use('/admin',AdminRoutes)
// router.use('/users',UserRoutes)
// router.use('/students')

module.exports = router