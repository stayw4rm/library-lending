import type { Book } from '../types/book';

// One place for the JSON path, so it is never repeated
const BOOKS_URL = `${import.meta.env.BASE_URL}data/books.json`;
const DELAY_MS = 500;

// Pretend the "server" takes a moment to reply
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getBooks(): Promise<Book[]> {
  await delay(DELAY_MS);
  const response = await fetch(BOOKS_URL);
  if (!response.ok) {
    throw new Error(`Could not load books (status ${response.status})`);
  }
  return (await response.json()) as Book[];
}

export async function getBookById(id: string): Promise<Book | undefined> {
  const books = await getBooks();
  return books.find((book) => book.id === id);
}

// Simulated saves: there is no real server, so these just wait and reply
export async function createBook(data: Omit<Book, 'id'>): Promise<Book> {
  await delay(DELAY_MS);
  return { ...data, id: crypto.randomUUID() };
}

export async function updateBook(book: Book): Promise<Book> {
  await delay(DELAY_MS);
  return book;
}

export async function deleteBook(id: string): Promise<string> {
  await delay(DELAY_MS);
  return id;
}