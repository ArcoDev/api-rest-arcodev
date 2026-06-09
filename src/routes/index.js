const express = require('express')
const router = express.Router()

const authRoutes = require('./authRoutes')
const menuRoutes = require('./menuRoutes')

router.use('/auth', authRoutes)
router.use('/menu', menuRoutes)

module.exports = router