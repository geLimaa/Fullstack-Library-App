import { Link } from "react-router-dom";
import "../styles/home.css";

function Home() {
  return (
    <div className="home-container">
      <h1>Library System</h1>

      <p>Organize, borrow and manage your books easily.</p>

      <div className="home-actions">
        <Link to="/books">View Books</Link>
        <Link to="/add-book">Add Book</Link>
      </div>
    </div>
  );
}

export default Home;