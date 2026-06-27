# Library Project

A full-stack application for managing a simple book library. It allows creating, listing, updating, deleting, borrowing and returning books.

---

## Tech Stack

### Frontend
- React
- TypeScript
- React Router
- Fetch API
- CSS (modular)

### Backend
- Node.js
- Express

---

## Features

- List all books
- Add new book
- Edit book information
- Delete book
- Borrow and return books
- Filter books by availability (backend query support)

---

## Project Structure

backend/
  src/
    routes/
    middlewares/
    data.js
    server.js

frontend/
  src/
    components/
    pages/
    services/
    styles/
    types/

---

## How to run

### Backend

cd backend  
npm install  
npm run dev  

Backend runs on: http://localhost:3000 (or configured port)

---

### Frontend

cd frontend  
npm install  
npm run dev  

Frontend runs on: http://localhost:5173

---

## API Endpoints

### Books

- GET /books → list all books  
- GET /books/:id → get book by id  
- POST /books → create book  
- PUT /books/:id → update book  
- DELETE /books/:id → delete book  
- POST /books/:id/borrow → borrow book  
- POST /books/:id/return → return book  

---

## Notes

- Frontend and backend run separately  
- CORS must be enabled on backend  
- Data is stored in-memory (no database)

---

## Status

Completed project for learning purposes (React + Node fundamentals, CRUD, routing, and separation of concerns).