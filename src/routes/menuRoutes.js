const express = require('express')
const router = express.Router()

const menuController = require('../controllers/menuController')
const { verifyToken } = require('../middleware/auth')

router.get('/', verifyToken('jm_core'), menuController.getMenu)

module.exports = router