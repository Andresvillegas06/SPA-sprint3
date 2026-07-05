import { obtenerToken, cerrarSesion } from '../auth/session.js'

const BASE_URL = import.meta.env.VITE_API_URL

export async function http(endpoint, opciones = {}) {
  const token = obtenerToken()

  const headers = {
    'Content-Type': 'application/json',
    ...opciones.headers,
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const respuesta = await fetch(`${BASE_URL}${endpoint}`, {
    ...opciones,
    headers,
  })

  const datos = await respuesta.json().catch(() => null)

  if (respuesta.status === 401) {
    cerrarSesion()
    window.location.hash = '#/login'
    throw new Error(datos?.mensaje || 'Tu sesión expiró, inicia sesión de nuevo')
  }

  if (!respuesta.ok) {
    const mensaje = datos?.mensaje || datos?.message || 'Ocurrió un error en la petición'
    throw new Error(mensaje)
  }

  return datos
}
