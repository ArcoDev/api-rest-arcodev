require('dotenv').config()
const mysql = require('mysql2/promise')

const {
    DB_HOST,
    DB_PORT,
    DB_USER,
    DB_PASSWORD
} = process.env

const pools = {}

const getDatabase = async (databaseName) => {
    if (!databaseName) {
        throw new Error('No se proporcionó el nombre de la base de datos')
    }

    if (!pools[databaseName]) {
        pools[databaseName] = mysql.createPool({
            host: DB_HOST,
            port: Number(DB_PORT),
            user: DB_USER,
            password: DB_PASSWORD,
            database: databaseName,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        })

        console.log(`🟢 Pool creado para la base de datos: ${databaseName}`)
    }

    return pools[databaseName]
}

const closeAllDatabases = async () => {
    try {
        await Promise.all(
            Object.values(pools).map(pool => pool.end())
        )

        console.log('🛑 Todos los pools de conexiones han sido cerrados')
    } catch (error) {
        console.error('❌ Error al cerrar pools de conexión:', error)
    }
}

module.exports = {
    getDatabase,
    closeAllDatabases
}