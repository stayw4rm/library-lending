import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import type { Book } from '../types/book';
import { useBookStore } from '../store/bookStore';
import BookForm from '../components/BookForm';
import Notice from '../components/Notice';
import LoadingState from '../components/LoadingState';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import { toFormValues } from '../utils/bookValidation';

export default function EditBookPage() {
  const { id } = useParams<{ id: string }>();
  const book = useBookStore((state) => state.books.find((b) => b.id === id));
  const status = useBookStore((state) => state.status);
  const error = useBookStore((state) => state.error);
  const fetchBooks = useBookStore((state) => state.fetchBooks);
  const updateBook = useBookStore((state) => state.updateBook);
  const navigate = useNavigate();

  useEffect(() => {
    void fetchBooks();
  }, [fetchBooks]);

  async function handleUpdate(data: Omit<Book, 'id'>) {
    if (!book) return;
    await updateBook({ ...data, id: book.id });
    navigate(`/books/${book.id}`);
  }

  return (
    <section>
      <Link to={id ? `/books/${id}` : '/books'}>← Back to book</Link>
      <h1>Edit book</h1>

      {(status === 'idle' || status === 'loading') && <LoadingState message="Loading book…" />}

      {status === 'error' && (
        <ErrorMessage message={error ?? 'Something went wrong'} onRetry={fetchBooks} />
      )}

      {status === 'success' && !book && (
        <EmptyState title="Book not found" message="We couldn't find a book with that ID." />
      )}

      {status === 'success' && book && (
        <>
          <Notice>Demo app: changes are kept until you refresh or close the page.</Notice>
          <BookForm
            initialValues={toFormValues(book)}
            submitLabel="Save changes"
            onSubmit={handleUpdate}
          />
        </>
      )}
    </section>
  );
}