import { obtenerPerfil, actualizarPerfil } from '../api/auth.api.js'

export function renderPerfilPage() {
  return `
    <main class="container flex-grow-1 d-flex align-items-center justify-content-center">
      <div class="card shadow-sm p-4" style="max-width: 400px; width: 100%;">
        <h1 class="h4 mb-3 text-center">Mi perfil</h1>
        <div id="mensaje-error" class="alert alert-danger d-none"></div>
        <div id="mensaje-exito" class="alert alert-success d-none"></div>
        <form id="form-perfil">
          <div class="mb-3">
            <label class="form-label">Nombre</label>
            <input type="text" class="form-control" id="nombre">
          </div>
          <div class="mb-3">
            <label class="form-label">Correo electrónico</label>
            <input type="email" class="form-control" id="email" disabled>
          </div>
          <button type="submit" class="btn btn-primary w-100">Guardar cambios</button>
        </form>
      </div>
    </main>
  `
}

export async function activarEventosPerfil() {
  const form = document.querySelector('#form-perfil')
  const mensajeError = document.querySelector('#mensaje-error')
  const mensajeExito = document.querySelector('#mensaje-exito')
  const inputNombre = document.querySelector('#nombre')
  const inputEmail = document.querySelector('#email')

  try {
    const perfil = await obtenerPerfil()
    inputNombre.value = perfil.nombre
    inputEmail.value = perfil.email
  } catch (error) {
    mensajeError.textContent = error.message
    mensajeError.classList.remove('d-none')
  }

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault()
    mensajeError.classList.add('d-none')
    mensajeExito.classList.add('d-none')

    try {
      await actualizarPerfil({ nombre: inputNombre.value })
      mensajeExito.textContent = 'Perfil actualizado correctamente'
      mensajeExito.classList.remove('d-none')
    } catch (error) {
      mensajeError.textContent = error.message
      mensajeError.classList.remove('d-none')
    }
  })
}
