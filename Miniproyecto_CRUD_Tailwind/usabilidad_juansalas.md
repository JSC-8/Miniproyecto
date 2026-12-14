- Aplica etiquetas de diseño al proyecto de esta carpeta mediante la última versión de TailWindCSS.
Aplica las siguientes reglas de usabilidad y pautas de diseño:

## Contexto del proyecto

- La aplicación es "Salmistas · Valoración de actuaciones": un CRUD en React + TypeScript que registra y puntúa las actuaciones de los salmistas en las celebraciones. Lee y escribe los datos en json-server mediante `src/api.ts`.
- El usuario es un responsable del coro, con conocimientos informáticos básicos, que usa la app en casa (ordenador) o desde el móvil al terminar la celebración. Sus tareas principales son: registrar una actuación nueva, corregir una nota y consultar el ranking.
- Rechaza cualquier cambio en la lógica (estado, `useEffect`, `useMemo`, validación, llamadas a la API, nombres de props y de componentes); en su lugar, limítate a añadir clases de Tailwind y atributos de accesibilidad, manteniendo idéntico el comportamiento actual.

## 1. Instalación y forma de aplicar los estilos

- R1: Rechaza los estilos en línea (`style={{ }}`), las hojas CSS propias y los ficheros `tailwind.config` o `postcss.config`; en su lugar, instala Tailwind v4 con `@tailwindcss/vite`, crea `src/index.css` solo con `@import "tailwindcss"`, un bloque `@theme` con los colores y las fuentes del proyecto y un `@layer base` que aplique al `body` el fondo, el texto y la fuente de la app (con `color-scheme: light` en el `html`). Añade también `@source not "../actuaciones.json";` para que Tailwind no vigile el fichero de json-server, porque si lo vigila la página se recarga entera cada vez que se crea, edita o borra una actuación y se pierden los avisos; impórtalo en `main.tsx` y aplica únicamente clases de Tailwind en `className`.
- R2: Rechaza repetir largas listas de clases distintas para el mismo tipo de elemento; en su lugar, define las variantes del componente `Boton` en un `Record<Variante, string>` (primary en rojo, exito en verde, secondary con borde y danger en rojo con borde) y reutiliza siempre ese componente para todos los botones de la app.

## 2. Consistencia (la misma estructura en toda la app)

- R3: Fija la paleta con el estilo del cancionero "Resucitó" de la comunidad: fondo blanco `#FFFFFF`, texto negro `#000000`, texto secundario gris `#4B5563`, color clave rojo `#E00000` para títulos y acción principal, dorado `#F1C232` para los detalles (línea bajo la cabecera y efecto cebra de las tablas), azul clarito `#7DD3FC` para el borde de la barra de acciones, las tablas y las tarjetas, y gris claro `#D1D5DB` para los bordes de los campos, definidos como colores propios en el `@theme`. Rechaza introducir colores fuera de esta paleta; en su lugar, usa solo estos más el verde (`emerald-600`), el naranja (`orange-500`) y el rojo (`red-600`) con un significado fijo: verde para notas correctas, mensajes de éxito y el botón de añadir ("Nueva actuación"), naranja para notas regulares, y rojo para notas suspensas, el botón de borrar y los errores.
- R4: Rechaza que cada pantalla use espaciados, radios o tamaños de letra diferentes; en su lugar, aplica una escala estricta: separación entre secciones `gap-6`, entre controles de un grupo `gap-3`, relleno interno de tarjetas y modal `p-6`, esquinas `rounded-xl` en contenedores y `rounded-lg` en botones y campos, y como tipografía solo `text-sm`, `text-base`, `text-xl` y `text-2xl`.
- R5: Rechaza mezclar muchos tipos de letra; en su lugar, usa dos familias, como en el cancionero: una sans-serif tipo Arial (`font-sans`, definida en el `@theme`) para todo el texto, y una letra manuscrita (Caveat, instalada con `@fontsource/caveat` para que funcione sin internet, como `font-script`) solo para el subtítulo de la cabecera. Reserva la negrita para títulos, etiquetas, cabeceras de tabla, nombres de salmista y la nota de cada actuación.
- R6: Rechaza que un mismo botón cambie de texto, color o posición entre la tabla, las tarjetas y el formulario; en su lugar, "Editar" siempre en variante secondary, "Borrar" siempre en variante danger, "Guardar" siempre en variante primary y "Cancelar" siempre en variante secondary, con los mismos textos en toda la app.

