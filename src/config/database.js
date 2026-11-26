const mongoose = require('mongoose');

// La URI local apunta al servicio MongoDB instalado en este computador.
async function conectarBaseDeDatos() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('Falta configurar MONGODB_URI en el archivo .env.');

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log(`MongoDB conectado: ${mongoose.connection.name}`);
}

module.exports = { conectarBaseDeDatos };
