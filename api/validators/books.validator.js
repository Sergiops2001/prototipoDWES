//Importando bibliotecas 
//Bibliotecas externas 
const { check } = require("express-validator");

//Bibliotecas propias 
const { validateResults } = require("../utilities/handleValidator.util");

//Codificacion de funciones 
// Validador de creacion de image
const validateCreateBook = [
    check("tittle").exists().isString().withMessage("El titulo es obligatorio"),
    check("writter").exists().isString().withMessage("El autor es obligatorio"),
    check("solds").exists().isNumeric().withMessage("Las ventas son obligatorias"),
    check("year").exists().isNumeric().withMessage("La fecha es obligatoria"),
    (req, res, next) => {
        return validateResults(req, res, next)
    }
]
//Validador de actualizacion de image
const validateUpdateBook = [
    check("id").exists().isMongoId().withMessage("El id es obligatorio"),
    check("tittle").exists().isString().withMessage("El titulo es obligatorio"),
    check("writter").exists().isString().withMessage("El autor es obligatorio"),
    check("solds").exists().isNumeric().withMessage("Las ventas son obligatorias"),
    check("year").exists().isNumeric().withMessage("La fecha es obligatoria"),
    (req, res, next) => {
        return validateResults(req, res, next)
    }
]
//Validador de get image by id
const validateGetBookById = [
    check("id").exists().isMongoId().withMessage("El id es obligatorio"),
    (req, res, next) => {
        return validateResults(req, res, next)
    }
]
//Validador de delete image by id
const validateDeleteBookById = [
    check("id").exists().isMongoId().withMessage("El id es obligatorio"),
    (req, res, next) => {
        return validateResults(req, res, next)
    }
]

//Exportando modulo
module.exports = {
    validateCreateBook,
    validateUpdateBook,
    validateGetBookById,
    validateDeleteBookById,
}
