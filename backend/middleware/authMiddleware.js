
const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).send('Access Denied');
    }


    try {
        let tokenString = token;
        if (token.startsWith('Bearer ')) {
            tokenString = token.slice(7, token.length);
        }

        const verified = jwt.verify(tokenString, process.env.TOKEN_SECRET);
        req.user = verified;
        next();
    } catch (err) {
        res.status(400).send('Invalid Token');
    }

};

module.exports = authMiddleware;
