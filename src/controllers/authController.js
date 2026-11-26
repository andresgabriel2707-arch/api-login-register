const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

// Registra el usuario guardando un hash bcrypt, nunca la clave en texto plano.
async function registrar(req, res, next) {
  try {
    const nombre = req.body.nombre.trim();
    const correo = req.body.correo.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(req.body.contrasena, 12);
    const usuario = await Usuario.create({ nombre, correo, passwordHash });

    return res.status(201).json({
      mensaje: 'Registro satisfactorio.',
      usuario: { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo }
    });
  } catch (error) {
    // El índice único protege también ante dos registros simultáneos del mismo correo.
    if (error.code === 11000) {
      return res.status(409).json({ mensaje: 'Ya existe una cuenta con ese correo.' });
    }
    return next(error);
  }
}

// Compara la contraseña con bcrypt y entrega un JWT cuando coincide.
async function iniciarSesion(req, res, next) {
  try {
    const correo = req.body.correo.trim().toLowerCase();
    const usuario = await Usuario.findOne({ correo }).select('+passwordHash');

    // La misma respuesta evita revelar si el correo está registrado.
    if (!usuario || !(await bcrypt.compare(req.body.contrasena, usuario.passwordHash))) {
      return res.status(401).json({ mensaje: 'Error en la autenticación.' });
    }

    const token = jwt.sign(
      { id: usuario.id, correo: usuario.correo },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );

    return res.status(200).json({
      mensaje: 'Autenticación satisfactoria.',
      token,
      usuario: { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo }
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = { registrar, iniciarSesion };
