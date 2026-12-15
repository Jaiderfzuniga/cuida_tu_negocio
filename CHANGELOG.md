# Historial de cambios

Registro de la evolución de la plataforma para la trazabilidad del trabajo de grado.

## v2.9.0 — Panel del investigador: ficha, uso de la web y encuesta de utilidad (15 dic. 2026)

Pensando en la validación (objetivo 4), el investigador pidió ampliar su panel. Primero revisó bocetos de cada pantalla y quitó lo que no tenía relación con su trabajo: los seguimientos pendientes, los negocios por nivel, las prácticas que más faltan y la pestaña de resultados, porque esos análisis los hará con el Excel (HU-46 a HU-48).

- **Pestañas:** el panel ahora se llama «Panel del investigador» y tiene tres pestañas: Negocios (la tabla de siempre), Uso de la web y Encuesta de utilidad.
- **Ficha de cada negocio (HU-46):** desde «Ver ficha» se ven sus intentos (el inicial y el primer seguimiento marcados), el nivel de cada respuesta antes y después según la rúbrica, qué herramientas de su ruta abrió, sus insignias y su uso de la web.
- **Uso de la web (HU-47):** se empezaron a registrar las páginas vistas, los clics en los enlaces oficiales de las herramientas y las guías que la persona abre. La pestaña muestra visitas por día o semana, clics por función, páginas más vistas, herramientas con más clics y herramientas más recomendadas, con filtro de 7 días, 30 días o desde el inicio. No se guardan datos personales, y las visitas del investigador no se cuentan.
- **Encuesta de utilidad (HU-48):** al terminar un diagnóstico de seguimiento (etapa dos), antes del resultado, el propietario responde 5 preguntas sobre la utilidad de las herramientas y de la plataforma y su facilidad de uso. En la pregunta 2 aparecen las herramientas que se le recomendaron en el intento anterior. Puede responderla después; su resultado se lo recuerda. La pestaña resume las respuestas (una por negocio, la primera) y las descarga en Excel con cada pregunta en su columna. Llevar la encuesta dentro de la plataforma queda pendiente de la aprobación del asesor.
- **Base de datos:** se agregaron dos tablas, `evento` y `encuesta_utilidad`, con reglas de acceso: cada persona solo anota lo suyo y solo el investigador lo lee. No se cambió nada de lo que ya existía. Al probar las reglas se encontró que la visita de alguien sin sesión daba error, y se corrigió con una regla para cada tipo de usuario.
- Archivos: `src/services/registro.ts`, `src/components/RegistroDeVisitas.tsx`, `src/components/panel/` (`ui.tsx`, `PanelUso.tsx`, `PanelEncuesta.tsx`), `src/pages/Encuesta.tsx`, `src/pages/FichaNegocio.tsx` y `src/lib/encuesta.ts` (nuevos); `src/pages/Panel.tsx`, `src/pages/Cuestionario.tsx`, `src/pages/Resultado.tsx`, `src/pages/Guias.tsx`, `src/components/TarjetaHerramienta.tsx`, `src/lib/exportarExcel.ts`, `src/services/store.ts`, `src/types/index.ts`, `src/App.tsx`; `supabase/migrations/003_uso_y_encuesta.sql` y `004_evento_reglas_por_rol.sql` (nuevos).

## v2.8.0 — Insignias y celebración al desbloquearlas (14 dic. 2026)

El jurado sugirió reconocer los avances de cada negocio con insignias. El investigador revisó varios diseños, eligió medallones en 3D con los mismos colores de los anillos del resultado y los probó en su computador varias veces, con diagnósticos de prueba, antes de subirlos (HU-43 a HU-45).

