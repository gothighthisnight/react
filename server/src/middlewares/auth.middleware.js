import jwt from 'jsonwebtoken'

const auth_middleware = (req, res, next) => {
    try {
        const token = req.cookies.token

        if (!token) {
            return res.status(401).json({
                message : 'не авторизован'
            })
        }

        const payload = jwt.verify(
            token,
            process.env['JWT_SECRET']
        )

        console.log(payload)
        
        req.admin = payload

        next()
    } catch (e) {
        return res.status(401).json({
            message : 'не авторизован'
        })
    }
}

export default auth_middleware
