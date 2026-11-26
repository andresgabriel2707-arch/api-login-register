require('dotenv').config();
const express = require('express');
const path = require('path');
const { conectarBaseDeDatos } = require('./config/database');
const authRoutes = require('./routes/authRoutes');

const app = express();
app.use(express.json());
// Sirve la interfaz web desde la carpeta public en la ruta principal.
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/health', (req, res) => {
  res.status(200).json({ mensaje: 'API activa y conectada a MongoDB.' });
});
app.use('/api/auth', authRoutes);

// Responde de forma clara cuando la ruta solicitada no existe.
app.use((req, res) => res.status(404).json({ mensaje: 'Ruta no encontrada.' }));

// Manejo centralizado: no expone detalles internos al cliente.
app.use((error, req, res, next) => {
  console.error('Error en la API:', error.message);
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ mensaje: 'El cuerpo de la solicitud debe ser JSON válido.' });
  }
  return res.status(500).json({ mensaje: 'Error interno del servidor.' });
});

const puerto = Number(process.env.PORT || 3000);

// El servidor HTTP solo acepta peticiones después de conectar con MongoDB.
async function iniciarServidor() {
  try {
    await conectarBaseDeDatos();
    app.listen(puerto, () => console.log(`API disponible en http://localhost:${puerto}`));
  } catch (error) {
    console.error('No se pudo conectar a MongoDB. Verifica que el servicio esté activo y revisa MONGODB_URI.');
    console.error(error.message);
    process.exit(1);
  }
}

iniciarServidor();
