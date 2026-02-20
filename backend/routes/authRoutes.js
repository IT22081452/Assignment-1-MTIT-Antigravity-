

const router = require('express').Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware'); // Renamed for clarity if needed, but 'authMiddleware' is fine.
const Joi = require('joi');

const schema = Joi.object({
    username: Joi.string().min(3).required(),
    password: Joi.string().min(6).required()
});

const validateUser = (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) return res.status(400).send({ message: error.details[0].message });
    next();
};

router.post('/register', validateUser, authController.register);
router.post('/login', validateUser, authController.login);
router.get('/profile', authMiddleware, authController.profile);

module.exports = router;

