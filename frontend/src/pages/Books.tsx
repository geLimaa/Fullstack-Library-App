import { useState, useEffect } from "react";
import type { Book } from "../types/Book.ts";
import { API_URL } from "../services/api.ts";
import BookCard from "../components/BookCard.tsx";
import * as booksService from "../services/booksService.ts";

function Books(){

  const[books, setBooks] = useState<Book[]>([]);

  async function fetchBooks(){
    const data = await booksService.getBooks();
    setBooks(data)
  }

  useEffect(() => {
    fetchBooks();
  }, []);

  console.log(books);

  async function borrowBook(id: number){
    await booksService.borrowBook(id);  
    await fetchBooks();
  }

  async function returnBook(id: number){
    await booksService.returnBook(id);
    await fetchBooks();
  }

  async function deleteBook(id: number){
    await booksService.deleteBook(id);
    await fetchBooks();
  }

  return(
    <div className="container">
      <div className="books-grid">
      {
        books.map((b) => (
          <BookCard 
          key={b.id} 
          book={b} 
          onBorrow={borrowBook} 
          onReturn={returnBook} 
          onDelete={deleteBook} 
          />
        ))
      }
      </div>
    </div>
  );
}

export default Books;