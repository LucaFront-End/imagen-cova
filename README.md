# Imagen Cova

Propuesta interactiva del home, siete asesorías y cuatro programas en React, TypeScript y Vite. La página funciona con datos locales y fuentes empaquetadas. La integración de Wix Headless queda para la segunda etapa.

## Presentación

Si partís del código, generá la demo con `npm ci` y `npm run demo`. Abrí `demo/index.html` en un navegador. La portada admite flechas, miniaturas, teclado y gesto horizontal. En «Una camisa, tres looks», seguí bajando para recorrer las combinaciones de fin de semana, oficina y noche. La sección queda fija debajo del menú y cada foto pasa al frente con su paleta y sus consejos. Al subir, se invierte el recorrido. También podés elegir una foto o usar las flechas y los gestos horizontales. Con movimiento reducido o poco espacio vertical, cada foto se muestra junto a su ficha en una lista. En Asesorías personales podés abrir cada servicio desde su nombre o su foto. «Ayúdame a elegir» recomienda una sesión según tus respuestas a dos preguntas. Cada ficha muestra la duración y el precio y permite iniciar la consulta con esa asesoría seleccionada. Colorimetría se fija debajo del menú mientras el abanico se despliega y pasa de primavera a invierno. Al subir, el recorrido se invierte. Las pestañas permiten ir directo a una estación y tocar el abanico avanza a la siguiente. Con movimiento reducido o si la pantalla no permite ver todos los controles, se muestran las paletas en modo manual.

En el Probador podés cambiar cada pieza por separado o usar «Sorpréndeme». Cada una de las 27 combinaciones tiene un consejo de estilismo. «Guardar look» genera un PNG de 1080 × 1350 en el navegador. En Reseñas podés pasar las cinco cartas con el sello, las flechas o el teclado. «Leer reseña original» abre la imagen publicada por Cova.

En Cursos y talleres, las cuatro portadas se pueden explorar con las flechas, con las teclas izquierda y derecha o deslizando en horizontal. Al elegir la portada central o «Abrir curso», el libro se abre con la descripción, la modalidad, la duración y un enlace al programa. Las flechas pasan la página sin cerrar el libro. Usá «Cerrar» o Escape para volver a las portadas. En teléfonos se prioriza la lectura en una página y en pantallas bajas horizontales los controles pasan al margen izquierdo.

«Ver programa completo» abre la página individual. Las rutas funcionan también desde el HTML sin conexión. Al volver a «Todos los cursos» queda abierto el volumen seleccionado.

| Programa | Ruta dentro del sitio |
| --- | --- |
| Cromometría y colorimetría | `#cursos/cromometria-y-colorimetria` |
| Imagen profesional | `#cursos/imagen-profesional` |
| Protocolo en la mesa | `#cursos/protocolo-en-la-mesa` |
| Taller de maquillaje | `#cursos/taller-de-maquillaje` |

La demo funciona sin servidor. Los enlaces a WhatsApp, mapas, redes, catálogo, fichas originales, reseñas originales y artículos llevan a destinos externos reales y requieren conexión. La selección de una asesoría prepara una consulta por WhatsApp. No se envía ningún mensaje desde el sitio ni se confirma una reserva.

## Asesorías individuales

Desde el índice o la recomendación de «Ayúdame a elegir» entrás a una página por servicio. Podés probar cada propuesta con el teclado o tocando la imagen y sus controles. «Cómo funciona» baja a los pasos de la sesión. «Agendar cita» abre la consulta con el servicio elegido. Los ejemplos visuales son ilustrativos y se procesan localmente.

| Asesoría | Interacción | Ruta |
| --- | --- | --- |
| Estilo personal | Cambiá el collage, el bolso y la paleta | `#servicios/estilo-personal` |
| Colorimetría | Probá cinco tonos de seda sobre el mismo retrato | `#servicios/colorimetria` |
| Creación de outfits | Explorá tres maneras de combinar una camisa | `#servicios/creacion-de-outfits` |
| Morfología corporal | Marcá el escote, la cintura o la falda en el maniquí | `#servicios/morfologia-corporal` |
| Visagismo | Compará tres armazones o quitá los lentes | `#servicios/visagismo` |
| Fondo de armario | Elegí una prenda del perchero para ver cómo combinarla | `#servicios/fondo-de-armario` |
| Personal shopping | Ajustá precio y cantidad de usos para ver el costo por uso en la etiqueta | `#servicios/personal-shopping` |

