const mongoose = require('mongoose');

// MongoDB crea la colección usuarios al guardar el primer documento.
const usuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true, maxlength: 100 },
  correo: {
    type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254
  },
  // El hash no se devuelve en consultas normales.
  passwordHash: { type: String, required: true, select: false }
}, { timestamps: true, collection: 'usuarios' });

module.exports = mongoose.model('Usuario', usuarioSchema);
