const express = require('express')
const userRoutes = require("./admin.user.routes")
const authRoutes = require("./admin.auth.routes")
const userDetailsRoutes = require("./user_details.routes");
const planRoutes = require('./plan.routes')

const router = express.Router()
router.use('/users', userRoutes)
router.use('/auth', authRoutes)
router.use('/details', userDetailsRoutes);
router.use('/plans', planRoutes);
module.exports = router