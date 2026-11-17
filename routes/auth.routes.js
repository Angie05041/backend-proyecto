// traemos express para poder crear las rutas
const express = require('express');

// el router es como una mini oficina donde guardamos las rutas de este modulo
const router = express.Router();

// traemos las dos funciones que hicimos en el controlador
const { register, login } = require('../controllers/auth.controller');

// post significa que el usuario nos esta enviando datos
// cuando lleguen a /register se ejecuta la funcion register
router.post('/register', register);

// cuando lleguen a /login se ejecuta la funcion login
router.post('/login', login);

// exportamos el router para montarlo en index.js
module.exports = router;