- **Cinco insignias:** «Identificación al día», «Protegido» y «Preparado para recuperar» se ganan cuando esa función llega a 66 % o más; «Negocio protegido», cuando el nivel general llega a 66 % o más; y «Mejoraste tu seguridad», al repetir el diagnóstico con un nivel general más alto que el del primero. El 66 % es una propuesta provisional, que divide la escala de 0 a 100 en tres partes iguales; queda pendiente revisarla con el asesor.
- **No cambian el puntaje ni la base de datos:** se calculan con los niveles que ya guarda cada diagnóstico. Los negocios que hicieron el pre-test antes de esta versión ven sus insignias sin que se haya tocado ningún dato, y la comparación pre-test/post-test queda igual.
- **Dónde se ven:** en el resultado del último diagnóstico («Insignias») y en «Mi avance» («Mis insignias»). Las logradas tienen brillo y la etiqueta «Logrado» en letra blanca; las pendientes se ven en gris.
- **Ficha de cada insignia:** al tocarla se abre una ficha con qué significa, cómo se desbloquea y cuánto le falta al negocio. En modo oscuro tiene un fondo propio para que el texto no se mezcle con lo de atrás.
- **Celebración en pantalla completa:** en cada intento nuevo, cada insignia desbloqueada aparece en grande, una tras otra, durante unos 4 segundos o hasta que se toca la pantalla. No se repite al recargar el mismo resultado. En «Mi avance», las insignias logradas hacen además un pequeño destello cada vez que se entra.
- **Correcciones al probarla:** la celebración a veces no salía porque se decidía antes de que terminaran de cargar los diagnósticos; desde la segunda insignia en adelante pasaban demasiado rápido; y los títulos largos no quedaban centrados.
- **Ánimo después del primer diagnóstico (HU-44):** el robot muestra solo su primer consejo, resaltado, y saluda con un gesto distinto cada vez. Los botones «Hacer mi diagnóstico», «Ver cómo llegar al 100 %» y «Seguir mi ruta» parpadean unos 5 segundos para señalar el siguiente paso (en el resultado y en «Mi avance», después de que se cierra la celebración de las insignias), con un efecto distinto en modo claro y oscuro, y no parpadean si el celular tiene activada la opción de reducir movimiento.
- **Cuestionario más ágil (HU-45):** tocar otra vez la opción ya marcada pasa a la siguiente pregunta; el botón «Siguiente» sigue funcionando. En la última pregunta no avanza solo: el diagnóstico se guarda solo con «Ver mi resultado».
- Archivos: `src/lib/insignias.ts`, `src/lib/insigniasVistas.ts`, `src/components/Insignia.tsx` y `src/components/InsigniaLogro.tsx` (nuevos), `src/pages/Resultado.tsx`, `src/pages/Historial.tsx`, `src/pages/Cuestionario.tsx`, `src/pages/Inicio.tsx`, `src/pages/ComoFunciona.tsx`, `src/components/Robot.tsx`, `src/styles/index.css` y `tests/insignias.test.ts` (nuevo).

## v2.7.7 — Guía para crear una contraseña segura (5 dic. 2026)

El investigador pidió agregar en «Guías» una guía que enseñe a crear una contraseña fuerte y que diga qué apps del catálogo ayudan a proteger las demás. Revisó cómo quedaba en su computador y pidió resaltar lo que no se debe hacer antes de subirla (HU-42).

- **Nueva guía «Cómo crear una contraseña fuerte y segura» (Proteger):** cómo armarla con una frase de 3 o 4 palabras, de al menos 12 caracteres; lo que nunca debe llevar; una contraseña distinta para cada app; cómo elegir la clave de números de Nequi, DaviPlata y Bancolombia, y cómo dejar que una app las recuerde.
- **Lo que no se debe hacer, en rojo:** «Lo que nunca debe llevar» usa una ✕ roja en cada punto, y el aviso «No copies el ejemplo de esta guía» va en rojo y en negrita.
- **Apps que te ayudan a proteger tus otras apps:** con su logo y enlace, todas del catálogo: Gestor de contraseñas de Google, Bitwarden, Revisión de contraseñas de Google, Have I Been Pwned y Google Authenticator. No se agregaron herramientas.
- En «Herramientas», el Gestor de contraseñas de Google y Bitwarden tienen ahora el botón «Ver guía paso a paso».
- Fuentes oficiales: Ayuda de la Cuenta de Google, INCIBE, Ayuda del Administrador de contraseñas de Google y Bitwarden.
- Archivos: `src/data/guias.ts`, `src/pages/Guias.tsx`, `src/styles/index.css` (color rojo para modo claro y oscuro) y `tests/guias.test.ts`.

## v2.7.6 — Botón para ver la contraseña (20 nov. 2026)

Se notó que al crear la cuenta o ingresar no había forma de comprobar si la contraseña se había escrito bien. Pidió un botón para verla y revisó cómo quedaba antes de subirlo (HU-41).

- **Ojito en el campo de contraseña:** a la derecha del campo hay un botón con un ojo. Al tocarlo se ve lo escrito (el ojo queda tachado) y al tocarlo otra vez se vuelve a ocultar. Por defecto la contraseña sigue oculta.
- Está en «Crear cuenta», «Ingresar» y «Nueva contraseña» (la del enlace de «Olvidé mi contraseña»), con el mismo aspecto en modo claro y oscuro, en el computador y en el celular.
- El botón se puede usar con teclado y tiene nombre para lectores de pantalla («Mostrar contraseña» / «Ocultar contraseña»).
- Archivos: `src/components/CampoClave.tsx` (nuevo), `src/pages/Ingresar.tsx`, `src/pages/NuevaClave.tsx` y `src/styles/index.css`.

