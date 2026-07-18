const pantallaLogin = document.getElementById('pantalla-login');
const pantallaVerificacion = document.getElementById('pantalla-verificacion');
const pantallaExito = document.getElementById('pantalla-exito');

const formLogin = document.getElementById('form-login');
const formVerificacion = document.getElementById('form-verificacion');

const campoUsuario = document.getElementById('usuario');
// const campoContrasena = document.getElementById('contrasena');
const campoCodigo = document.getElementById('codigo');

const errorUsuario = document.getElementById('error-usuario');
const errorContrasena = document.getElementById('error-contrasena');
const errorCodigo = document.getElementById('error-codigo');

const botonVolver = document.getElementById('boton-volver');
const botonReiniciar = document.getElementById('boton-reiniciar');

function mostrarPantalla(pantalla) {
  [pantallaLogin, pantallaVerificacion, pantallaExito].forEach((seccion) => {
    seccion.classList.toggle('oculto', seccion !== pantalla);
  });
}

function limpiarError(campo, elementoError) {
  campo.classList.remove('campo-invalido');
  elementoError.textContent = '';
}

function marcarError(campo, elementoError, mensaje) {
  campo.classList.add('campo-invalido');
  elementoError.textContent = mensaje;
}

formLogin.addEventListener('submit', (evento) => {
  evento.preventDefault();

  limpiarError(campoUsuario, errorUsuario);
  limpiarError(campoContrasena, errorContrasena);

  let esValido = true;

  if (campoUsuario.value.trim() === '') {
    marcarError(campoUsuario, errorUsuario, 'Ingresá tu usuario');
    esValido = false;
  }

  const contrasena = campoContrasena.value;

  if (contrasena.trim() === '') {
    marcarError(campoContrasena, errorContrasena, 'Ingresá tu contraseña');
    esValido = false;
  } else if (contrasena.length < 8) {
    marcarError(campoContrasena, errorContrasena, 'La contraseña debe tener al menos 8 caracteres');
    esValido = false;
  } else if (!/[A-Z]/.test(contrasena)) {
    marcarError(campoContrasena, errorContrasena, 'La contraseña debe tener al menos una mayúscula');
    esValido = false;
  } else if (!/[0-9]/.test(contrasena)) {
    marcarError(campoContrasena, errorContrasena, 'La contraseña debe tener al menos un número');
    esValido = false;
  } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(contrasena)) {
    marcarError(campoContrasena, errorContrasena, 'La contraseña debe tener al menos un carácter especial');
    esValido = false;
  }

  if (!esValido) return;

  formVerificacion.reset();
  limpiarError(campoCodigo, errorCodigo);
  mostrarPantalla(pantallaVerificacion);
});

formVerificacion.addEventListener('submit', (evento) => {
  evento.preventDefault();

  limpiarError(campoCodigo, errorCodigo);

  const codigo = campoCodigo.value.trim();

  if (codigo === '') {
    marcarError(campoCodigo, errorCodigo, 'Ingresá el código recibido');
    return;
  }

  if (!/^\d{6}$/.test(codigo)) {
    marcarError(campoCodigo, errorCodigo, 'El código debe tener 6 dígitos');
    return;
  }

  mostrarPantalla(pantallaExito);
});

botonVolver.addEventListener('click', () => {
  mostrarPantalla(pantallaLogin);
});

botonReiniciar.addEventListener('click', () => {
  formLogin.reset();
  limpiarError(campoUsuario, errorUsuario);
  limpiarError(campoContrasena, errorContrasena);
  mostrarPantalla(pantallaLogin);
});
