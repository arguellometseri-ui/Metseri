import { Router } from 'express'
import { crearRutasLibros } from './libros.js'

const TUTORIALES_ADMINISTRATIVOS = new Map([
  ['5', { video: 'VideosTutoriales/5.Login.mp4', miniatura: 'src/assets/tutoriales/inicioSesion.webp' }],
  ['6', { video: 'VideosTutoriales/6.EditarLibro.mp4', miniatura: 'src/assets/tutoriales/editarLibro.webp' }],
  ['7', { video: 'VideosTutoriales/7.AgregarEliminarLibro.mp4', miniatura: 'src/assets/tutoriales/agregarEliminarLibro.webp' }],
  ['8', { video: 'VideosTutoriales/8.BusquedaDeUnLibro.mp4', miniatura: 'src/assets/tutoriales/busquedaLibro.webp' }],
  ['9', { video: 'VideosTutoriales/9.CerrarSesion.mp4', miniatura: 'src/assets/tutoriales/cerrarSesion.webp' }],
])

export function crearRutasAdministracion(autenticacion, gestionLibros) {
  const rutas = Router()
  rutas.use((_peticion, respuesta, siguiente) => {
    respuesta.set('Cache-Control', 'private, no-store')
    siguiente()
  })
  rutas.post('/sesion', (peticion, respuesta) => autenticacion.iniciar(peticion, respuesta))
  rutas.get('/sesion', (peticion, respuesta) => autenticacion.consultar(peticion, respuesta))
  rutas.delete('/sesion', (peticion, respuesta) => autenticacion.cerrar(peticion, respuesta))
  rutas.use('/libros', crearRutasLibros(gestionLibros, autenticacion.exigirAdministrador))
  rutas.get('/tutoriales/:id/:recurso', autenticacion.exigirAdministrador, (peticion, respuesta, siguiente) => {
    const { id, recurso } = peticion.params
    const tutorial = TUTORIALES_ADMINISTRATIVOS.get(id)
    if (!tutorial || !Object.hasOwn(tutorial, recurso)) return respuesta.sendStatus(404)

    respuesta.sendFile(tutorial[recurso], { root: process.cwd(), cacheControl: false }, (error) => {
      if (!error || respuesta.destroyed || error.code === 'ECONNABORTED') return
      if (respuesta.headersSent) return siguiente(error)
      if (error.headers) respuesta.set(error.headers)
      respuesta.status(error.status ?? 500).end()
    })
  })
  rutas.get('/', autenticacion.exigirAdministrador, (_peticion, respuesta) => {
    respuesta.json({ modulo: 'administracion', acceso: 'autorizado' })
  })
  return rutas
}
