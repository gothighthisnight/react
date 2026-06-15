import { Router } from 'express'
import bcrypt from 'bcrypt'
import user_model from '../models/user.model.js'
import jwt from 'jsonwebtoken'
import auth_middleware from '../middlewares/auth.middleware.js'

const router = Router()

router.post('/register', async (req, res) => {
    try {
        const { email, password } = req.body

        const exists = await user_model.findOne({ email })

        if (exists) {
            return res.status(400).json({
                message : 'пользователь уже зарегистрирован'
            })
        }

        const password_hash = await bcrypt.hash(password, 10)

        const user = await user_model.create({
            email, password_hash
        })

        res.json({
            id : user._id,
            email : user.email
        })
    } catch (e) {
        console.error(e)

        res.status(500).json({
            message : 'ошибка сервера'
        })
    }
})

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await user_model.findOne({ email })

        if (!user) {
            return res.status(404).json({
                message : 'пользователя не существует'
            })
        }

        const password_hash_compare = await bcrypt.compare(password, user.password_hash)

        if (!password_hash_compare) {
            return res.status(400).json({
                message : 'неверный пароль'
            })
        }

        const token = jwt.sign(
            { id : user._id, email : user.email },
            process.env['JWT_SECRET'],
            { expiresIn : '7d' }
        )

        console.log('Token:', token)

        res.cookie('token', token, {
            httpOnly : true,
            sameSite : 'lax',
            secure : false,
            maxAge : 7 * 24 * 60 * 60 * 1000
        })

        res.json({
            message : 'успешный вход'
        })
    } catch (e) {
        console.error(e)

        res.status(500).json({
            message : 'ошибка сервера'
        })
    }
})

router.get('/me', async (req, res) => {
    try {
        console.log('123')
        console.log(req.cookies)

        res.json({
            cookies : req.cookies
        })
    } catch (e) {
        console.log('456')
        console.error(e)

        res.status(500).json({
            message : 'ошибка сервера'
        })
    }
})

router.get('/profile', auth_middleware, async (req, res) => {
    res.json({
        user : req.user
    })
})

router.post('/logout', (req, res) => {
    res.clearCookie('token')

    res.json({
        message : 'выход выполнен'
    })
})

export default router