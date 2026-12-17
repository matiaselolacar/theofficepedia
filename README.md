# The Office Quiz — primera versión

Aplicación web MVP para jugar una trivia de The Office US con salas y jugadores online.

## 1. Crear el backend gratuito
1. Entrá en https://supabase.com y creá un proyecto.
2. En **SQL Editor**, ejecutá todo el contenido de `schema.sql`.
3. En **Project Settings > API**, copiá `Project URL` y `anon public key`.
4. Abrí `app.js` y reemplazá:
   - `Project URL configurada`
   - `Publishable key configurada`

La clave `anon`/publishable es la clave pública del navegador. Nunca pegues una `service_role` key.

## 2. Probar en tu PC
Podés abrir `index.html` directamente para ver la pantalla, pero para usar Supabase y las funciones del navegador es mejor levantar un servidor local. Por ejemplo, con VS Code y la extensión Live Server, abrí `index.html` con Live Server.

## 3. Publicar y compartir el enlace
1. Creá una cuenta en https://vercel.com.
2. Subí esta carpeta a un repositorio de GitHub.
3. En Vercel elegí **Add New > Project** e importá ese repositorio.
4. Como es una web estática, Vercel la publica automáticamente.
5. Compartí la URL de Vercel. Para invitar a una sala, el juego genera un enlace con `?room=CODIGO`.

## Actualización de esta versión
Antes de publicar estos archivos, ejecutá nuevamente el archivo completo `schema.sql` en Supabase > SQL Editor. Es seguro para las tablas ya creadas: agrega las columnas `difficulty` y `question_order` sin borrar las salas ni los jugadores existentes.

Esta versión incluye:
- 30 preguntas disponibles por dificultad (Fácil, Medio y Difícil); se eligen 20 al azar para cada nueva partida.
- El orden y la selección de preguntas quedan guardados en la sala para que todos vean exactamente las mismas.
- Puntajes acreditados al responder y tabla de posiciones en vivo.
- Cuenta regresiva basada en la hora de inicio de la pregunta guardada en Supabase, para evitar que cada navegador arranque desde su propio contador.

Las salas creadas con versiones anteriores no tienen el nuevo orden aleatorio; para probar esta versión, creá una sala nueva.

## Importante: estado de prototipo
La aplicación sigue siendo un prototipo: las políticas SQL son permisivas y el puntaje se calcula desde el navegador. Antes de abrirla al público a gran escala conviene trasladar la validación y puntuación al servidor y reforzar RLS. No uses datos personales ni contraseñas en esta versión.


## Actualización: feedback y ranking acumulado

Para habilitar el ranking global, ejecutá nuevamente el archivo `schema.sql` completo en Supabase > SQL Editor. Es una migración compatible con las tablas existentes: crea `leaderboard`, `game_results` y la función `record_game_result`.

- Al responder, se marca la opción correcta y se informa si la respuesta elegida fue correcta o incorrecta.
- Respuesta correcta dentro de los primeros 10 segundos: 5 puntos. Después de los primeros 10 segundos: 3 puntos. Respuesta incorrecta: 0 puntos.
- El botón **RANKING** muestra los 10 jugadores con más puntos acumulados.
- El puntaje de cada partida se suma una sola vez por jugador, incluso si se vuelve a cargar la pantalla de resultados.
- La identidad del ranking se conserva mediante un identificador guardado en el navegador. Si se cambia de navegador o se borra el almacenamiento local, se genera una identidad nueva.

Reemplazá los archivos del repositorio por los de esta versión y esperá el nuevo despliegue de Vercel. No compartas nunca claves `service_role`.


## Modo JUGAR (individual)
En la portada, el botón principal **JUGAR** solicita el nombre del participante y comienza directamente una partida individual, sin mostrar la sala ni requerir crear o unirse a una partida. La dificultad seleccionada se aplica también a este modo. Al responder o agotarse el tiempo, se habilita **SIGUIENTE PREGUNTA**; al terminar, el resultado se suma al ranking general. Internamente se crea una sala privada para reutilizar el mismo sistema de puntuación y ranking.


### Actualización de diciembre 2026
- Las partidas ahora tienen 10 preguntas y 10 segundos por pregunta.
- Puntaje: 5 puntos si responde correctamente antes de los 5 segundos; 3 puntos después; 0 por respuesta incorrecta.
- Las preguntas se mezclan y se recorren sin repetirse hasta agotar el banco disponible en ese navegador/anfitrión.
- Se pueden agregar preguntas propias con respuesta correcta y dificultad. En el juego se generan tres opciones incorrectas a partir del banco de respuestas de esa dificultad.
- Ejecutá el `schema.sql` completo en Supabase para agregar `question_data` y `custom_questions`.
