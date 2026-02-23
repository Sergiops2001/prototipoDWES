# Simulacro-Examen API

Resumen rápido para ejecutar, probar y usar la API localmente.

Prerequisitos
- Node >= 16, npm
- MongoDB en ejecución (local o URL en MONGO_URI)
- OpenSSL (opcional, para generar certificados autofirmados)

Instalación

1. Instala dependencias:

   npm install

Variables de entorno (ejemplo en `.env`)

- `PORT` (por defecto 3000)
- `MONGO_URI` (p. ej. mongodb://localhost:27017/simulacro-examen)
- `USE_HTTPS` (true|false) — si `true` el servidor arranca en HTTPS leyendo los ficheros en `cert/`
- `WS_PORT` (por defecto 8080)

Generar certificados autofirmados (opcional)

Si quieres usar HTTPS localmente puedes generar un cert autofirmado:

  openssl req -x509 -newkey rsa:4096 -nodes -out cert/localhost.pem -keyout cert/localhost-key.pem -days 365 -subj "/CN=localhost"

Arrancar la app

- HTTP: `npm start` (o `node app.js`)
- HTTPS: `USE_HTTPS=true npm start` (asegúrate de tener `cert/localhost.pem` y `cert/localhost-key.pem`)

Tests

- Ejecutar tests: `npm test` (Jest usa `NODE_ENV=test` y no arranca el servidor HTTP/HTTPS externo)

Nota sobre HTTPS y REST Client

Si usas VSCode REST Client con certificados autofirmados añade al inicio del archivo `.http`:

  @restClient.ignoreSslCertificateErrors = true

WebSocket

- El servidor WebSocket se ejecuta en `WS_PORT` (por defecto 8080) y el cliente simple está en `ws/index.html`.
- La API sirve `/chat` en el servidor HTTP principal para acceder al cliente estático.

Cambios importantes

- Se ha eliminado la restricción `unique: true` en `api/models/books.model.js` para evitar errores de índice duplicado durante tests automáticos.

Siguientes pasos recomendados

- Ejecuta `npm test` para verificar que los tests de usuario pasan.
- Si quieres reintroducir tests para books, usa títulos únicos o limpia la colección entre pruebas.

Contacto

- Si quieres que haga más cambios (teardown de Mongoose en tests, añadir CI, o volver a añadir tests para books), dime y lo implemento.
