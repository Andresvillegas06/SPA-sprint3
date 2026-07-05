import { obtenerRol } from './rol.js'

export const ROLES = {
  ADMINISTRADOR: 'administrador',
  USUARIO: 'usuario',
}

export function esAdministrador() {
  return obtenerRol() === ROLES.ADMINISTRADOR
}