## v2.7.5 — Desplegable propio para «Tipo de negocio» (18 nov. 2026)

El investigador notó que la lista de «Tipo de negocio» se veía como la del sistema (Windows o el celular) y no como el resto de la página. Vio siete diseños y eligió un panel en dos columnas con íconos (HU-40).

- **Tipo de negocio:** al tocar el campo se abre un panel con los 10 tipos de la encuesta en dos columnas, cada uno con su ícono, y «Otro (escribir)» abajo. Usa los bordes gruesos y la sombra del estilo «Papel», en modo claro y oscuro.
- Se cierra al elegir, al tocar fuera o con la tecla Escape. «Otro» sigue abriendo el campo para escribir el tipo.
- Los nombres no cambiaron, así que los negocios ya guardados siguen mostrando su tipo.
- Archivos: `src/components/ElegirTipo.tsx` (nuevo), `src/pages/Negocio.tsx` y `src/styles/index.css`.

## v2.7.4 — Guías revisadas contra las páginas oficiales (17 nov. 2026)

El investigador revisó que cada guía y cada herramienta repitieran lo que dice hoy su página oficial, con los mismos pasos y los mismos nombres de menú (HU-39).

- **Nequi:** la página oficial ya no habla del «botón de pánico» en nequi.com.co. Si roban o se pierde el celular, se ingresa a Nequi desde otro celular y se enlaza a ese equipo (así se cierra la sesión del anterior); si no se puede, se llama al (+57) 300 600 01 00, opción 3. La herramienta P-18 pasa a llamarse «Nequi – Clave dinámica y bloqueo».
- **WhatsApp – verificación en dos pasos (P-09):** WhatsApp está cambiando el PIN de 6 dígitos por una contraseña. El enlace ahora va a la página con los pasos para activarla.
- **Bancolombia (P-38):** el enlace para inscribir la Clave Dinámica redirigía a una página de publicidad; ahora va a la página de ayuda con los pasos. La guía agrega los otros canales de bloqueo y el cambio de la Clave Principal.
- **Copia de WhatsApp (R-05):** opción «Copia de seguridad en la nube», el botón correcto para copiar ya («Realizar copia de seguridad») y un segundo enlace para restaurar; una copia de más de 120 días puede no restaurarse.
- **Copia del celular Android:** la fuente era el soporte de ASUS; ahora es la Ayuda de Android de Google, con sus menús (Configuración › Servicios de Google › Todos los servicios › Copia de seguridad).
- **Copia del iPhone (R-07):** nuevo enlace al soporte de Apple Colombia, con sus nombres («Respaldo en iCloud», «Respaldar este dispositivo»).
- **Google (Gmail):** el menú ahora se llama «Seguridad y acceso».
- **Facebook e Instagram (P-17, P-36):** el enlace de Facebook llevaba a su configuración; ahora va a la página de ayuda. Instagram usa su página de ayuda en español de Latinoamérica.
- Cambios también en `supabase/seed.sql` y en la base de datos en línea (nombre, enlace y uso de P-09, P-17, P-18, P-36, P-38, R-05 y R-07).

## v2.7.3 — Filtros por equipo y base de datos lista (15 nov. 2026)

El investigador revisó la plataforma antes de empezar a usarla con los negocios (HU-38).

- **Herramientas:** se quitó el filtro «PC y celular», que no le aportaba al propietario. Quedan «Todos los equipos», **«Celular»** (32) y **«Computador»** (19); las herramientas que sirven en los dos equipos aparecen en ambos filtros, para que ninguna quede escondida.
- **Base de datos en línea:** se cargaron las 4 herramientas de la v2.7.0 (P-35 a P-38) y sus reglas, que solo estaban en `supabase/seed.sql`. Sin ellas, un negocio que usa DaviPlata, Bancolombia, TikTok o Instagram no podía guardar sus recomendaciones. La base quedó con las 37 herramientas.
- **Datos de prueba:** se borraron las cuentas, negocios y diagnósticos de prueba. Solo queda la cuenta del investigador, para que el panel y el Excel tengan únicamente los negocios del estudio.

## v2.7.2 — Velocidad de carga (15 nov. 2026)

El investigador revisó la velocidad con PageSpeed Insights (celular: 92 en rendimiento, LCP 3,3 s) y pidió optimizarla (RNF de rendimiento).

