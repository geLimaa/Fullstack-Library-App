import type { Book } from "../types/Book.ts";
import { useNavigate } from "react-router-dom";
import "../styles/bookCard.css";

interface Props {
  book: Book;
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onDelete: (id: number) => void;
}

function BookCard({book, onBorrow, onReturn, onDelete}: Props){

  const navigate = useNavigate();

  return(
    <div className="card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p className={`status ${book.available ? "available" : "borrowed"}`}>
        {book.available ? "Available" : "Borrowed"}
      </p>

      <div className="actions">
        {
          book.available && (
            <button onClick={() => onBorrow(book.id)}>
              Borrow
            </button>
          )
        }

        {
          !book.available && (
            <button onClick={() => onReturn(book.id)}>
              Return
            </button>
          )
        }

        <button onClick={() => onDelete(book.id)}>
          Delete
        </button>

        <button onClick={() => navigate(`/edit-book/${book.id}`)}>
          Edit
        </button>

      </div>
    </div>
  );
}

export default BookCard;