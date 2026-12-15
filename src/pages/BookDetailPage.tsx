import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { useBookStore } from '../store/bookStore';
import LoadingState from '../components/LoadingState';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const book = useBookStore((state) => state.books.find((b) => b.id === id));
  const status = useBookStore((state) => state.status);
  const error = useBookStore((state) => state.error);
  const fetchBooks = useBookStore((state) => state.fetchBooks);

  useEffect(() => {
    void fetchBooks();
  }, [fetchBooks]);

  return (
    <section>
      <Link to="/books">← Back to books</Link>

      {(status === 'idle' || status === 'loading') && (
        <LoadingState message="Loading book…" />
      )}

      {status === 'error' && (
        <ErrorMessage message={error ?? 'Something went wrong'} onRetry={fetchBooks} />
      )}

      {status === 'success' && !book && (
        <EmptyState title="Book not found" message="We couldn't find a book with that ID." />
      )}

      {status === 'success' && book && (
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