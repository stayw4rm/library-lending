import type { Book } from '../types/book';

// What the form holds while typing: numbers start as text in an input
export interface BookFormValues {
  title: string;
  author: string;
  genre: string;
  year: string;
  pages: string;
  description: string;
  available: boolean;
}

export type BookFormErrors = Partial<Record<keyof BookFormValues, string>>;

export const GENRES = [
  'Fiction',
  'Dystopian',
  'Romance',
  'Fantasy',
  'History',
  'Science Fiction',
  'Memoir',
  'Horror',
];

export const EMPTY_BOOK_FORM: BookFormValues = {
  title: '',
  author: '',
  genre: '',
  year: '',
  pages: '',
  description: '',
  available: true,
};

const CURRENT_YEAR = new Date().getFullYear();

export function validateBook(values: BookFormValues): BookFormErrors {
  const errors: BookFormErrors = {};

  const title = values.title.trim();
  if (!title) {
    errors.title = 'Title is required.';
  } else if (title.length > 100) {
    errors.title = 'Title must be 100 characters or fewer.';
  }

  const author = values.author.trim();
  if (!author) {
    errors.author = 'Author is required.';
  } else if (author.length < 2) {
    errors.author = 'Author must be at least 2 characters.';
  }

  if (!values.genre) {
    errors.genre = 'Please choose a genre.';
  }

  const year = Number(values.year);
  if (!values.year) {
    errors.year = 'Year is required.';
  } else if (!Number.isInteger(year) || year < 1450 || year > CURRENT_YEAR) {
    errors.year = `Year must be a whole number between 1450 and ${CURRENT_YEAR}.`;
  }

  const pages = Number(values.pages);
  if (!values.pages) {
    errors.pages = 'Number of pages is required.';
  } else if (!Number.isInteger(pages) || pages < 1 || pages > 5000) {
    errors.pages = 'Pages must be a whole number between 1 and 5000.';
  }

  if (values.description.trim().length > 500) {
    errors.description = 'Description must be 500 characters or fewer.';
  }

  return errors;
}

// Turn the typed-in text into a proper Book (minus the id)
export function toBookData(values: BookFormValues): Omit<Book, 'id'> {
  return {
    title: values.title.trim(),
    author: values.author.trim(),
    genre: values.genre,
    year: Number(values.year),
    pages: Number(values.pages),
    description: values.description.trim(),
    available: values.available,
  };
}

// Turn a saved Book back into form text, so the Edit form starts filled in
export function toFormValues(book: Book): BookFormValues {
  return {
    title: book.title,
    author: book.author,
    genre: book.genre,
    year: String(book.year),
    pages: String(book.pages),
    description: book.description,
    available: book.available,
  };
}