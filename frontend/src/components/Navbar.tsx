import { Link } from "react-router-dom";
import "../styles/navbar.css"

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/books">Books</Link>
      <Link to="/add-book">Add</Link>
    </nav>
  );
}

export default Navbar;