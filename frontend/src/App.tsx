import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.tsx";
import Books from "./pages/Books.tsx";
import Home from "./pages/Home.tsx";
import AddBook from "./pages/AddBook.tsx";
import EditBook from "./pages/EditBook.tsx";

function App() {
  return(          
    <BrowserRouter>
      <Navbar />

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/books" element={<Books />}/>
          <Route path="/add-book" element={<AddBook />}/>
          <Route path="/edit-book/:id" element={<EditBook />}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App
