import { create } from 'zustand';
import type { Book } from '../types/book';
import * as bookService from '../services/bookService';

type Status = 'idle' | 'loading' | 'success' | 'error';

interface BookState {
  books: Book[];
  status: Status;
  error: string | null;
  fetchBooks: () => Promise<void>;
  addBook: (data: Omit<Book, 'id'>) => Promise<Book>;
  updateBook: (book: Book) => Promise<void>;
  deleteBook: (id: string) => Promise<void>;
}

function toMessage(err: unknown): string {
  return err instanceof Error ? err.message : 'Something went wrong';
}

export const useBookStore = create<BookState>()((set, get) => ({
  books: [],
  status: 'idle',
  error: null,

  fetchBooks: async () => {
    const { status } = get();
    // Already loading or loaded: don't fetch again (keeps added/edited books)
    if (status === 'loading' || status === 'success') return;

    set({ status: 'loading', error: null });
    try {
      const books = await bookService.getBooks();
      set({ books, status: 'success' });
    } catch (err) {
      set({ status: 'error', error: toMessage(err) });
    }
  },

  addBook: async (data) => {
    const newBook = await bookService.createBook(data);
    set((state) => ({ books: [...state.books, newBook] }));
    return newBook;
  },

  updateBook: async (book) => {
    const saved = await bookService.updateBook(book);
    set((state) => ({
      books: state.books.map((b) => (b.id === saved.id ? saved : b)),
    }));
  },

  deleteBook: async (id) => {
    await bookService.deleteBook(id);
    set((state) => ({ books: state.books.filter((b) => b.id !== id) }));
  },
}));