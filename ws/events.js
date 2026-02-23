/*
    Título: WebSocket Events
    Nombre: Sergio Pompa Sierra
    Descripción: Manejo de eventos WebSocket para chat
*/

/**
 * Configurar todos los eventos del WebSocket Server
 * @param {WebSocket.Server} wss - Servidor WebSocket
 */
function configurarEventosWebSocket(wss) {
    let usuariosConectados = 0;

    wss.on("connection", (ws) => {
        usuariosConectados++;
        console.log(`✅ Cliente WebSocket conectado. Total de usuarios: ${usuariosConectados}`);

        // Enviar bienvenida al cliente
        ws.send(JSON.stringify({
            tipo: 'bienvenida',
            mensaje: 'Bienvenido al chat',
            usuariosConectados
        }));

        // Notificar a todos sobre el nuevo usuario
        wss.clients.forEach((client) => {
            if (client.readyState === 1) {
                client.send(JSON.stringify({
                    tipo: 'usuarios',
                    usuariosConectados
                }));
            }
        });

        // Evento: Recibir mensaje del cliente
        ws.on("message", (data) => {
            try {
                const mensaje = JSON.parse(data);
                console.log(`📩 Mensaje recibido:`, mensaje);

                // Broadcast a todos los clientes
                wss.clients.forEach((client) => {
                    if (client.readyState === 1) {
                        client.send(JSON.stringify({
                            tipo: 'mensaje',
                            datos: mensaje,
                            timestamp: new Date().toISOString()
                        }));
                    }
                });
            } catch (error) {
                // Si no es JSON, tratarlo como texto
                console.log(`📩 Mensaje de texto recibido: ${data}`);
                wss.clients.forEach((client) => {
                    if (client.readyState === 1) {
                        client.send(JSON.stringify({
                            tipo: 'mensaje',
                            datos: { texto: data },
                            timestamp: new Date().toISOString()
                        }));
                    }
                });
            }
        });

        // Evento: Cliente desconectado
        ws.on("close", () => {
            usuariosConectados--;
            console.log(`❌ Cliente desconectado. Total de usuarios: ${usuariosConectados}`);

            // Notificar a todos sobre la desconexión
            wss.clients.forEach((client) => {
                if (client.readyState === 1) {
                    client.send(JSON.stringify({
                        tipo: 'usuarios',
                        usuariosConectados
                    }));
                }
            });
        });

        // Evento: Error
        ws.on("error", (error) => {
            console.error(`⚠️ Error en WebSocket: ${error.message}`);
        });
    });
}

module.exports = {
    configurarEventosWebSocket
}; 