import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import type { Book } from '../types/book';
import { useBookStore } from '../store/bookStore';
import BookForm from '../components/BookForm';
import Notice from '../components/Notice';
import { EMPTY_BOOK_FORM } from '../utils/bookValidation';

export default function AddBookPage() {
  const addBook = useBookStore((state) => state.addBook);
  const fetchBooks = useBookStore((state) => state.fetchBooks);
  const navigate = useNavigate();

  // Make sure the original books are loaded first, so a new book is added to them
  useEffect(() => {
    void fetchBooks();
  }, [fetchBooks]);

  async function handleCreate(data: Omit<Book, 'id'>) {
    const newBook = await addBook(data);
    navigate(`/books/${newBook.id}`);
  }

  return (
    <section>
      <Link to="/books">← Back to books</Link>
      <h1>Add a book</h1>
      <Notice>
        Demo app: new books are kept until you refresh or close the page.
      </Notice>
      <BookForm initialValues={EMPTY_BOOK_FORM} submitLabel="Add book" onSubmit={handleCreate} />
    </section>
  );
}