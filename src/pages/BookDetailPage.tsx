import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { useBookStore } from '../store/bookStore';
import LoadingState from '../components/LoadingState';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';
import { useAuthStore } from '../store/authStore';

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const book = useBookStore((state) => state.books.find((b) => b.id === id));
  const status = useBookStore((state) => state.status);
  const error = useBookStore((state) => state.error);
  const fetchBooks = useBookStore((state) => state.fetchBooks);
  const deleteBook = useBookStore((state) => state.deleteBook);
  const navigate = useNavigate();
  const token = useAuthStore((state) => state.token);

  // Local state: only this page cares whether its dialog is open
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    void fetchBooks();
  }, [fetchBooks]);

  async function handleDelete() {
    if (!book) return;
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await deleteBook(book.id);
      navigate('/books');
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Could not delete the book.');
      setIsDeleting(false);
      setIsDeleteOpen(false);
    }
  }

  return (
    <section>
      <Link to="/books">← Back to books</Link>

      {(status === 'idle' || status === 'loading') && <LoadingState message="Loading book…" />}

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

          {deleteError && <ErrorMessage message={deleteError} />}

          {token && (
            <>
          <div className="detail-actions">
            <Link to={`/books/${book.id}/edit`}>Edit</Link>
            <button type="button" onClick={() => setIsDeleteOpen(true)}>
              Delete
            </button>
          </div>

          <ConfirmDialog
            isOpen={isDeleteOpen}
            title="Delete this book?"
            message={`"${book.title}" will be removed from the catalogue.`}
            confirmLabel="Delete"
            isBusy={isDeleting}
            onConfirm={handleDelete}
            onCancel={() => setIsDeleteOpen(false)}
          />
          </>
        )}
        </article>
      )}
    </section>
  );
}