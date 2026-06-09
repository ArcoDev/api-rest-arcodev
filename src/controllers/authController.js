const { getDatabase } = require('../config/database')
const { generateToken, hashToken } = require('../middleware/auth')

const login = async (req, res) => {
    const { usuario, password } = req.body
    let connection

    try {
        const pool = await getDatabase('jm_core')
        connection = await pool.getConnection()

        const parameters = {
            Stored: 'PA_CORE_ConMenu',
            Opcion: 'VU',
            Usuario: usuario,
            Password: password
        }

        const [rows] = await connection.query(
            'CALL PA_CORE_ConMenu(?)',
            [JSON.stringify(parameters)]
        )

        const results = rows.filter(result => Array.isArray(result))
        const infoUser = results?.[0]?.[0]

        if (!infoUser) {
            return res.status(401).json({
                success: false,
                message: 'Usuario o contraseña incorrectos.'
            })
        }

        const token = generateToken({
            usuario: infoUser.UserActive,
            nombre: infoUser.NOMBRE,
            correo: infoUser.CORREO
        })

        const tokenHash = hashToken(token)

        await connection.query(
            'CALL PA_CORE_CrearSesionUsuario(?)',
            [JSON.stringify({
                Usuario: infoUser.UserActive,
                TokenHash: tokenHash,
                Ip: req.ip,
                UserAgent: req.headers['user-agent'] || ''
            })]
        )

        res.cookie('authToken', token, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 8 * 60 * 60 * 1000
        })

        return res.json({
            success: true,
            user: {
                usuario: infoUser.UserActive,
                area: infoUser.AREA,
                nombre: infoUser.NOMBRE,
                puesto: infoUser.PUESTO,
                correo: infoUser.CORREO,
                img: infoUser.IMG
            }
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    } finally {
        if (connection) connection.release()
    }
}

const session = async (req, res) => {
    return res.json({
        success: true,
        user: req.user
    })
}

module.exports = {
    login,
    session
}