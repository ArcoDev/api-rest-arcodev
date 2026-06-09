const { getDatabase } = require('../config/database')

const getMenu = async (req, res) => {
    let connection

    try {
        const pool = await getDatabase('jm_core')
        connection = await pool.getConnection()

        const parameters = {
            Stored: 'PA_CORE_ConMenu',
            Opcion: 'VUS',
            Usuario: req.user.usuario
        }

        const [rows] = await connection.query(
            'CALL PA_CORE_ConMenu(?)',
            [JSON.stringify(parameters)]
        )

        const results = rows.filter(result => Array.isArray(result))

        return res.json({
            success: true,
            response: results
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

module.exports = {
    getMenu
}