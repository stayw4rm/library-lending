import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useBookStore } from '../store/bookStore';

vi.mock('../utils/delay', () => ({ delay: () => Promise.resolve() }));

const newBookData = {
  title: 'Dune',
  author: 'Frank Herbert',
  genre: 'Science Fiction',
  year: 1965,
  pages: 412,
  available: true,
  description: '',
};

describe('useBookStore', () => {
  beforeEach(() => {
    useBookStore.setState({ books: [], status: 'success', error: null });
  });

  it('adds a book and then deletes it', async () => {
    const added = await useBookStore.getState().addBook(newBookData);
    expect(useBookStore.getState().books).toHaveLength(1);
    expect(useBookStore.getState().books[0].title).toBe('Dune');

    await useBookStore.getState().deleteBook(added.id);
    expect(useBookStore.getState().books).toHaveLength(0);
  });

  it('updates a book without adding a new one', async () => {
    const added = await useBookStore.getState().addBook(newBookData);
    await useBookStore.getState().updateBook({ ...added, title: 'Dune (2nd edition)' });

    const { books } = useBookStore.getState();
    expect(books).toHaveLength(1);
    expect(books[0].title).toBe('Dune (2nd edition)');
  });
});