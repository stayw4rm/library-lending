import { NavLink, Outlet} from 'react-router';

export default function Layout() {
    return(
        <>
        <header className="site-header">
            <nav aria-label="Main navigation">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/books">books</NavLink>
                <NavLink to="/login">Log in</NavLink>
            </nav>
        </header>
        <main className="site-main">
            <Outlet />
        </main>
        <footer className="site-footer">
            <p>Library lending... Changes are not saved after a page refresh</p>
        </footer>
        </>
    );
}