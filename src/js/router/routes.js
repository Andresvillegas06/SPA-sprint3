import { renderInicioPage } from '../pages/inicio.js'
import { renderRegistroPage, activarEventosRegistro } from '../pages/registro.js'
import { renderLoginPage, activarEventosLogin } from '../pages/login.js'
import { renderPerfilPage, activarEventosPerfil } from '../pages/perfil.js'
import { renderUsuariosPage, activarEventosUsuarios } from '../pages/usuarios.js'
import { guardVistaPrivada, guardVistaAdmin } from '../auth/guards.js'

export const rutas = {
  '#/': {
    render: renderInicioPage,
  },
  '#/registro': {
    render: renderRegistroPage,
    activarEventos: activarEventosRegistro,
  },
  '#/login': {
    render: renderLoginPage,
    activarEventos: activarEventosLogin,
  },
  '#/perfil': {
    render: renderPerfilPage,
    activarEventos: activarEventosPerfil,
    guard: guardVistaPrivada,
  },
  '#/usuarios': {
    render: renderUsuariosPage,
    activarEventos: activarEventosUsuarios,
    guard: guardVistaAdmin,
  },
}
