const formulario = document.querySelector('#auth-form');
const nombreField = document.querySelector('#name-field');
const nombreInput = document.querySelector('#name');
const correoInput = document.querySelector('#email');
const contrasenaInput = document.querySelector('#password');
const botonEnviar = document.querySelector('#submit-button');
const notaFormulario = document.querySelector('#form-note');
const aviso = document.querySelector('#feedback');
const botonesModo = document.querySelectorAll('.mode-button');

let modoActual = 'login';

// Cambia entre inicio de sesión y registro, ajustando campos y mensajes.
function cambiarModo(modo) {
  modoActual = modo;
  const esRegistro = modo === 'register';
  nombreField.hidden = !esRegistro;
  nombreInput.required = esRegistro;
  contrasenaInput.autocomplete = esRegistro ? 'new-password' : 'current-password';
  botonEnviar.textContent = esRegistro ? 'Crear cuenta' : 'Iniciar sesión';
  notaFormulario.textContent = esRegistro
    ? 'La contraseña debe tener al menos 8 caracteres.'
    : 'Usa tu correo y contraseña registrados.';
  ocultarAviso();

  botonesModo.forEach((boton) => {
    const activo = boton.dataset.mode === modo;
    boton.classList.toggle('is-active', activo);
    boton.setAttribute('aria-selected', String(activo));
  });
}

function mostrarAviso(mensaje, esError = false) {
  aviso.textContent = mensaje;
  aviso.classList.toggle('is-error', esError);
  aviso.hidden = false;
}

function ocultarAviso() {
  aviso.hidden = true;
  aviso.textContent = '';
  aviso.classList.remove('is-error');
}

botonesModo.forEach((boton) => {
  boton.addEventListener('click', () => cambiarModo(boton.dataset.mode));
});

// Envía el formulario a la API y muestra el resultado sin recargar la página.
formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  ocultarAviso();

  if (!formulario.reportValidity()) return;

  const datos = {
    correo: correoInput.value.trim(),
    contrasena: contrasenaInput.value
  };
  if (modoActual === 'register') datos.nombre = nombreInput.value.trim();

  botonEnviar.disabled = true;
  botonEnviar.textContent = 'Procesando…';

  try {
    const ruta = modoActual === 'register' ? '/api/auth/registro' : '/api/auth/login';
    const respuesta = await fetch(ruta, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      const detalle = resultado.errores?.map((error) => error.mensaje).join(' ');
      throw new Error(detalle || resultado.mensaje || 'No fue posible completar la solicitud.');
    }

    mostrarAviso(resultado.mensaje);
    if (modoActual === 'register') {
      formulario.reset();
    } else {
      // No se muestra ni persiste el token en este ejemplo formativo.
      contrasenaInput.value = '';
    }
  } catch (error) {
    mostrarAviso(error.message || 'No se pudo conectar con la API.', true);
  } finally {
    botonEnviar.disabled = false;
    botonEnviar.textContent = modoActual === 'register' ? 'Crear cuenta' : 'Iniciar sesión';
  }
});
