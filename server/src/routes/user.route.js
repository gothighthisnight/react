import { Router } from 'express'
import auth_middleware from '../middlewares/auth.middleware.js'

const router = Router()

router.get('/', auth_middleware, (req, res) => {
    res.json([
        {
            id : 1,
            email : 'pidor@mail.ru'
        },
        {
            id : 2,
            email : 'gay@mail.ru'
        },
        {
            id : 3,
            email : 'shluha@mail.ru'
        },
        {
            id : 4,
            email : 'idiot@mail.ru'
        },
    ])
})

export default router