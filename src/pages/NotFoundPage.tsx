import {Link} from 'react-router';

export default function NotFoundPage() {
    return (
        <section>
            <h1>Page not found</h1>
            <p>Sorry, that page doesn't exist.</p>
            <link to="/">Go back home</link>
        </section>
    );
}