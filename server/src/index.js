import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import cookie_parser from 'cookie-parser'
import 'dotenv/config'

import auth_route from './routes/auth.route.js'
import user_route from './routes/user.route.js'

const app = express()

app.use(express.json())
app.use(cookie_parser())

app.use(
    cors({
        origin: [
            "http://localhost:5173",
            "http://127.0.0.1:5173"
        ],
        credentials : true
    })
)

app.get('/api/test', (req, res) => {
    res.json({ message : 'Сервер работает' })
})

app.use('/auth', auth_route)
app.use('/users', user_route)

const start = async () => {
    try {
        await mongoose.connect(process.env['MONGO'])

        app.listen(process.env['PORT'], () => {
            console.log(`Сервер запущен ${process.env['PORT']}`)
        })
    } catch (e) {
        console.error(e)
    }
}

start()
