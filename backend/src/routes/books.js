import express from 'express';
import { books } from '../data.js';
import validateBook from '../middlewares/validateBook.js';

const router = express.Router();

router.get('/books', (req, res) => {
  
  let available = req.query.available;

  const availableBooks = books.filter((b) => {
    return b.available == true;
  });

  const nonAvailableBooks = books.filter((b) => {
    return b.available == false;
  });

  if(available == "true"){
    return res.json(availableBooks);
  }
  else if(available == "false"){
    return res.json(nonAvailableBooks);
  }
  else{
    return res.json(books);
  }
});

router.get('/books/:id', (req, res) => {
  const id = req.params.id;
  let isAvaible = false;
  
  books.forEach((b) => {
    if(b.id == id){
      isAvaible = true;
    }
  })
  
  if(isAvaible){
    const toSend = books.find(book => book.id == id)
    return res.json(toSend);   
  }
  else{
    return res.status(404).json({
      error: "Book not found"
    });  
  }
});

router.post('/books', validateBook,(req, res) => {
  const { title, author } = req.body;

  const newBook = {
    id: Date.now(),
    title,
    author,
    available: true
  }

  books.push(newBook);
  
  return res.status(201).json({
    message: "Book created successfully",
    book: newBook
  });
});

router.put('/books/:id', validateBook, (req, res) => {
  const id = req.params.id;
  const { title, author } = req.body;
  const bookToChange = books.find(book => book.id == id);

  if(bookToChange == undefined){
    return res.status(404).json({
      error: "Book not found"
    });
  }

  bookToChange.title = title;
  bookToChange.author = author;

  return res.json({
    message: "Book updated successfully"
  });
});

router.delete('/books/:id', (req, res) => {
  const id = req.params.id;
  const toBeRemoved = books.findIndex(book => book.id == id);

  if(toBeRemoved == -1){
    return res.status(404).json({
      error: "Book not found"
    });
  }

  books.splice(toBeRemoved, 1);

  return res.json({
    message: "Book deleted successfully"
  });
});

router.post('/books/:id/borrow', (req, res) => {
  const id = req.params.id;
  const toBeBorrowed = books.find(book => book.id == id);

  if(toBeBorrowed == undefined){
    return res.status(404).json({
      error: "Book not found"
    });
  }

  if(toBeBorrowed.available){
    toBeBorrowed.available = false;

    return res.json({
      message: "Book borrowed successfully"
    });
  }
  else{
    return res.json({
      error: "Book already borrowed"
    });
  }
});

router.post('/books/:id/return', (req, res) => {
  const id = req.params.id;
  const toBeReturned = books.find(book => book.id == id);

  if(toBeReturned == undefined){
    return res.json({
      error: "Book not found"
    });
  }

  if(toBeReturned.available){
    return res.json({
      error: "Book already returned"
    })
  }
  else{
    toBeReturned.available = true;
    return res.json({
      message: "Book returned successfully"
    });
  }
});

export default router
