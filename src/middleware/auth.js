const jwt = require('jsonwebtoken')
const crypto = require('crypto')
const { getDatabase } = require('../config/database')

require('dotenv').config()

const generateToken = (user) => {
    return jwt.sign(
        {
            usuario: user.usuario,
            nombre: user.nombre,
            correo: user.correo
        },
        process.env.JWT_SECRET_KEY,
        {
            expiresIn: '8h'
        }
    )
}

const hashToken = (token) => {
    return crypto
        .createHash('sha256')
        .update(token)
        .digest('hex')
}

const getToken = (req) => {
    return req.cookies?.authToken || null
}

const verifyToken = (database = 'jm_core') => {
    return async (req, res, next) => {
        let connection

        try {
            const token = getToken(req)

            if (!token) {
                return res.status(401).json({
                    success: false,
                    message: 'Token no proporcionado.'
                })
            }

            const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)
            const tokenHash = hashToken(token)

            const pool = await getDatabase(database)
            connection = await pool.getConnection()

            const [rows] = await connection.query(
                `
                    SELECT 1 AS Existe
                    FROM core_usuarios_sesiones
                    WHERE USU_Usuario = ?
                    AND SES_TokenHash = ?
                    AND CAST(SES_Activo AS UNSIGNED) = 1
                    AND SES_FechaExpira > NOW()
                    LIMIT 1
                `,
                [decoded.usuario, tokenHash]
            )

            if (rows.length === 0) {
                return res.status(403).json({
                    success: false,
                    message: 'Sesión expirada o inválida.'
                })
            }

            req.user = decoded
            req.token = token
            req.tokenHash = tokenHash

            next()

        } catch (error) {
            return res.status(403).json({
                success: false,
                message: 'Token inválido o expirado.'
            })
        } finally {
            if (connection) connection.release()
        }
    }
}

module.exports = {
    generateToken,
    verifyToken,
    hashToken,
    getToken
}