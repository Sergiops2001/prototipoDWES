/*
    Título: Books Controller
    Nombre:Sergio Pompa
    Descripción: Creamos el controlador para la ruta de books
*/

/* Importado de Bibliotecas */
const userModel = require("../models/books.model");
const { matchedData } = require("express-validator");
const { handleHTTPError, handleHTTPResponse, INTERNAL_SERVER_ERROR } = require("../utilities/handleResponse.util");
const { hashPassword, comparePassword } = require("../utilities/handlePassword.util");
const { tokenSign } = require("../utilities/handleJWT.util");
const { appLogger } = require("../config/winstonLogger.config");
const booksModel = require("../models/books.model");

/* Codificacion de funciones */

//Obtencion de todos los elementos GET ALL 
const getBooks = async (req, res) => {
    try {
        const data = await booksModel.find({ deleted: false });
        handleHTTPResponse(res, "Se han obtenido de manera exitosa los libros", data);
    } catch (err) {
        appLogger.error(`[Books.controller | getBooks ] ERROR: ${err}`)
        handleHTTPError(res, "No se han podido obtener los libros", INTERNAL_SERVER_ERROR)
    }
}

//Obtención de elemento por ID, GET BY ID
const getBook = async (req, res) => {
    try {
        //Obtenemos el ID de los parámetros validados
        const { id } = matchedData(req);
        const data = await booksModel.findById(id);
        handleHTTPResponse(res, "Se han obtenido correctamente los libros", data);
    }
    catch (err) {
        appLogger.error(`[Book.controller | getBook] ERROR: ${err}`);
        handleHTTPError(res, "No se ha podido obtener correctamente los libros", INTERNAL_SERVER_ERROR);
    }
}

//Creación de elemento , CREATE
const createBook = async (req, res) => {
    try {
        //Obtenemos los datos del body validado
        const body = matchedData(req);

        const data = await booksModel.create(body);
        handleHTTPResponse(res, "Se han creado correctamente los libros", data);
    }
    catch (err) {
        appLogger.error(`[Book.controller | createBook] ERROR: ${err}`);
        handleHTTPError(res, "No se ha podido crear correctamente los libros", INTERNAL_SERVER_ERROR);
    }
}

//Modificación de elemento , UPDATE
const updateBook = async (req, res) => {
    try {
        //Obtebemos los datos del usuario a modificar validados
        const { id, ...body } = matchedData(req);
        //Tratamos de realizar la actualización en la base de datos
        const data = await booksModel.findByIdAndUpdate(id, body, { new: true });
        handleHTTPResponse(res, "Se han actualizado correctamente los libros", data);
    }
    catch (err) {
        appLogger.error(`[Book.controller | updateBook] ERROR: ${err}`);
        handleHTTPError(res, "No se ha podido actualizar correctamente los libros", INTERNAL_SERVER_ERROR);
    }
}

//Borrado de elemento, DELETE
const deleteBook = async (req, res) => {
    try {
        //Obtenemos los daros del usuario a borrar validados
        const { id } = matchedData(req);
        //Tratamos de realizar el borrado en la base de datos
        const data = await booksModel.deleteOne({ _id: id }, { deleted: true }, { new: true });
        handleHTTPResponse(res, "Se han borrado correctamente los libros", data);
    }
    catch (err) {
        appLogger.error(`[Book.controller | deleteBook] ERROR: ${err}`);
        handleHTTPError(res, "No se ha podido borrar correctamente los libros", INTERNAL_SERVER_ERROR);
    }
}

/* Exportado de modulo */
module.exports = {
    getBooks,
    getBook,
    createBook,
    updateBook,
    deleteBook
}