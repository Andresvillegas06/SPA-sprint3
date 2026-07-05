import { http } from './http.js'

export function listarUsuarios() {
  return http('/admin/usuarios', {
    method: 'GET',
  })
}
