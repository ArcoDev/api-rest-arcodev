require('dotenv').config()
const express = require('express')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const swaggerUi = require('swagger-ui-express')
const YAML = require('yamljs')
const routes = require('./src/routes')
const app = express()
// Swagger
const swaggerDocument = YAML.load('./docs/swagger.yml')

// Middleware
app.use(cookieParser())
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost',
    credentials: true
}))
app.use(express.json())

// Health Check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: '🚀 API REST CORRIENDO CORRECTAMENTE 🎇'
    })
})

// Swagger UI
app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument, {
        explorer: true,
        customSiteTitle: 'API REST Documentation'
    })
)

// API Routes
app.use('/api', routes)

// Server
app.listen(process.env.APP_PORT, () => {
    console.log(
        `🚀 API ejecutándose en http://localhost:${process.env.APP_PORT}`
    )
    console.log(
        `📚 Swagger disponible en http://localhost:${process.env.APP_PORT}/api-docs`
    )
})