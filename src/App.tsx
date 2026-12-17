import { Route, Routes } from 'react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import BooksPage from './pages/BooksPage';
import NotFoundPage from './pages/NotFoundPage';
import BookDetailPage from './pages/BookDetailPage';
import AddBookPage from './pages/AddBookPage';
import EditBookPage from './pages/EditBookPage';
import LoginPage from './pages/LoginPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="books" element={<BooksPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="books/:id" element={<BookDetailPage/>}/>
        <Route path="books/new" element={<AddBookPage />} />
        <Route path="books/:id/edit" element={<EditBookPage />} />
        <Route path="login" element={<LoginPage />} />
      </Route>
    </Routes>
  );
}