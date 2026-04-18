const express = require('express');
const router = express.Router();

const { signup } = require('../Controllers/AuthControllers');
const { signupValidation } = require('../Middlewares/AuthValidation');
const { login } = require('../Controllers/AuthControllers');
const { loginValidation } = require('../Middlewares/AuthValidation');


router.post('/login', loginValidation, login);
router.post('/signup', signupValidation, signup);

module.exports = router;