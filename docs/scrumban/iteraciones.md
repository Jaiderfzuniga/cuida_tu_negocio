# Iteraciones

Registro de cada iteración: qué se planeó, qué se entregó, qué se corrigió en la revisión y qué se mejora del proceso.

> Nota de trazabilidad: las iteraciones I1 a I4 se trabajaron antes de subir el código; sus commits (31/10/2026) agrupan el trabajo por etapa. Desde I5, cada historia se sube en su propio commit.

> Fechas planeadas: cada actividad del cronograma (7, 8 y 9) se dividió en dos iteraciones. Las iteraciones I1 a I4 se ejecutaron en octubre, después de lo planeado; I5 e I6 mantienen las fechas de la actividad 9.

## I1 · Planear cómo se construye  —  Hecho

- **Actividad del cronograma:** Actividad 7
- **Planeado:** 07/09 – 18/09/2026 · **Real:** 30/10/2026
- **Objetivo:** Decidir con qué tecnologías se hace la plataforma, cómo se organiza el código y qué datos se guardan.
- **Historias:** —
- **Entregables:** Un documento de 11 páginas con el plan técnico: las partes del sistema, las 9 tablas de la base de datos y quién puede ver qué.
- **Evidencia:** Documento «Arquitectura y stack tecnológico»
- **Revisión:** Se revisó el prototipo anterior y no servía de base: todo el código estaba en un solo archivo, no guardaba datos y tenía solo 7 preguntas. Por eso se empezó un proyecto nuevo.
- **Mejora (retrospectiva):** Planear antes de programar evitó repetir los errores del primer prototipo.

## I2 · Diseñar cómo se ve  —  Hecho

- **Actividad del cronograma:** Actividad 7
- **Planeado:** 19/09 – 30/09/2026 · **Real:** 30/10/2026
- **Objetivo:** Dibujar las pantallas antes de programar, para aprobar el diseño primero.
- **Historias:** —
- **Entregables:** 11 pantallas de muestra (10 para celular y 1 para computador) con el estilo «Neón».
- **Evidencia:** Lienzo de diseño «Escudo Digital — propuesta visual»
- **Revisión:** El primer diseño no gustó y se rehízo con la referencia que eligió el investigador. Además se pidió mostrar cómo llegar al 100 %, poner el logo de cada herramienta y agregar dibujos en 3D.
- **Mejora (retrospectiva):** Corregir un dibujo es mucho más rápido que corregir código ya hecho.

## I3 · Construir la base  —  Hecho

- **Actividad del cronograma:** Actividad 8
- **Planeado:** 01/10 – 15/10/2026 · **Real:** 30/10/2026
- **Objetivo:** Crear el proyecto, cargar las preguntas y las 33 herramientas que tenía el catálogo en ese momento (hoy son 37), y programar cómo se calcula el puntaje y qué se recomienda.
- **Historias:** HU-01, HU-02, HU-03, HU-04
- **Entregables:** El proyecto funcionando con el catálogo, el cuestionario, el cálculo del puntaje y las reglas de recomendación (sin inteligencia artificial).
- **Evidencia:** Cambios guardados en GitHub: 8f4d84c, f428e4b, ede64af y 4c5e831
- **Revisión:** Se crearon pruebas automáticas que revisan solas que el puntaje se calcule bien. Las 3 pasaron.
- **Mejora (retrospectiva):** Guardar las preguntas y las herramientas aparte del resto del código permite cambiarlas sin reprogramar.

## I4 · Armar las pantallas y corregir  —  Hecho

- **Actividad del cronograma:** Actividad 8
- **Planeado:** 16/10 – 30/10/2026 · **Real:** 30–31/10/2026
- **Objetivo:** Construir todas las pantallas y aplicar las correcciones que pidió el investigador al probarlas.
- **Historias:** HU-05, HU-06, HU-07, HU-08, HU-09, HU-10, HU-11, HU-12, HU-13, HU-14
- **Entregables:** 9 pantallas funcionando. Cambios pedidos: porcentajes que se cargan con animación, cuestionario más corto (de 18 a 13 preguntas), filtro por celular o computador, herramientas recomendadas aunque se saque 100 % y diseño que se adapta a PC y celular.
- **Evidencia:** Cambios guardados en GitHub: 5713fa0 y 1ddd3bc
- **Revisión:** Al responder todo «sí», la plataforma no recomendaba nada: el mismo error del primer prototipo. Se corrigió y se agregó una prueba para que no vuelva a pasar.
- **Mejora (retrospectiva):** Siempre hay que probar los casos extremos: responder todo «sí» y todo «no».