## 3. Jerarquía visual y composición de la ventana

- R7: Rechaza una página plana donde todo fluye seguido sin estructura; en su lugar, compón la ventana como la portada del cancionero: una cabecera centrada con el título "SALMISTAS" en rojo, mayúsculas y negrita, debajo el subtítulo en letra manuscrita roja y una línea descriptiva en gris, cerrada por una línea dorada gruesa; y debajo un contenedor centrado (`max-w-7xl mx-auto px-4`) con tres secciones en este orden de importancia: barra de acciones, listado de actuaciones y ranking de salmistas, cada una con su título centrado en rojo, mayúsculas y negrita (como "INTRODUCCIÓN" o "ÍNDICE ALFABÉTICO" en el cancionero).
- R8: Rechaza que todos los botones tengan el mismo peso visual; en su lugar, destaca una sola acción principal por zona: "Nueva actuación" en verde con texto blanco en la barra de acciones (añadir es una acción positiva) y "Guardar" en rojo con texto blanco en el formulario. Las acciones secundarias (Recargar, Tabla/Tarjetas, Cancelar) van con borde gris y fondo blanco; el botón de la vista activa (Tabla o Tarjetas) se marca con `aria-pressed` y se resalta con borde y texto rojos.
- R9: Rechaza que la nota de una actuación se lea igual que el resto de datos; en su lugar, muéstrala como una insignia (badge) redondeada con un color según el resultado: verde (`emerald-600`) para notas de 7 o más ("Correcto"), naranja (`orange-500`) para notas de 5 a 6,9 ("Regular") y rojo (`red-600`) para notas menores de 5 ("Suspenso"), manteniendo siempre el número y la palabra visibles además del color, para que no dependa solo del color. Aplica la misma insignia a la nota media del ranking.
- R10: Rechaza separar los grupos con muchas líneas y marcos; en su lugar, separa las secciones con espacio y con sus títulos rojos, y usa como único contenedor visible la tarjeta blanca con borde azul clarito fino, esquinas redondeadas y una sombra suave para la barra de acciones, la tabla, el ranking y cada tarjeta de actuación.

## 4. Formularios y diálogos (modal de crear/editar)

- R11: Rechaza que el modal se confunda con la página; en su lugar, muéstralo centrado sobre un fondo oscurecido y desenfocado (`backdrop:bg-black/60 backdrop:backdrop-blur-sm` en el `<dialog>`), en blanco, con ancho máximo `max-w-2xl`, el título ("NUEVA ACTUACIÓN" o "EDITAR ACTUACIÓN") en rojo, mayúsculas y negrita, y un botón de cierre "✕" en la esquina superior derecha. Conserva el cierre con Escape y al hacer clic fuera.
- R12: Rechaza las etiquetas desalineadas o separadas de su campo; en su lugar, coloca cada etiqueta encima de su campo, alineada a la izquierda y unida a él con `htmlFor`, y organiza los campos en una rejilla de 1 columna en móvil y 2 columnas a partir de `md`, en este orden de importancia: Fecha y Salmista, Canto (ocupando las dos columnas), Momento y Nota, Celebración (radios en línea), Afinó bien (checkbox) y Comentario (ocupando las dos columnas).
- R13: Rechaza campos de distinto tamaño sin motivo; en su lugar, da a todos los campos de texto, fecha, número y desplegable el mismo alto, ancho completo de su celda, fondo blanco, borde gris claro y foco visible con anillo rojo (`focus-visible:ring-2 focus-visible:ring-acento`).
- R14: Rechaza los botones del formulario repartidos o a la izquierda; en su lugar, agrúpalos abajo a la derecha, con "Cancelar" primero y "Guardar" al final (la vista recorre la ventana en diagonal hasta la esquina inferior derecha).
- R15: Rechaza mensajes de error con palabras como "ERROR" o "incorrecto" en mayúsculas o colores chillones; en su lugar, muestra cada error en texto pequeño rojo justo debajo de su campo, con `role="alert"`, redactado en positivo indicando qué hacer (por ejemplo, "Elige un salmista"), y marca el borde de ese campo en rojo mientras tenga error.

