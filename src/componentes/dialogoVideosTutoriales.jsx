import { useEffect, useId, useRef, useState } from 'react'
import { VIDEOS_TUTORIALES } from '../datos/videosTutoriales.js'

export function DialogoVideosTutoriales({ alCerrar }) {
  const idTitulo = useId()
  const idVideo = useId()
  const dialogoRef = useRef(null)
  const reproductorRef = useRef(null)
  const ultimaOpcionRef = useRef(null)
  const [video, setVideo] = useState(null)
  const [errorDeCarga, setErrorDeCarga] = useState(false)

  useEffect(() => {
    const dialogo = dialogoRef.current
    if (!dialogo.open) dialogo.showModal()
  }, [])

  useEffect(() => {
    if (video) {
      dialogoRef.current.scrollTop = 0
      reproductorRef.current?.focus({ preventScroll: true })
    } else {
      ultimaOpcionRef.current?.focus()
    }
  }, [video])

  function seleccionarVideo(evento, tutorial) {
    ultimaOpcionRef.current = evento.currentTarget
    setErrorDeCarga(false)
    setVideo(tutorial)
  }

  function volverALista() {
    setVideo(null)
  }

  return (
    <dialog ref={dialogoRef} className="aplicacion-metseri videos-tutoriales" aria-labelledby={idTitulo}
      data-con-video={video !== null} onClose={alCerrar}>
      <header className="aplicacion-metseri__cabecera videos-tutoriales__cabecera">
        <h2 id={idTitulo}>Videos tutoriales</h2>
        {video && (
          <button className="videos-tutoriales__volver videos-tutoriales__volver-cabecera" type="button"
            aria-label="Volver a la lista de tutoriales" onClick={volverALista}>
            <span aria-hidden="true">←</span> Tutoriales
          </button>
        )}
        <form method="dialog">
          <button className="aplicacion-metseri__cerrar" type="submit" aria-label="Cerrar">
            <span aria-hidden="true">×</span>
          </button>
        </form>
      </header>
      <div className="videos-tutoriales__contenido">
        <div hidden={video !== null}>
          <ol className="videos-tutoriales__lista" role="list">
            {VIDEOS_TUTORIALES.map((tutorial) => (
              <li key={tutorial.archivo}>
                <button className="videos-tutoriales__opcion" type="button"
                  aria-label={`${tutorial.titulo}, duración ${tutorial.duracion}`} onClick={(evento) => seleccionarVideo(evento, tutorial)}>
                  <span className="videos-tutoriales__miniatura" aria-hidden="true">
                    <img src={tutorial.miniatura} alt="" width="480" height="270" decoding="async" />
                    <span className="videos-tutoriales__reproducir" />
                    <span className="videos-tutoriales__duracion">{tutorial.duracion}</span>
                  </span>
                  <span className="videos-tutoriales__titulo">{tutorial.titulo}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        {video && (
          <section className="videos-tutoriales__reproductor" ref={reproductorRef} tabIndex={-1} aria-labelledby={idVideo}>
            <div className="videos-tutoriales__barra-reproductor">
              <button className="videos-tutoriales__volver" type="button" onClick={volverALista}>
                <span aria-hidden="true">←</span> Todos los videos
              </button>
              <h3 id={idVideo}>{video.titulo}</h3>
            </div>
            <video src={video.archivo} poster={video.miniatura} aria-labelledby={idVideo} controls playsInline preload="metadata"
              onError={() => setErrorDeCarga(true)} />
            {errorDeCarga && <p role="alert">No se pudo cargar el video.</p>}
          </section>
        )}
      </div>
    </dialog>
  )
}
