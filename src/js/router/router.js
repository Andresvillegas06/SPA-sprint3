import { renderNavbar, activarEventosNavbar } from '../components/layout/navbar.js'
import { rutas } from './routes.js'

const app = document.querySelector('#app')

export function renderPagina() {
  const hashActual = window.location.hash || '#/'
  const ruta = rutas[hashActual] ? hashActual : '#/'
  const { render, activarEventos, guard } = rutas[ruta]

  if (guard && !guard()) return

  app.innerHTML = renderNavbar() + render()

  activarEventosNavbar()
  activarEventos?.()
}
