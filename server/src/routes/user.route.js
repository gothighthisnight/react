import { Router } from 'express'
import user_model from '../models/user.model.js'
import auth_middleware from '../middlewares/auth.middleware.js'

const router = Router()

router.get('/', auth_middleware, async (req, res) => {
    try {
        const users = await user_model.find()
        
        res.json({ users })
    } catch (e) {
        console.error(e)

        res.status(500).json({
            message : 'ошибка сервера'
        })
    }
})

export default router