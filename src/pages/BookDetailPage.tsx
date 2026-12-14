import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import type { Book } from '../types/book';
import { getBookById } from '../services/bookService';
import LoadingState from '../components/LoadingState';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<Book | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!id) return;
    let ignore = false;

    getBookById(id)
      .then((data) => {
        if (!ignore) setBook(data);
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
  }, [id, reloadKey]);

  function handleRetry() {
    setIsLoading(true);
    setError(null);
    setReloadKey((key) => key + 1);
  }

  return (
    <section>
      <Link to="/books">← Back to books</Link>

      {isLoading && <LoadingState message="Loading book…" />}

      {!isLoading && error && <ErrorMessage message={error} onRetry={handleRetry} />}

      {!isLoading && !error && !book && (
        <EmptyState title="Book not found" message="We couldn't find a book with that ID." />
      )}

      {!isLoading && !error && book && (
        <article>
          <h1>{book.title}</h1>
          <dl>
            <dt>Author</dt>
            <dd>{book.author}</dd>
            <dt>Genre</dt>
            <dd>{book.genre}</dd>
            <dt>Published</dt>
            <dd>{book.year}</dd>
            <dt>Pages</dt>
            <dd>{book.pages}</dd>
            <dt>Status</dt>
            <dd>{book.available ? 'Available' : 'On loan'}</dd>
          </dl>
          <p>{book.description}</p>
        </article>
      )}
    </section>
  );
}