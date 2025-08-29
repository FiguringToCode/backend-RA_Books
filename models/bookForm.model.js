const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    author: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        required: true,
        default: false
    }
},
{
    timestamps: true,
})

const BookForm = mongoose.model('BookForm', bookSchema)

module.exports = BookForm