const { validationResult } = require('express-validator');

// Convierte los errores de express-validator en una respuesta legible para el cliente.
function validarEntrada(req, res, next) {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({
      mensaje: 'Datos de entrada inválidos.',
      errores: errores.array().map(({ path, msg }) => ({ campo: path, mensaje: msg }))
    });
  }
  return next();
}

module.exports = validarEntrada;
