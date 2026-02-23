/*
    Título: Users Model
    Nombre: Sergio Pompa 
    Descripción: Creamos un módulo para gestionar el modelo de users para MongoDB con Mongoose
*/

/* Importado de Bibliotecas */
// Bibliotecas externas
const mongoose = require("mongoose");

/* Esquema de Libros */
const BooksScheme = new mongoose.Schema(
    {
        tittle: {
                type: String,
                required: true
        },
        writter:{
                type:String,
                required: true
        },
        solds:{
            type: Number,
            unique: false,
            required: true
        },
        year:{
            type: Number,
            unique: false,
            required: true
        },
        deleted:{
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

/* Exportado de modulo */
module.exports = mongoose.model("books", BooksScheme)