## 5. Feedback (visibilidad del estado del sistema)

- R16: Rechaza botones que no reaccionan; en su lugar, todos los botones cambian de color al pasar el ratón con una transición suave (`transition-colors duration-200`), muestran el cursor de mano y, mientras se guarda, aparecen deshabilitados (`disabled:opacity-50 disabled:cursor-not-allowed`) con el texto "Guardando…".
- R17: Rechaza que el usuario no sepa si la lista está cargando; en su lugar, muestra un spinner circular animado (`animate-spin`) en rojo junto al texto "Cargando actuaciones…", con `role="status"` y `aria-live="polite"`.
- R18: Rechaza que las acciones terminen sin confirmación visible; en su lugar, muestra los avisos de éxito ("Actuación creada", "Actuación actualizada", "Actuación borrada") en una franja con borde izquierdo verde, y los errores de carga en una franja con borde izquierdo rojo y `role="alert"`, ambos encima del listado.
- R19: Rechaza que la tabla sea un bloque uniforme difícil de seguir; en su lugar, pon las cabeceras en rojo, mayúsculas y negrita, alterna el fondo de las filas con un dorado muy suave (efecto cebra) y resalta la fila sobre la que está el ratón, para que se vea claramente qué actuación se va a editar o borrar.

## 6. Accesibilidad

- R20: Rechaza combinaciones de poco contraste; en su lugar, usa texto negro o gris oscuro sobre fondo blanco, texto blanco sobre el rojo y el verde de los botones principales y sobre las insignias de color, y los textos de error y de aviso en tonos oscuros (`red-600`, `emerald-800`) para que todo se lea con facilidad.
- R21: Rechaza que se pierda el foco al navegar con el teclado; en su lugar, añade un contorno visible rojo a todos los elementos interactivos (botones, campos, radios, checkbox y enlaces) con `focus-visible:outline-2 focus-visible:outline-acento` y respeta el orden de tabulación natural (de arriba abajo y de izquierda a derecha).
- R22: Rechaza los iconos decorativos leídos por el lector de pantalla y las tablas sin semántica; en su lugar, marca los emojis e iconos de los botones con `aria-hidden="true"`, mantén `scope="col"` en las cabeceras de las tablas, `aria-labelledby` en el modal y `aria-label` en las secciones.

## 7. Simplicidad

- R23: Rechaza añadir elementos que no existen en la app (imágenes, menús, pies de página, estadísticas nuevas o textos de relleno); en su lugar, da diseño solo a lo que ya hay: cabecera, barra de acciones, avisos, listado (tabla o tarjetas), ranking y modal.
- R24: Rechaza mostrar el comentario completo cuando es largo; en su lugar, en la tabla muéstralo en una línea recortada con puntos suspensivos (`truncate` con ancho máximo), y en las tarjetas completo, entre comillas y en texto secundario gris.

## 8. Responsive

- R25: Rechaza que la barra de acciones se salga de la pantalla en móvil; en su lugar, usa `flex flex-wrap items-end gap-3` para que el buscador, los filtros y los botones salten a la línea siguiente cuando no haya espacio.
- R26: Rechaza que la tabla se desborde en pantallas estrechas; en su lugar, envuélvela en un contenedor con `overflow-x-auto` para que tenga desplazamiento horizontal.
- R27: Rechaza que las tarjetas se apilen siempre en una sola columna; en su lugar, colócalas en una rejilla de 1 columna en móvil, 2 a partir de `md` y 3 a partir de `lg` (`grid gap-4 md:grid-cols-2 lg:grid-cols-3`).

## Verificación final

- Al terminar, comprueba que `npx tsc --noEmit` y `npx vite build` no dan errores, y que el CRUD (crear, editar, borrar, buscar, filtrar, ordenar y cambiar de vista) sigue funcionando exactamente igual que antes de aplicar el diseño.
