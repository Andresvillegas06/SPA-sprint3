import { estaAutenticado, obtenerUsuario, cerrarSesion } from '../../auth/session.js'
import { esAdministrador } from '../../auth/permisos.js'

export function renderNavbar() {
  const autenticado = estaAutenticado()
  const usuario = obtenerUsuario()
  const administrador = esAdministrador()

  const opciones = autenticado
    ? `
      <span class="text-light me-3">Hola, ${usuario?.nombre ?? 'usuario'}</span>
      ${administrador ? '<a href="#/usuarios" class="btn btn-outline-warning btn-sm me-2">Usuarios</a>' : ''}
      <a href="#/perfil" class="btn btn-outline-light btn-sm me-2">Perfil</a>
      <button id="btn-cerrar-sesion" class="btn btn-danger btn-sm">Cerrar sesión</button>
    `
    : `
      <a href="#/login" class="btn btn-outline-light btn-sm me-2">Iniciar sesión</a>
      <a href="#/registro" class="btn btn-light btn-sm">Registrarse</a>
    `

  return `
    <nav class="navbar navbar-dark bg-dark">
      <div class="container">
        <a class="navbar-brand" href="#/">
          <i class="bi bi-rocket-takeoff"></i>
          Mi Aplicación SPA
        </a>
        <div class="d-flex align-items-center">
          ${opciones}
        </div>
      </div>
    </nav>
  `
}

export function activarEventosNavbar() {
  const btnCerrarSesion = document.querySelector('#btn-cerrar-sesion')

  if (btnCerrarSesion) {
    btnCerrarSesion.addEventListener('click', () => {
      cerrarSesion()
      window.location.hash = '#/login'
    })
  }
}
