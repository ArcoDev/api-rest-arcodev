const express = require('express')
const router = express.Router()

const authController = require('../controllers/authController')
const { verifyToken } = require('../middleware/auth')

router.post('/login', authController.login)
router.get('/session', verifyToken('jm_core'), authController.session)

module.exports = router