## I5 · Publicar y conectar  —  Hecho

- **Actividad del cronograma:** Actividad 9
- **Planeado:** 01/11 – 13/11/2026 · **Real:** 31/10 – 15/11/2026
- **Objetivo:** Subir el código a GitHub, publicar la plataforma en internet y conectar la base de datos.
- **Historias:** HU-15, HU-16, HU-17, HU-18, HU-21, HU-22, HU-23, HU-24, HU-25, HU-26, HU-27, HU-28, HU-29, HU-30
- **Entregables:** Código en GitHub guardado por etapas y unido a la rama principal (pull request #1, 02/11/2026), historial de cambios, la plataforma publicada en GitHub Pages y la base de datos Supabase conectada (9 tablas, catálogo y preguntas cargados, consentimiento y recomendaciones guardados).
- **Evidencia:** https://jaiderfzuniga.github.io/cuida_tu_negocio/
- **Revisión:** La base de datos se probó con dos usuarios de prueba: cada uno ve solo su negocio, el consentimiento queda con fecha y las recomendaciones se guardan. Al probarla con su cuenta real, el investigador encontró que la plataforma se quedaba cargando y luego en blanco al hacer el diagnóstico; se corrigió (HU-24) y el investigador confirmó el 2 de noviembre que ya funciona. El mismo día la versión 2 se unió a la rama principal de GitHub (pull request #1). El 3 de noviembre, al entrar desde otro dispositivo, el investigador notó que la página pública había quedado en «modo demostración» tras cambiar la forma de publicarla; se corrigió y se unió con el pull request #2. La noche del 04/11 el investigador revisó el diseño y no lo convenció. Vio más de 20 propuestas, eligió el estilo «Papel» y se aplicó primero en su computador. El 05/11 cambió la imagen principal por la mujer con ruana, porque el robot con la tienda se veía infantil, y pidió subirlo a GitHub (HU-25, commits bc39ede a d9225b5). Lo publicó esa noche con el pull request #3, y el 06/11 pidió un último ajuste (cbf3a61). Detalle completo en [objetivo-3](../objetivo-3/README.md). **Asesoría del 06/11:** el asesor aprobó el diseño, preguntó de dónde sale el puntaje y pidió tres ajustes: resaltar «¿Qué significa esto?», dar color a los pasos 1, 3 y 5 de «Cómo funciona» y permitir repetir el diagnóstico si el nivel queda igual o más bajo, dejando guardado el intento. El 07/11 se hicieron en el computador del investigador (HU-26 a HU-28), junto con la descarga o impresión del resultado (HU-29), el Excel del investigador (HU-30) y los enlaces oficiales de Nequi y Windows Update (HU-18). Al revisar el Excel con sus datos reales, el investigador notó que no salían las respuestas: el panel no las pedía a la base de datos; se corrigió. Para el puntaje se entregaron el sustento y la rúbrica de puntuación. El 09/11 aprobó los cambios y se subieron a GitHub (commits 8122073, 7ffe8ff y da01c53).
- **Mejora (retrospectiva):** Desde ahora, cada historia terminada se guarda en GitHub por separado. La carpeta del computador tenía un archivo viejo que causó otro error: cada actualización debe copiar el código completo, no archivos sueltos. Del rediseño queda otra lección: ver propuestas antes de programar evita rehacer pantallas, y un cambio de diseño se prueba con el recorrido completo en claro y oscuro. De los ajustes del 07/11: los cambios se prueban primero en el computador del investigador y se suben solo cuando él los aprueba, y toda descarga se revisa con datos reales, no solo con datos de prueba.

## I6 · Probar y dejar lista  —  En curso

- **Actividad del cronograma:** Actividad 9
- **Planeado:** 14/11 – 27/11/2026 · **Real:** 09/11/2026 – en curso
- **Objetivo:** Probar la plataforma en el celular y el computador del objetivo 2 y corregir lo necesario antes de llevarla a los microcomercios.
- **Historias:** HU-19, HU-20, HU-31, HU-32, HU-33, HU-34, HU-35, HU-36, HU-37, HU-38, HU-39, HU-40, HU-41, HU-42, HU-43, HU-44, HU-45, HU-46, HU-47, HU-48
- **Entregables:** Pruebas internas de uso, prueba piloto del puntaje, guías para hacer copias de seguridad y una versión estable para la Fase 4.
- **Evidencia:** Commit 9d1fc75 (guías) y pantalla «Guías» de la plataforma.
- **Revisión:** El 09/11 se empezó antes de lo planeado con las guías (HU-19 y HU-31). El investigador revisó la primera versión de la pantalla y no le convenció; se le mostraron tres diseños (como la ruta, paso a paso y por secciones) y eligió el de la ruta, con un acceso rápido arriba para ir directo a otra guía. Luego pidió que se ordenaran por prioridad (HU-32): con diagnóstico, primero las de su ruta al 100 % y después de la función más débil a la más fuerte. Aprobó y se subió el mismo día. El 14/11 el investigador hizo una revisión de seguridad de la base de datos, el código y la publicación (HU-36): no encontró fallas graves y subió la contraseña mínima de 6 a 8 caracteres. El 15/11 comparó el formulario «Tu negocio» con la encuesta del objetivo 1 y lo ajustó a sus opciones (HU-37); con eso se agregaron 4 herramientas (TikTok, Instagram, DaviPlata y Bancolombia) y 3 guías, y el catálogo quedó en 37 herramientas. Ese mismo día, antes de usarla con los negocios, quitó el filtro «PC y celular» (HU-38), cargó en la base de datos en línea las 4 herramientas nuevas y borró los datos de prueba. El 17/11 revisó cada guía contra su página oficial (HU-39) y corrigió las que habían cambiado: Nequi, WhatsApp, Bancolombia, Google, Android, iPhone, Facebook e Instagram. El 18/11 notó que la lista de «Tipo de negocio» se veía como la del sistema y no como el resto de la página; vio tres opciones y luego cuatro más que siguieran siendo desplegables, y eligió el panel en dos columnas con íconos (HU-40). Al revisarla en su computador notó que el globo de la chica salía sin fondo: el archivo de estilos de su carpeta estaba atrasado frente a GitHub y se reemplazó por el actual. El 20/11 notó que en «Crear cuenta» e «Ingresar» no se podía ver la contraseña escrita; pidió un botón para verla y revisó cómo quedaba en su computador antes de subirlo (HU-41). El 05/12 pidió una guía para crear contraseñas seguras que dijera qué apps del catálogo ayudan a proteger las demás (HU-42); al revisarla en su computador pidió poner en rojo las ✕ de lo que no se debe hacer y el aviso de no copiar el ejemplo, y quitar un paso repetido. Entre el 13 y el 14/12, por sugerencia del jurado, se agregaron las insignias (HU-43): el investigador eligió medallones en 3D, pidió que cada una explicara cómo se desbloquea y que la celebración saliera en cada intento nuevo. Al probarla con varios diagnósticos de prueba encontró que a veces no aparecía, que las siguientes pasaban muy rápido y que los títulos no quedaban centrados; se corrigió antes de subirla. También pidió que los botones del siguiente paso parpadearan unos segundos (HU-44) y que se pudiera avanzar en el cuestionario tocando otra vez la opción elegida (HU-45). El 15/12, pensando en la validación, el investigador amplió su panel (HU-46 a HU-48). Revisó primero los bocetos y quitó lo que no tenía relación con su trabajo, como la pestaña de resultados, porque ese análisis lo hará en Excel. Se quedó con la ficha de cada negocio, el uso de la web y la encuesta de utilidad dentro de la plataforma, que aparece al terminar el seguimiento; esta última queda pendiente de la aprobación del asesor. Faltan HU-20 y la prueba piloto del puntaje.
- **Mejora (retrospectiva):** Mostrar varias opciones de diseño con capturas antes de decidir ahorra rehacer la pantalla, como ya pasó con el rediseño.
