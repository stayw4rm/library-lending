import { useEffect, useState } from 'react';
import type { Book } from '../types/book';
import { getBooks } from '../services/bookService';
import BookCard from '../components/BookCard';
import LoadingState from '../components/LoadingState';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    getBooks()
      .then((data) => {
        if (!ignore) setBooks(data);
      })
      .catch((err: unknown) => {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Something went wrong');
        }
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  function handleRetry() {
    setIsLoading(true);
    setError(null);
    setReloadKey((key) => key + 1);
  }

  return (
    <section>
      <h1>Books</h1>

      {isLoading && <LoadingState message="Loading books…" />}

      {!isLoading && error && <ErrorMessage message={error} onRetry={handleRetry} />}

      {!isLoading && !error && books.length === 0 && (
        <EmptyState title="No books yet" message="Add a book to get started." />
      )}

      {!isLoading && !error && books.length > 0 && (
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