import navegacionInicial from '../../VideosTutoriales/1.NavegacionInicial.mp4?no-inline'
import navegacionMovil from '../../VideosTutoriales/2.NavegacionMovil.mp4?no-inline'
import navegacionVr from '../../VideosTutoriales/3.NavegacionVR.mp4?no-inline'
import franjaInstitucional from '../../VideosTutoriales/4.FranjaInstitucional.mp4?no-inline'
import miniaturaNavegacionInicial from '../assets/tutoriales/navegacionInicial.webp'
import miniaturaNavegacionMovil from '../assets/tutoriales/navegacionMovil.webp'
import miniaturaNavegacionVr from '../assets/tutoriales/navegacionVr.webp'
import miniaturaFranjaInstitucional from '../assets/tutoriales/franjaInstitucional.webp'

export const VIDEOS_NAVEGACION = [
  { titulo: '1. Navegación inicial', archivo: navegacionInicial, miniatura: miniaturaNavegacionInicial, duracion: '0:52' },
  { titulo: '2. Navegación móvil', archivo: navegacionMovil, miniatura: miniaturaNavegacionMovil, duracion: '0:33' },
  { titulo: '3. Navegación VR', archivo: navegacionVr, miniatura: miniaturaNavegacionVr, duracion: '1:56' },
  { titulo: '4. Franja institucional', archivo: franjaInstitucional, miniatura: miniaturaFranjaInstitucional, duracion: '0:37' },
]

export const VIDEOS_ADMINISTRACION = [
  { numero: 5, titulo: 'Inicio de sesión', duracion: '0:25' },
  { numero: 6, titulo: 'Editar libro', duracion: '1:24' },
  { numero: 7, titulo: 'Agregar o eliminar un libro', duracion: '0:31' },
  { numero: 8, titulo: 'Búsqueda de un libro', duracion: '1:06' },
  { numero: 9, titulo: 'Cerrar sesión', duracion: '0:28' },
].map(({ numero, titulo, duracion }) => ({
  titulo: `${numero}. ${titulo}`,
  archivo: `/api/admin/tutoriales/${numero}/video`,
  miniatura: `/api/admin/tutoriales/${numero}/miniatura`,
  duracion,
}))
