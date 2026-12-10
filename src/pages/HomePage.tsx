import {Link} from 'react-router';

export default function HomePage() {
    return (
        <section>
            <h1>Library Lending</h1>
            <p>Browse the catalogue and manage book loans.</p>
            <Link to="/books">Browse Books</Link>
        </section>
    );
}