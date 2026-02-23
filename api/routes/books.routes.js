/*
    Título: Book Route
    Nombre: Sergio Pompa
    Descripción: Declaración de las rutas de book
*/

/* Importado de Bibliotecas */
// Bibliotecas externas
const express = require("express");

// Bibliotecas propias
const {
    getBooks,
    getBook,
    createBook,
    updateBook,
    deleteBook
} = require("../controllers/books.controller");

// Importacion de los validadores
const { validateCreateBook, validateUpdateBook, validateGetBookById, validateDeleteBookById } = require("../validators/books.validator");

//Importacion de middleware
const { authMiddleware } = require("../middlewares/sesion.middleware");

/* Declaraciones Constantes */
const router = express.Router();

/* Definición de Rutas */
// obtener libros
/**
 * @openapi
 * /books:
 *  get:
 *    tags:
 *      - Books
 *    summary: Get all books
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/book'
 *    responses:
 *      201:
 *        description: Books obteined succesfully 
 *      400:
 *        description: Bad request
 *      500:
 *        description: Internal server error
 */
router.get("/", getBooks);

// obtener libro por id
/**
 * @openapi
 * /books/{id}:
 *  get:
 *    tags:
 *      - Books
 *    summary: Get book by ID
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/book'
 *    responses:
 *      201:
 *        description: Book retrieved successfully
 *      400:
 *        description: Bad request
 *      500:
 *        description: Internal server error
 */
router.get("/:id", validateGetBookById, getBook);

// crear libros
/**
 * @openapi
 * /books/{id}:
 *  post:
 *    tags:
 *      - Books
 *    summary: Create a new book
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/book'
 *    responses:
 *      201:
 *        description: Book created successfully
 *      400:
 *        description: Bad request
 *      500:
 *        description: Internal server error
 */
router.post("/", authMiddleware, validateCreateBook, createBook);

// actualizar libros
/**
 * @openapi
 * /api/v1/books/{id}:
 *  put:
 *    tags:
 *      - Books
 *    summary: Update book by ID
 *    description: Updates a specific book by their ID (requires authentication)
 *    security:
 *      - bearerAuth: []
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        schema:
 *          type: string
 *        description: Book ID
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            $ref: '#/components/schemas/book'
 *    responses:
 *      200:
 *        description: Book updated successfully
 *      400:
 *        description: Bad request - Invalid ID format
 *      401:
 *        description: Unauthorized - Invalid or missing token
 *      404:
 *        description: Book not found
 *      500:
 *        description: Internal server error
 */
router.put("/:id", authMiddleware, validateUpdateBook, updateBook);

// eliminar libro
/**
 * @openapi
 * /api/v1/books/{id}:
 *  delete:
 *    tags:
 *      - Books
 *    summary: Delete book
 *    description: Deletes a book account (requires authentication)
 *    security:
 *      - bearerAuth: []
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        schema: 
 *          type: string
 *        description: Book ID
 *    responses:
 *      200:
 *        description: Book deleted successfully
 *      400:
 *        description: Bad request - Invalid ID format
 *      401:
 *        description: Unauthorized - Invalid or missing token
 *      404:
 *        description: Book not found
 *      500:
 *        description: Internal server error
 */
router.delete("/:id", authMiddleware, validateDeleteBookById, deleteBook);


/* Exportado de Módulo */
module.exports = router;
