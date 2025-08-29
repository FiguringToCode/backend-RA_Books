const { initializeDatabase } = require('./db/db.connect')
const BookForm = require('./models/bookForm.model')

const express = require('express')
const app = express()
app.use(express.json())

initializeDatabase()


const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));



const createBooks = async (newBook) => {
    try {
        const books = new BookForm(newBook)
        const saveBook = await books.save()
        return saveBook

    } catch (error) {
        throw error
    }
}

app.post('/books', async (req, res) => {
    try {
        console.log(req.body)
        const savedBook = await createBooks(req.body)
        res.status(201).json({message: "Book added successfully.", book: savedBook}) 

    } catch (error) {
        res.status(500).json({error: error.message })
    }
})



const getAllBooks = async () => {
    try {
        const allBooks = await BookForm.find()
        return allBooks

    } catch (error) {
        throw error
    }
}

app.get('/books', async (req, res) => {
    try {
        const books = await getAllBooks()
        books.length != 0 ? res.json(books) : res.status(404).json({error: 'Books Not Found.'})

    } catch (error) {
        res.status(500).json({error: "Failed to fetch books."})
    }
})



const getBookByTitle = async (bookTitle) => {
    try {
        const bookByTitle = await BookForm.find({title: bookTitle})
        return bookByTitle        

    } catch (error) {
        throw error
    }
}

app.get('/books/:title', async (req, res) => {
    try {
        const books = await getBookByTitle(req.params.title)
        books.length != 0 ? res.json(books) : res.status(404).json({error: 'Book not found.'})

    } catch (error) {
        res.status(500).json({error: 'Failed to get books by title.'. error.message})
    }
})



const getBookByAuthor = async (bookAuthor) => {
    try {
        const bookByAuthor = await BookForm.find({author: bookAuthor})
        return bookByAuthor

    } catch (error) {
        throw error
    }
}

app.get('/books/authorName/:author', async (req, res) => {
    try {
        const books = await getBookByAuthor(req.params.author)
        books.length != 0 ? res.json(books) : res.status(404).json({error: 'Book not found.'})

    } catch (error) {
        res.status(500).json({error: error.message})
    }
})



const updateBookData = async (bookTitle, dataToUpdate) => {
    try {
        const bookToUpdate = await BookForm.findOneAndUpdate({title: bookTitle}, dataToUpdate, {new: true})
        return bookToUpdate

    } catch (error) {
        throw error
    }
}

app.post('/books/updatedBook/:title', async (req, res) => {
    try {
        const updatedBook = await updateBookData(req.params.title, req.body)
        updatedBook ? res.json('This book data is updated : ', updatedBook) : res.status(404).json({error: 'Book not found'})

    } catch (error) {
        res.status(500).json({error: error.message})
    }
})



const deleteBookById = async (bookId) => {
    try {
        const bookToDelete = await BookForm.findByIdAndDelete(bookId)
        return bookToDelete

    } catch (error) {
        throw error
    }
}

app.delete('/books/deleteBook/:bookId', async (req, res) => {
    try {
        console.log(req.params.bookId)
        const deletedBook = await deleteBookById(req.params.bookId)
        deletedBook ? res.status(200).json({message: "Book deleted successfully."}) : res.status(404).json({error: "Book not found"})

    } catch (error) {
        res.status(500).json({error: error.message})
    }
})




const PORT=process.env.MONGODB
app.listen(PORT, () => {
    console.log('Server connected to port ', PORT)
})