- **Fuentes:** Montserrat y Roboto Flex se sirven desde la propia plataforma (`@fontsource`) en vez de Google Fonts, y solo con los pesos que se usan. Ya no bloquean la primera pintura.
- **Imagen de inicio:** la ilustración de la chica tiene versiones de 480 y 720 px; cada equipo descarga la que necesita (en celular baja de 150 KB a unos 60 KB) y se carga con prioridad.
- **Caché:** los archivos de `/assets` se guardan un año en el navegador (`vercel.json`); quien vuelve a entrar no los descarga otra vez.
- **Sesión:** las consultas del perfil y del negocio a Supabase salen al mismo tiempo (`cargarSesion`), no una tras otra.
- **Código:** React y Supabase quedan en archivos aparte, que se reutilizan entre versiones.
- **SEO:** se agrega `robots.txt` (PageSpeed marcaba 20 errores porque no existía).

## v2.7.1 — Regla del estudio en el panel del investigador (15 nov. 2026)

- **Panel del investigador y Excel:** para el estudio se compara el diagnóstico inicial con el **primer** seguimiento (antes se tomaba el último). Los demás intentos quedan guardados y se muestran como evolución (por ejemplo, 43 % → 88 % → 90 %).
- En el Excel, el resumen tiene las columnas del 1.er seguimiento, el cambio general del estudio, el último intento y la evolución de todos los intentos. Cada intento se marca como «Diagnóstico inicial (estudio)», «1.er seguimiento (estudio)» o «Seguimiento adicional».

## v2.7.0 — Formulario igual a la encuesta y 4 herramientas nuevas (15 nov. 2026)

El investigador comparó el formulario «Tu negocio» con la encuesta de diagnóstico inicial (objetivo 1) y pidió que usara las mismas opciones; lo revisó en capturas antes de subirlo (HU-37).

- **Tipo de negocio:** las 10 opciones de la encuesta (Tienda de barrio / granero, Tienda de maquillaje y belleza, Papelería y variedades, Ropa y calzado, Café internet, Panadería / cafetería, Comidas rápidas, Droguería, Peluquería, Repuestos y accesorios) y «Otro». Con «Otro» aparece un campo obligatorio y se guarda lo que escribe el propietario. La columna `tipo` ya es texto libre: no hubo que cambiar la base de datos.
- **Número de empleados:** «1 (solo el propietario)», «2 – 3» y «4 – 5», como en la encuesta. Los negocios guardados con «Solo yo» o «2 a 3» se convierten solos; los que tenían «4 a 10» deben elegir de nuevo.
- **¿Qué usas en el negocio?:** WhatsApp, Nequi, DaviPlata, Bancolombia, Facebook, Instagram, TikTok y Correo electrónico. Sale «Banca en línea», que no tenía preguntas ni herramientas; entran Bancolombia (2 de 12 negocios en la encuesta) y TikTok (4 de 12). Instagram se deja aunque ningún negocio la marcó, por ser una red social de uso común para vender.
- **4 herramientas nuevas en Proteger (PR.AA-03), con su logo e información de la fuente oficial:** P-35 TikTok – Verificación de seguridad y en dos pasos, P-36 Instagram – Autenticación en dos pasos, P-37 DaviPlata – Clave, mensajes oficiales y bloqueo, y P-38 Bancolombia – Clave Dinámica y bloqueo (con un segundo enlace para bloquearla si se pierde el celular). El catálogo pasa de 33 a **37 herramientas** (10 Identificar, 21 Proteger, 6 Recuperar). También en el Excel del catálogo del objetivo 2 y en `supabase/seed.sql`.
- **3 guías nuevas:** «Proteger tu DaviPlata», «Clave Dinámica de Bancolombia» y «Verificación de seguridad y en dos pasos de TikTok». La de Facebook ahora también enlaza a la ayuda oficial de Instagram. En «Ir directo a», los accesos dicen «Verificación en dos pasos: …».
- **Cuestionario:** la pregunta de verificación en dos pasos (PR3) también aparece si el negocio usa TikTok. La pregunta de Nequi (PR4) pasa a ser de apps de pago: «¿Proteges tus apps de pago con su clave y sabes cómo bloquearlas si pierdes el celular?», para Nequi, DaviPlata y Bancolombia. Pendiente de revisar con el asesor.
- DaviPlata no tiene línea telefónica: según su página oficial de consejos de seguridad, todo se reporta con el botón «¿Necesitas ayuda?» de la app.

## v2.6.1 — Revisión de seguridad (14 nov. 2026)

El investigador revisó qué tan protegida está la plataforma frente a alguien que quiera entrar sin permiso, en la base de datos Supabase, en el código y en la publicación (HU-36).

