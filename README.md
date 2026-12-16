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

## Qué incluye esta primera entrega
- Pantalla inicial y diseño adaptable a celular.
- Crear sala y generar código.
- Ingresar como jugador con alias.
- Sala de espera y lista de participantes en tiempo real.
- 20 preguntas con cuatro opciones.
- Temporizador, envío de respuestas y tabla de posiciones básica.

## Importante: estado de prototipo
Esta es una primera base funcional para conectar y probar el flujo. Antes de abrirla al público hay que reforzar la seguridad del backend: actualmente las políticas SQL son permisivas y la puntuación se calcula desde el cliente anfitrión. También falta sincronizar el cronómetro y el avance de preguntas con una autoridad de servidor, validar duplicados y probar concurrencia. No uses datos personales ni contraseñas en esta versión.
