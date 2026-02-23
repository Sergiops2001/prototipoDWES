/* Importado de Bibliotecas */
const swagger = require("swagger-jsdoc");

/* Opciones de Swagger */
const options = {
    definition: {
        openapi: "3.0.3",
        info: {
            title: "API de Pruebas DWES",
            version: "0.1.0",
            description:
                "This is a CRUD API application made with Express and documented with Swagger to learn API development.",
            license: {
                name: "MIT",
                url: "https://spdx.org/licenses/MIT.html",
            },
            contact: {
                name: "Sergio Pompa Sierra",
                url: "URL de contacto",
                email: "email",
            },
        },
        servers: [
            {
                url: "http://localhost:3000",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer"
                },
            },
            schemas: {
                user: {
                    type: "object",
                    required: ["name", "age", "email", "password", "role"],
                    properties: {
                        name: {
                            type: "string",
                            example: "Firstname Lastname"
                        },
                        age: {
                            type: "number",
                            example: 25
                        },
                        email: {
                            type: "string",
                            example: "user@gmail.com"
                        },
                        password: {
                            type: "string"
                        },
                        role: {
                            type: "string",
                            example: "user"
                        }
                    }
                },
                books: {
                    type: "object",
                    required: ["title", "writter", "solds", "year"],
                    properties: {
                        title: {
                            type: "string",
                            example: "Track Name"
                        },
                        writter: {
                            type: "string",
                            example: "Album Name"
                        },
                        solds: {
                            type: "number",
                            example: "url_track.jpg"
                        },
                        year: {
                            type: "number",
                            example: 2020
                        },
                        deleted: {
                            type: "boolean",
                            example: false
                        }
                    }
                }
            },
        },
    },
    apis: ["./api/routes/*.js"],
};

/* Exportado de Módulo */
module.exports = swagger(options);
