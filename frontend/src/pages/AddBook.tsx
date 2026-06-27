import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../services/api.ts";
import "../styles/form.css";


function AddBook(){

  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");


  async function handleSubmit(e: React.FormEvent){
    e.preventDefault();

    await fetch(`${API_URL}/books`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title,
        author
      }),
    });
    
    setTitle("");
    setAuthor("");

    navigate('/books')
  }

  return(
    <div className="container">
      <form className="form-container" onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button>
          Create
        </button>
      </form>
    </div>
  );
}

export default AddBook;