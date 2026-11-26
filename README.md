# API de registro e inicio de sesion - SENA

Proyecto para la evidencia **GA7-220501096-AA5-EV01: Diseño y desarrollo de servicios web**. La API usa JavaScript, Node.js, Express y MongoDB local.

## Requisitos

- Node.js y npm.
- MongoDB Community Server instalado y ejecutándose como servicio de Windows.
- Git.
- Opcional: MongoDB Compass para visualizar la base de datos.

## 1. Configurar MongoDB

La aplicación se conecta a `mongodb://127.0.0.1:27017/sena_auth`. En Windows, comprueba en **Servicios** que `MongoDB Server` esté iniciado. No se necesita crear la base manualmente: MongoDB crea `sena_auth` y la colección `usuarios` cuando se registra el primer usuario.

## 2. Configurar variables

El proyecto incluye `.env.example`. Cópialo con el nombre `.env` y configura `JWT_SECRET` con una cadena secreta larga. La URI de MongoDB local ya está configurada. No publiques `.env`.

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/sena_auth
JWT_SECRET=CAMBIA_POR_UN_SECRETO_LARGO_Y_ALEATORIO
JWT_EXPIRES_IN=1h
```

## 3. Instalar y ejecutar

Desde la carpeta del proyecto:

```bash
npm install
npm run dev
```

El servidor **espera a que MongoDB conecte** antes de escuchar en el puerto 3000. Al iniciar correctamente muestra `MongoDB conectado: sena_auth` y luego la URL de la API.

## 4. Servicios de la API

### Estado de la API

`GET /api/health` confirma que el servidor inició después de conectar con MongoDB.

### Registrar usuario

`POST /api/auth/registro`

```json
{
  "nombre": "Ana Pérez",
  "correo": "ana@example.com",
  "contrasena": "ClaveSegura123"
}
```

Responde `201` con “Registro satisfactorio”. Un correo repetido responde `409`; datos inválidos responden `400`.

### Iniciar sesión

`POST /api/auth/login`

```json
{
  "correo": "ana@example.com",
  "contrasena": "ClaveSegura123"
}
```

Credenciales correctas responden `200` con “Autenticación satisfactoria” y un token JWT. Credenciales incorrectas responden `401` con “Error en la autenticación”.

Las contraseñas se almacenan con bcrypt. El modelo oculta el hash en las consultas normales, normaliza el correo y exige que sea único.

## 5. Inspeccionar datos en Compass

Con la API activa, abre MongoDB Compass y conecta a `mongodb://127.0.0.1:27017`. Registra un usuario. La base `sena_auth` y la colección `usuarios` aparecerán después del primer registro.

## 6. Evidencias y entrega

Usa Postman o Thunder Client para capturar registro correcto, inicio correcto, contraseña incorrecta, correo duplicado y validación de campos. Captura también la conexión activa y el documento del usuario en Compass. No muestres contraseñas, el contenido de `.env` ni tokens completos.

Incluye el proyecto, README, enlace real del repositorio Git y capturas reales en la carpeta de evidencias. Excluye `.env` y `node_modules`. Comprime con el formato solicitado, por ejemplo `NOMBRE_APELLIDO_AA5_EV01.zip`.

## Versionamiento

```bash
git init
git add .
git commit -m "Implementa API de autenticacion con MongoDB"
git branch -M main
git remote add origin https://github.com/USUARIO/REPOSITORIO.git
git push -u origin main
```

Reemplaza `USUARIO/REPOSITORIO` y actualiza `ENLACE_REPOSITORIO.txt` con el enlace real antes de entregar.
