import { listarUsuarios } from '../api/admin.api.js'

export function renderUsuariosPage() {
  return `
    <main class="container flex-grow-1 py-4">
      <h1 class="h4 mb-3">Usuarios registrados</h1>
      <div id="mensaje-error" class="alert alert-danger d-none"></div>
      <table class="table table-bordered bg-white">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Rol</th>
          </tr>
        </thead>
        <tbody id="tabla-usuarios"></tbody>
      </table>
    </main>
  `
}

export async function activarEventosUsuarios() {
  const mensajeError = document.querySelector('#mensaje-error')
  const tabla = document.querySelector('#tabla-usuarios')

  try {
    const usuarios = await listarUsuarios()

    tabla.innerHTML = usuarios
      .map(
        (usuario) => `
          <tr>
            <td>${usuario.id}</td>
            <td>${usuario.nombre}</td>
            <td>${usuario.email}</td>
            <td>${usuario.rol}</td>
          </tr>
        `
      )
      .join('')
  } catch (error) {
    mensajeError.textContent = error.message
    mensajeError.classList.remove('d-none')
  }
}
