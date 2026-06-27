import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_URL } from "../services/api.ts";
import type { Book } from "../types/Book.ts";
import "../styles/form.css";

function EditBook(){

  const {id} = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState<Book | null>(null);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/books/${id}`).then((res) => {
      return res.json()
    }).then((data: Book) => {
      setBook(data);
      setTitle(data.title);
      setAuthor(data.author);
    });
  },[id]);

  async function handleUpdate(e: React.FormEvent){
    e.preventDefault();

    await fetch(`${API_URL}/books/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title,
        author
      })
    });

    navigate('/books');
  }

  if(!book){ return <p>Loading...</p>; }

  return(
    <div className="container edit-layout">
      <div className="book-preview">
        <h3>Current Book</h3>
        <p><b>Title:</b> {book.title}</p>
        <p><b>Author:</b> {book.author}</p>
        <p>
          <span className={`status-pill ${book.available ? "available" : "borrowed"}`}>
            {book.available ? "Available" : "Borrowed"}
          </span>
        </p>
      </div>

      <form className="form-container" onSubmit={handleUpdate}>
        <input
          value={title}
          placeholder="New Title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          value={author}
          placeholder="New Author"
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button>Save</button>
      </form>
    </div>
  );
}

export default EditBook;