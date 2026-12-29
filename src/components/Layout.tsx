import { NavLink, Outlet, useNavigate } from 'react-router';
import { useAuthStore } from '../store/authStore';
import { useSessionExpiry } from '../hooks/useSessionExpiry';

export default function Layout() {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  useSessionExpiry();

  function handleLogout() {
    logout();
    navigate('/', { replace: true });
  }

  return (
    <>
      <header className="site-header">
        <nav aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/books">Books</NavLink>
          {token ? (
            <>
              <NavLink to="/dashboard">Dashboard</NavLink>
              <span className="nav-user">Signed in as {user?.displayName}</span>
              <button type="button" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <NavLink to="/login">Log in</NavLink>
          )}
        </nav>
      </header>
      <main className="site-main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>Library Lending · Changes are not saved after a page refresh</p>
      </footer>
    </>
  );
}