- **Resultado:** no se encontraron fallas graves. Las 9 tablas tienen reglas de acceso (RLS): cada propietario solo ve su negocio y sus diagnósticos, y nadie puede darse el rol de investigador. La web usa solo la clave pública de Supabase; la clave secreta no está en el código ni en GitHub. Las contraseñas las guarda Supabase cifradas, fuera de las tablas de la plataforma. Los enlaces a las herramientas se abren sin dar control sobre la pestaña.
- **Cambio:** la contraseña al crear la cuenta o una contraseña nueva pasa de 6 a **8 caracteres**. Al ingresar no se exige el mínimo, para que las cuentas creadas antes sigan entrando.
- **En Supabase:** se subió el mínimo a 8 caracteres. La protección contra contraseñas filtradas (rechaza las que ya aparecieron en filtraciones públicas) no se pudo activar porque solo existe en el plan Pro de Supabase y el proyecto usa el plan gratuito.
- El aviso del asesor de seguridad sobre `es_investigador()` se deja así a propósito: las reglas de acceso la necesitan y solo responde si la cuenta propia es de investigador.

## v2.6.0 — Bienvenida y consejos de la mascota (13 nov. 2026)

Pedido por el investigador; lo revisó en capturas y en su computador antes de subirlo.

- **HU-35 (RNF-02, RNF-03):** en la pantalla de inicio, la chica da la bienvenida en un globo: «¡Bienvenido a Escudo Digital! En cinco minutos sabrás qué tan protegido está tu negocio.» Se cierra con la × y vuelve a aparecer al pasar el mouse o tocarla.
- **HU-35:** el robot da consejos al pasar el mouse o tocarlo: salta, muestra un globo y, al tocarlo otra vez, pasa al siguiente consejo. Dos consejos por pantalla (Cómo funciona, Cuestionario, Resultado, Ruta al 100 %, Herramientas, Guías y Mi avance).
- El robot ahora también se ve en el celular en Herramientas, Cómo funciona, Mi avance y Resultado.
- Con «menos movimiento» activado en el equipo, los globos aparecen sin animación.
- Corrección: en computador, el cuerpo de la página tapaba el globo de la chica y la × no respondía.

## v2.5.1 — Textos de costo y consentimiento (13 nov. 2026)

Ajustes pedidos por el investigador; los revisó en capturas y en su computador antes de subirlos.

- «De pago» pasa a «de bajo costo», como dice el objetivo específico 2: Fing y Avast para Android («Gratis con funciones opcionales de bajo costo») y Avast para PC («Gratis (versión opcional de bajo costo)»). También en `supabase/seed.sql`.
- Casilla de consentimiento al crear la cuenta, con un texto más corto y menos intimidante elegido por el investigador: «Autorizo el uso de mis respuestas de forma anónima para fines investigativos en la Universidad CESMAG.» Pendiente de revisar con el asesor, porque las cuentas tienen correo.
- «Cómo funciona»: «Tus respuestas se usan solo para un trabajo de grado… sin publicar los datos de tu negocio» (antes decía «de forma anónima» y citaba la Ley 1581 de 2012). El investigador pidió quitar la mención de la ley en las pantallas porque se veía intimidante; la fecha del consentimiento sigue guardándose en la base de datos.

## v2.5.0 — Herramientas con ayuda oficial (13 nov. 2026)

Cambios pedidos por el investigador; los revisó en capturas y en su computador antes de subirlos.

- La pantalla «Catálogo» pasa a llamarse **«Herramientas»** en el menú, el título y la ruta al 100 % («Ver todas las herramientas»), porque se entiende mejor para el propietario. Subtítulo: «33 herramientas oficiales y accesibles para proteger tu negocio». En el documento se mantiene el término «catálogo». La dirección `/catalogo` no cambia.
- **HU-34 (RF-06, RF-07):** 13 herramientas tienen un segundo botón **«Cómo usarla (ayuda oficial)»**, solo con páginas oficiales de cada empresa: Find Hub, Buscar de Apple, Revisión de contraseñas, Revisión de seguridad de Google, Google Authenticator, Navegación segura mejorada, Filtro de llamadas spam, Google Fotos, Bitwarden, Drive para computadoras, Have I Been Pwned y VirusTotal (en inglés) y Estado del sitio.
- **HU-34:** las herramientas que tienen una guía escrita para ellas muestran **«Ver guía paso a paso»** (copia de WhatsApp, Google One, iCloud, OneDrive, dos pasos de WhatsApp, Google y Facebook, y Nequi). En la ruta al 100 % no se repite, porque ya enlaza la guía debajo de cada herramienta.
- Sin segundo enlace por ahora, hasta encontrar una página oficial que lo respalde: Files (Carpeta segura), Gestor de contraseñas de Google, Fing, Avast, WOT y Brave.

## v2.4.3 — Botón de pánico de Nequi (12 nov. 2026)

