
const router = require('express').Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const Joi = require('joi');

// Validation schema for register — name + email + password
const registerSchema = Joi.object({
    name:     Joi.string().min(2).required(),
    email:    Joi.string().email({ tlds: { allow: false } }).required(),
    password: Joi.string().min(6).required()
});

// Validation schema for login — email + password
const loginSchema = Joi.object({
    email:    Joi.string().email({ tlds: { allow: false } }).required(),
    password: Joi.string().min(6).required()
});

const validateRegister = (req, res, next) => {
    const { error } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    next();
};

const validateLogin = (req, res, next) => {
    const { error } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    next();
};

router.post('/register', validateRegister, authController.register);
router.post('/login',    validateLogin,    authController.login);
router.get('/profile',   authMiddleware,   authController.profile);

module.exports = router;
