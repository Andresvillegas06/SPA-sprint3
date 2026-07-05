import { obtenerUsuario } from './session.js'

export function obtenerRol() {
  return obtenerUsuario()?.rol ?? null
}