Cambios pedidos por el investigador al revisar la ficha de Nequi; los revisó en capturas antes de subirlos.

- **HU-33 (RF-10, RF-12):** la ficha de Nequi (P-18) ya no solo nombra el botón de pánico: explica cómo bloquear la cuenta desde otro celular o un computador (nequi.com.co → «Entrar» → número y clave → «Bloquear tu Nequi»). La ficha tiene dos enlaces oficiales separados: «Cómo usar la clave dinámica» y «Cómo usar el botón de pánico» (centro de ayuda de Nequi). El cambio también se ve en la ruta al 100 %.
- **HU-33:** la guía pasa a llamarse «Clave dinámica y botón de pánico de Nequi», con una sección nueva de 5 pasos para bloquear la cuenta si roban o se pierde el celular, y los dos enlaces oficiales al final.
- Las fichas del catálogo y las guías aceptan enlaces oficiales adicionales (`enlaces`, `textoUrl` y `otrasFuentes`).
- Panel del investigador: se quitó el subtítulo «Sector Suroriental · San Juan de Pasto».
- `supabase/seed.sql` tiene el texto nuevo de la ficha; la base de datos en línea todavía no se ha actualizado.

## v2.4.2 — Ícono en el celular (11 nov. 2026)

- En Chrome para Android la pestaña mostraba un globo gris en vez del robot, porque ese navegador no siempre lee íconos SVG. Se agregó el robot en PNG (32 y 192 píxeles, fondo transparente).

## v2.4.1 — Ícono de la pestaña (11 nov. 2026)

- El ícono de la pestaña del navegador pasa del escudo verde del diseño «Neón» a la cabeza del robot, la mascota de la plataforma. El investigador lo eligió entre seis estilos (caricatura, anime, robot, pixel art, sticker y candado) porque se reconoce bien a 16 píxeles y une el ícono con el personaje de las pantallas.
- Se agregó el ícono grande (`icono-180.png`) para cuando se guarda la página en la pantalla de inicio del celular.

## v2.4.0 — Guías paso a paso (9 nov. 2026)

Nueva pantalla **Guías**, en el menú entre Catálogo y Mi avance. El investigador eligió el diseño entre tres opciones y la aprobó antes de subirla.

- **HU-19 (RF-08, RF-09):** guías para hacer y recuperar copias de WhatsApp (Android e iPhone), del celular (Google One e iCloud) y de los archivos del computador (OneDrive). Cada una dice cómo activar la copia, cómo recuperar en un equipo nuevo y cada cuánto hacerla.
- **HU-31 (RF-10, RF-12):** guías de verificación en dos pasos (WhatsApp, Google, Facebook e Instagram), de la clave dinámica de Nequi y de cómo reconocer un mensaje o enlace falso.
- **HU-32:** las guías se ordenan según el último diagnóstico (primero las de la ruta al 100 %, con los puntos que suman; después de la función más débil a la más fuerte). Sin diagnóstico, va primero Recuperar. Arriba hay un acceso rápido «Ir directo a».
- Solo se muestran las guías que sirven al negocio (Android o iPhone, computador, plataformas), con la opción «Ver todas».
- La ruta al 100 % enlaza cada herramienta con su guía. Cada guía termina con el enlace a su página oficial.
- 3 pruebas automáticas nuevas (6 en total): solo Identificar, Proteger y Recuperar, herramientas del catálogo y frecuencia en las guías de Recuperar.

## v2.3.0 — Ajustes de la asesoría y descargas (9 nov. 2026)

Cambios pedidos por el asesor el 6 de noviembre y revisados por el investigador en su computador antes de subirlos.

- **HU-26:** «¿Qué significa esto?» va en un recuadro con una franja y el título en el color de la función, para que se vea más.
- **HU-27:** en «Cómo funciona», los números 1, 3 y 5 van en verde, azul y naranja, los colores de Identificar, Proteger y Recuperar, en modo claro y oscuro.
- **HU-28:** si un nuevo diagnóstico queda igual o más bajo que el anterior, aparece «Volver a intentar». El intento queda guardado en la base de datos y el panel muestra cuántos intentos tiene cada negocio.
- **HU-29 (RF-16):** botón «Descargar o imprimir» en el resultado: una hoja con los niveles, el punto más débil y la ruta al 100 % con el sitio oficial de cada herramienta. Se guarda como PDF desde la ventana de imprimir.
- **HU-30:** el panel del investigador descarga un Excel en vez de un CSV, con una hoja por negocio (cada pregunta y la respuesta de cada intento), todas las respuestas con filtros, los intentos y la lista de preguntas. Se corrigió que el panel no traía las respuestas desde la base de datos.
- **HU-18:** enlaces oficiales de Nequi (P-18, centro de ayuda de Nequi) y de Windows Update (P-33, soporte de Microsoft), también en la base de datos.
- **Puntaje (HU-17):** se agregó la [rúbrica de puntuación](docs/objetivo-3/rubrica-puntaje.md) y se ajustó el [sustento](docs/objetivo-3/sustento-puntaje.md): «No» y «No sé» valen 0, la escala es propia porque el NIST CSF no tiene una puntuación oficial y, por ahora, no se hará juicio de expertos; queda la prueba piloto.
- Nueva librería: ExcelJS 4.4.0, que solo se carga al pulsar el botón del Excel.

