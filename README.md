# Metseri

## Descripción de Metseri

Metseri es una aplicación web educativa para explorar los ocho planetas del sistema solar y cuatro de sus satélites naturales en una escena 3D de 360°. Se puede usar desde una computadora o un teléfono, con un modo de realidad virtual para visores móviles. Cada ficha reúne datos astronómicos, curiosidades y recomendaciones de libros.

## Cómo manejar Metseri

### Vista 360°

- Arrastra con el mouse o con un dedo para mirar alrededor. Con el teclado, usa `Tab` para enfocar la escena y muévete con las flechas.
- Haz clic o toca un planeta o una luna para abrir su ficha. Para cerrarla, pulsa **×**, vuelve a pulsar el mismo cuerpo o pulsa sobre el fondo.
- Usa **Regresar a inicio** para volver a la dirección inicial de la mirada. Pulsa **?** para ver los tutoriales.

### Modo VR móvil

1. Pulsa **Entrar VR** y gira el teléfono a horizontal. Antes de colocarlo en el visor, pulsa **Ajustar visor** e indica la diagonal de la pantalla en pulgadas.
2. Gira el teléfono para mirar alrededor y concede el permiso de orientación si el navegador lo solicita. También puedes arrastrar sobre la escena o usar las flechas.
3. Si ves la instrucción inicial, ciérrala con un toque. Apunta con la cruz a un planeta o una luna y toca la pantalla o pulsa el botón táctil del visor para abrir su ficha.
4. Mira el lado izquierdo o derecho de la ficha y toca para retroceder o avanzar. Avanzar desde la última página cierra la ficha. También puedes cerrarla mirando fuera de la tarjeta y tocando.
5. Da dos toques rápidos sobre la escena o pulsa dos veces el botón del visor para recentrar la mirada. Para volver a la vista 360°, pulsa **Salir de VR** o la tecla `Esc`.

## Tecnologías

- **Interfaz** — JavaScript, HTML, CSS, React y Vite.
- **Exploración 3D y VR móvil** — Three.js, WebGL y la API de orientación del dispositivo.
- **Servidor y datos** — Node.js, Express y Supabase.
- **PWA y despliegue** — `vite-plugin-pwa`, Workbox y Vercel.

## Instalación

Usa Git, Node.js 24 y npm.

1. Clona el repositorio e instala las dependencias.

   ```bash
   git clone https://github.com/jeespinosabe/Metseri.git
   cd Metseri
   npm ci
   ```

2. Para cargar las fichas y sus recomendaciones, copia `.env.example` como `.env` en la raíz del proyecto. Completa `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY` con los valores del proyecto de Supabase que contiene los datos publicados de Metseri. Para configurar el acceso a `/admin`, consulta la [guía de gestión bibliográfica](bd/gestionBibliografica.md).
3. Ejecuta `npm run dev` para iniciar la interfaz y la API. Abre la dirección que muestra Vite, normalmente `http://localhost:5173`.

## Instalarlo como PWA (Opcional)

1. Abre el sitio web de Metseri en un navegador.
2. En la vista 360°, abre la franja superior, entra en **Menú** y elige **Instalar Metseri**. Confirma la instalación en el navegador o sigue los pasos que aparecen en pantalla.
3. Para usar la escena, las fichas y sus recomendaciones sin conexión, abre Metseri desde su icono mientras tengas internet. En el mismo menú, elige **Descargar para usar sin conexión** y espera a que aparezca **Disponible sin conexión**.
