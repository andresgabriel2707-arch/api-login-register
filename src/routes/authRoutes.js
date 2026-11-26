const express = require('express');
const { body } = require('express-validator');
const { registrar, iniciarSesion } = require('../controllers/authController');
const validarEntrada = require('../middleware/validarEntrada');

const router = express.Router();

// Registro: nombre, correo válido y contraseña de mínimo 8 caracteres.
router.post('/registro', [
  body('nombre').trim().notEmpty().withMessage('El nombre es obligatorio.')
    .isLength({ max: 100 }).withMessage('El nombre no puede superar 100 caracteres.'),
  body('correo').trim().isEmail().withMessage('Debe ingresar un correo válido.')
    .isLength({ max: 254 }).withMessage('El correo es demasiado largo.'),
  body('contrasena').isString().isLength({ min: 8, max: 72 })
    .withMessage('La contraseña debe tener entre 8 y 72 caracteres.')
], validarEntrada, registrar);

// Inicio de sesión: el correo y la contraseña son obligatorios.
router.post('/login', [
  body('correo').trim().isEmail().withMessage('Debe ingresar un correo válido.'),
  body('contrasena').isString().notEmpty().withMessage('La contraseña es obligatoria.')
], validarEntrada, iniciarSesion);

module.exports = router;