## Documentación — asesoría del 6 nov. 2026

- El asesor **aprobó el diseño** (versión 2.2.1). Se registró en el informe del objetivo 3 y en el backlog (HU-25).
- El asesor preguntó de dónde sale el puntaje del cuestionario. Se agregó el [sustento del puntaje](docs/objetivo-3/sustento-puntaje.md) con el cálculo, el origen de cada pregunta, lo que falta validar y un plan de juicio de expertos y prueba piloto (HU-17 en curso).
- El informe de avances de los objetivos 1 y 2 quedó con **33 herramientas** (sin Recuva, descartada por su licencia de uso doméstico), igual que la plataforma.
- Los prototipos de Figma se llaman ahora **wireframes** en toda la documentación.

## v2.2.1 — Colores ajustados en Figma (6 nov. 2026)

El investigador ajustó colores en los wireframes de Figma y se pasaron a la plataforma. Solo cambia el color de algunos títulos; nada de la lógica.

- En el cuestionario, el nombre de la función y «Pregunta N de 10» van en el color de su función: verde para Identificar, azul para Proteger y naranja para Recuperar, en modo claro y oscuro.
- En modo oscuro, los títulos de Crear cuenta, Ingresar, Nueva contraseña y Tu ruta al 100 % también van en naranja.

## v2.2.0 — Nuevo diseño (5 nov. 2026)

El investigador no quedó conforme con el estilo «Neón» y eligió uno nuevo después de ver más de 20 propuestas. Se publicó el 5 de noviembre a las 23:36 con el pull request #3 (commits `bc39ede` a `d9225b5`). El 6 de noviembre se agregó un último ajuste (`cbf3a61`). La versión anterior queda en el commit `bbb5824` (v2.1.3).

- **HU-25:** estilo «Papel»: fondo de papel arrugado en modo claro, fondo plano en modo oscuro, títulos grandes, botones redondeados y panel diagonal. Se mantiene la adaptación a computador y celular.
- La pantalla inicial usa los textos definidos por el investigador. Inicio, Crear cuenta y Tu negocio llevan una ilustración de una mujer con ruana usando su celular; el investigador la prefirió a la escena del robot con la tienda porque esta se veía infantil. Un robot pequeño acompaña en las demás ventanas. Las imágenes se generaron con inteligencia artificial; la plataforma no usa inteligencia artificial para diagnosticar ni recomendar.
- Nueva ventana «Cómo funciona»: qué es la plataforma, sus 5 pasos, las tres funciones con ejemplos reales del cuestionario, por qué existe, cómo se recomienda y cómo se usan los datos.
- Escudo en 3D en el cuestionario y anillos en 3D con porcentaje y animación en el resultado.
- En modo oscuro, los títulos de Inicio, Cómo funciona, Catálogo, Mi avance y Tu negocio van en naranja.
- La explicación de cada pregunta ahora se ve siempre, sin tener que tocar un botón.
- «Mi avance» muestra todos los diagnósticos y cuánto ha subido el negocio. Cada herramienta sigue mostrando su logo y su sitio oficial.
- No cambiaron las preguntas, el puntaje, las recomendaciones, el catálogo ni la base de datos. Los componentes `Anillo`, `Marca` y `Tienda3D` quedaron sin uso.
- Prueba: compilación, 3 pruebas automáticas y recorrido en modo demostración por las pantallas, en claro y oscuro, en computador y celular. El investigador lo revisó en su computador y los 33 logos cargan en la página publicada. Falta la revisión del asesor y las pruebas con usuarios.

Documentación: [proceso completo del objetivo 3](docs/objetivo-3/README.md).

## v2.1.3 — Corrección de la publicación (3 nov. 2026)

- Al pasar la publicación a GitHub Actions, la página quedó en «modo demostración» y las cuentas reales no funcionaban desde otros dispositivos. Causa: el flujo de publicación definía las variables de Supabase vacías y estas reemplazaban a las de `.env.production`. Se quitaron. Lo detectó el investigador al entrar desde otro dispositivo.