## Desarrollo

Usá Node.js 22.12+ o 24 y npm. Desde la carpeta del proyecto ejecutá `npm ci` y después `npm run dev`. El desarrollo se probó con Node.js 24.

| Comando | Resultado |
| --- | --- |
| `npm run dev` | Servidor local con recarga en vivo |
| `npm run build` | Comprobación de tipos y sitio compilado en `dist/` |
| `npm run preview` | Vista local de la compilación de producción |
| `npm run demo` | HTML autónomo en `demo/index.html` con recursos y licencias incorporados |

## Contenido y recursos

- `src/content.ts` contiene el catálogo de servicios, precios en pesos mexicanos, duración, cursos, paletas y canales de contacto. Son datos estáticos para aprobación. Los textos se adaptaron del [sitio de Cova](https://www.imagencova.com/) y de su [listado de servicios](https://www.imagencova.com/servicios-de-asesoria-de-imagen).
- El teléfono de llamadas y el número al que redirige [WhatsApp](https://wa.link/p6fx6g) difieren en el sitio original. Se conservaron separados en `contact.phone` y `contact.whatsappPhone`. Conviene confirmar ambos y los precios con Cova antes de publicar.
- `src/Cover.tsx` gestiona la portada. `src/Services.tsx` y `src/services.css` contienen el índice y la guía, que asocia objetivos a servicios sin almacenar respuestas.
- `src/ServicePage.tsx` y `src/service-page.css` componen las páginas individuales. `src/sessions.ts` reúne las descripciones, los pasos, los resultados y las fuentes. `src/serviceLinks.ts` define las rutas y conserva los enlaces cortos anteriores, como `#armario`. `src/Experiments.tsx` y `src/experiments.css` implementan las siete interacciones. Si cambiás el retrato de colorimetría o el de visagismo, ajustá el contorno de la seda o la posición de los lentes al nuevo encuadre.
- `src/Lookbook.tsx` contiene las tres combinaciones y su acceso a la asesoría de creación de outfits. `src/useLookbookScroll.ts` sincroniza las fotos y las fichas con el scroll nativo. La distancia del recorrido se ajusta en `src/lookbook.css`, en la regla `.lookbook[data-pinned]::after`. `src/Silk.tsx` genera la seda de la galería y el pie con WebGL. El dibujo queda estático si el usuario prefiere movimiento reducido y usa un degradado CSS si WebGL no está disponible.
- `src/Courses.tsx` y `src/courses.css` dibujan la colección, las tapas y el giro de las hojas con React y transformaciones 3D de CSS. Los títulos del catálogo usan un salto de línea para componer la segunda línea de cada portada en cursiva. Las páginas propias están en `src/CoursePage.tsx`, `src/program.css` y `src/programs.ts`. La referencia de $600 MXN para Protocolo requiere confirmar cuánto corresponde al anticipo. Revisá también la promoción del taller antes de publicar. El botón de WhatsApp prepara el texto específico para cada programa.
- `src/Reviews.tsx` contiene extractos y enlaces a los cinco testimonios que muestra la portada de Cova. `src/Studio.tsx` combina las nueve piezas, muestra consejos editoriales de ejemplo y exporta las imágenes de cada look. Ninguna de estas funciones almacena datos personales.
- `src/Sections.tsx` contiene el abanico y el pie de página. `src/useSeasonScroll.ts` sincroniza el abanico con la posición de la página. La distancia del recorrido se define en `src/sections.css` mediante `.color-story[data-pinned]::after`. `src/App.tsx` coordina el menú y el diálogo de contacto. Las animaciones respetan la preferencia de movimiento reducido.
- El logotipo tipográfico y las imágenes son propuestas de diseño. Los retratos son imágenes editoriales generadas y no representan a la consultora ni a clientes reales. Los recursos están en `src/images`. Ver [dirección de arte](DIRECCION-DE-ARTE.md).
- Al conectar Wix, se pueden reemplazar las colecciones estáticas por datos del CMS y el diálogo de WhatsApp por la consulta de disponibilidad y confirmación de citas.

Las familias tipográficas son Instrument Serif, DM Sans y Bodoni Moda. Los avisos de licencia se incluyen en las compilaciones.
