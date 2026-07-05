import { estaAutenticado } from './session.js'
import { esAdministrador } from './permisos.js'

export function guardVistaPrivada() {
  if (!estaAutenticado()) {
    window.location.hash = '#/login'
    return false
  }

  return true
}

export function guardVistaAdmin() {
  if (!estaAutenticado()) {
    window.location.hash = '#/login'
    return false
  }

  if (!esAdministrador()) {
    window.location.hash = '#/'
    return false
  }

  return true
}