## Rama principal (2 nov. 2026)

- La versión 2 se unió a la rama principal `main` con el pull request #1 (27 commits). Desde ahora se trabaja en `version-2` y cada etapa se cierra con un pull request hacia `main`.

## v2.1.2 — Corrección (2 nov. 2026)

- **HU-24 (continuación):** con una cuenta nueva, el cuestionario quedaba en blanco. Ahora el cuestionario espera a que carguen los datos del negocio, la sesión nunca queda vacía al recargar en desarrollo y, si una pantalla falla, se muestra un mensaje con el error y un botón «Recargar» en lugar de una página en blanco.
- Prueba: inicio de sesión, cuestionario completo y resultado, simulando las respuestas de la base de datos.
- Prueba real del investigador en la plataforma publicada con dos cuentas: diagnóstico inicial (43 %) y de seguimiento (88 %) guardados como pre y post, con respuestas, recomendaciones y consentimiento.
- El investigador confirmó que el diagnóstico funciona con la base de datos real. El error de «refuerzo» en su computador venía de un archivo viejo en su carpeta; se sincronizó todo el código.

## v2.1.1 — Corrección (2 nov. 2026)

- **HU-24:** al iniciar sesión con la base de datos real, la plataforma se quedaba en «Cargando…». Causa: se consultaba la base de datos dentro del aviso de cambio de sesión de Supabase, lo que la bloquea. Ahora la consulta se hace un instante después y la pantalla nunca queda cargando si algo falla. Lo encontró el investigador al probar con su cuenta.

## v2.1.0 — Base de datos conectada (2 nov. 2026)

- **HU-16:** la plataforma publicada usa la base de datos Supabase (proyecto `escudo-digital`): cuentas reales, negocios, diagnósticos y respuestas quedan guardados y el panel del investigador ve a todos los negocios.
- **HU-21:** se guarda la fecha en que cada propietario aceptó el uso de sus datos (Ley 1581 de 2012).
- **HU-22:** se guardan las herramientas recomendadas en cada diagnóstico, para el análisis del objetivo 4.
- **HU-23:** nueva pantalla para crear una contraseña nueva desde el enlace de «Olvidé mi contraseña».
- Catálogo y cuestionario cargados en la base de datos (33 herramientas, 13 preguntas, 40 opciones, 29 reglas).
- Se quitaron de las descripciones de las herramientas las citas internas del Excel ([60], [61]…).
- Seguridad: las funciones internas de la base de datos ya no se pueden llamar desde fuera (migración 002).
- Prueba: dos usuarios simulados; cada uno ve solo su negocio y el consentimiento queda guardado.
- Primera cuenta real creada (investigador): correo confirmado, consentimiento guardado y rol de investigador asignado.

## v2.0.0 — Escudo Digital (31 oct. 2026)

Nueva versión construida desde cero según el documento de arquitectura y stack del objetivo 3.
El prototipo anterior se conserva en el historial de Git (commit `5173086`).

**Arquitectura**
- Código separado en capas: pantallas, componentes, lógica, datos y servicios (antes todo estaba en un solo archivo).
- Base de datos en Supabase: 9 tablas y reglas de acceso por fila (RLS); cuentas con correo y contraseña.
- Modo demostración sin base de datos para pruebas locales.

**Diagnóstico y recomendaciones**
- Cuestionario de 13 preguntas como máximo (4 Identificar, 5 Proteger, 4 Recuperar); se ocultan las que no aplican al negocio.
- Nivel por función y nivel general; motor de reglas sin inteligencia artificial.
- «Tu ruta al 100 %»: cada herramienta indica cuántos puntos suma y la suma completa lo que falta.
- Herramientas de refuerzo: aun con 100 % se recomiendan herramientas para mantener la protección.
- Solo se recomiendan herramientas compatibles con los equipos del negocio (Android/iPhone, con o sin computador).

**Catálogo**
- 33 herramientas del catálogo final del objetivo 2 (10 Identificar, 17 Proteger, 6 Recuperar).
- Logo de cada herramienta y aviso de sitio o tienda oficial.
- Filtros por función y por equipo (solo celular, solo PC, PC y celular).

**Interfaz**
- Estilo «Neón»: modo oscuro y modo claro.
- Escudo 3D que se llena por función durante el cuestionario; tienda 3D en el inicio.
- Anillos de porcentaje animados en el resultado.
- Diseño adaptado a celular y computador.
- Panel del investigador con comparativo pre/post y descarga de datos en CSV.

## v1 — Prototipo «Cuida tu Negocio»

Prototipo inicial: 7 preguntas, sin base de datos y con todo el código en un solo archivo.
