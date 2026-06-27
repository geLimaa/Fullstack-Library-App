import { API_URL } from "./api";

export async function getBooks() {
  const res = await fetch(`${API_URL}/books`);
  return res.json();
}

export async function borrowBook(id: number) {
  return fetch(`${API_URL}/books/${id}/borrow`, {
    method: "POST",
  });
}

export async function returnBook(id: number) {
  return fetch(`${API_URL}/books/${id}/return`, {
    method: "POST",
  });
}

export async function deleteBook(id: number) {
  return fetch(`${API_URL}/books/${id}`, {
    method: "DELETE",
  });
}