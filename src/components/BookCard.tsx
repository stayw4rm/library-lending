import { Link } from 'react-router';
import type { Book } from '../types/book';

interface BookCardProps {
    book: Book;
}

export default function BookCard({book}: BookCardProps) {
    return (
        <article className="book-card">
            <h2>
                <Link to={`/books/${book.id}`}>{book.title}</Link>
            </h2>
            <p>
                {book.author} . {book.year}
            </p>
            <p>{book.genre}</p>
            <p>{book.available ? 'Available' : 'On loan'}</p>
        </article>
    );
}