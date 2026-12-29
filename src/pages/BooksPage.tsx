import { useEffect } from 'react';
import { useBookStore } from '../store/bookStore';
import BookCard from '../components/BookCard';
import LoadingState from '../components/LoadingState';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import { Link } from 'react-router';
import { useAuthStore } from '../store/authStore';

export default function BooksPage() {
  const books = useBookStore((state) => state.books);
  const status = useBookStore((state) => state.status);
  const error = useBookStore((state) => state.error);
  const fetchBooks = useBookStore((state) => state.fetchBooks);
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    void fetchBooks();
  }, [fetchBooks]);

  return (
    <section>
      <h1>Books</h1>
      {token && <Link to="/books/new">+ Add a book</Link>}

      {(status === 'idle' || status === 'loading') && (
        <LoadingState message="Loading books…" />
      )}

      {status === 'error' && (
        <ErrorMessage message={error ?? 'Something went wrong'} onRetry={fetchBooks} />
      )}

      {status === 'success' && books.length === 0 && (
        <EmptyState title="No books yet" message="Add a book to get started." />
      )}

      {status === 'success' && books.length > 0 && (
        <ul className="book-list">
          {books.map((book) => (
            <li key={book.id}>
              <BookCard book={book} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}