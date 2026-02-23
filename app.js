/*
    Título: App
    Nombre: Sergio Pompa Sierra
    Descripción: Fichero de arranque del backend con soporte HTTPS y WebSocket
*/

/* Importado de Bibliotecas */
// Bibliotecas externas
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const WebSocket = require("ws");

// Importar módulos para HTTPS
const https = require("https");
const fs = require("fs");

// Bibliotecas propias
const mongooseDBconnect = require("./api/config/mongodb.config");
const { appLogger } = require("./api/config/winstonLogger.config");
const swaggerUI = require("swagger-ui-express");
const swaggerSpecs = require("./api/docs/swagger.docs");
const { configurarEventosWebSocket } = require("./ws/events");

/* Declaraciones Globales */
// Puerto para API Express
const PORT = process.env.PORT || 3000;
// Puerto para WebSocket (separado)
const WS_PORT = process.env.WS_PORT || 8080;
// Variable para activar/desactivar HTTPS
const USE_HTTPS = process.env.USE_HTTPS === 'true';

/* Ejecución Principal */
// Inicializamos el servidor web Express
const app = express();

// Instalamos las políticas CORS
app.use(cors());
// Middleware para parsear JSON
app.use(express.json());
// Middleware para servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

/* Rutas y Documentación */
// Swagger Documentation: para comprobar https://localhost:3000/api-docs/
app.use(
    "/api-docs",
    swaggerUI.serve,
    swaggerUI.setup(swaggerSpecs)
);

// Ruta para servir el chat WebSocket
app.get('/chat', (req, res) => {
    res.sendFile(path.join(__dirname, 'ws', 'index.html'));
});

// Cargamos las rutas de la API
app.use("/api/v1", require("./api/routes"));

/* Inicializacion del Servidor */
// Solo en producción/desarrollo (no en test)
if (process.env.NODE_ENV !== 'test') {
    // Conectar a MongoDB
    mongooseDBconnect().then(() => {
        // Crear servidor HTTP o HTTPS según configuración
        let server;

        if (USE_HTTPS) {
            // Configuración de certificados SSL autofirmados
            const options = {
                key: fs.readFileSync(path.join(__dirname, "cert", "localhost-key.pem")),
                cert: fs.readFileSync(path.join(__dirname, "cert", "localhost.pem"))
            };

            // Crear servidor HTTPS
            server = https.createServer(options, app);
            // Iniciar servidor HTTPS
            server.listen(PORT, () => {
                appLogger.info(`🔒 Servidor HTTPS escuchando en el puerto ${PORT}`);
                appLogger.info(`   Accede a: https://localhost:${PORT}`);
                appLogger.info(`   Documentación: https://localhost:${PORT}/api-docs`);
                appLogger.info(`   Chat: https://localhost:${PORT}/chat`);
            });
        } else {
            // Crear servidor HTTP normal
            server = app.listen(PORT, () => {
                appLogger.info(`🌐 Servidor HTTP escuchando en el puerto ${PORT}`);
                appLogger.info(`   Accede a: http://localhost:${PORT}`);
                appLogger.info(`   Documentación: http://localhost:${PORT}/api-docs`);
                appLogger.info(`   Chat: http://localhost:${PORT}/chat`);
            });
        }

        // Creación de servidor WebSocket en puerto separado
        const wss = new WebSocket.Server({ port: WS_PORT });

        // Evento de inicialización WebSocket
        wss.on("connection", (ws) => {
            console.log(`✅ Cliente WebSocket conectado`);
            console.log(`   Total de clientes conectados: ${wss.clients.size}`);
        });

        // Configurar eventos del WebSocket (desde events.js)
        configurarEventosWebSocket(wss);

        // Logger WebSocket
        appLogger.info(`💬 Servidor WebSocket escuchando en el puerto ${WS_PORT}`);
    });
} else {
    // En test, solo conectamos a la BD para que las rutas funcionen
    mongooseDBconnect();
}

// Exportamos app para testing
module.exports = app;