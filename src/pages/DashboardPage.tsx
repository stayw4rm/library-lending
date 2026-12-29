import { useEffect } from 'react';
import { Link } from 'react-router';
import { useAuthStore } from '../store/authStore';
import { useBookStore } from '../store/bookStore';
import BookCard from '../components/BookCard';
import LoadingState from '../components/LoadingState';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const books = useBookStore((state) => state.books);
  const status = useBookStore((state) => state.status);
  const error = useBookStore((state) => state.error);
  const fetchBooks = useBookStore((state) => state.fetchBooks);

  useEffect(() => {
    void fetchBooks();
  }, [fetchBooks]);

  const onLoan = books.filter((book) => !book.available);

  return (
    <section>
      <h1>Dashboard</h1>
      <p>Welcome back, {user?.displayName ?? 'librarian'}.</p>
      <Link to="/books/new">+ Add a book</Link>

      {(status === 'idle' || status === 'loading') && <LoadingState message="Loading books…" />}

      {status === 'error' && (
        <ErrorMessage message={error ?? 'Something went wrong'} onRetry={fetchBooks} />
      )}

      {status === 'success' && (
        <>
          <h2>Summary</h2>
          <ul className="stats">
            <li>
              <strong>{books.length}</strong> books in total
            </li>
            <li>
              <strong>{books.length - onLoan.length}</strong> available
            </li>
            <li>
              <strong>{onLoan.length}</strong> on loan
            </li>
          </ul>

          <h2>Books on loan</h2>
          {onLoan.length === 0 ? (
            <EmptyState title="No books on loan" message="Every book is on the shelf." />
          ) : (
            <ul className="book-list">
              {onLoan.map((book) => (
                <li key={book.id}>
                  <BookCard book={book} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}