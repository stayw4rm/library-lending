import { afterEach, describe, expect, it, vi } from 'vitest';
import { getBooks } from '../services/bookService';
import type { Book } from '../types/book';

vi.mock('../utils/delay', () => ({ delay: () => Promise.resolve() }));

const sampleBooks: Book[] = [
  {
    id: '1',
    title: 'Test Book',
    author: 'Test Author',
    genre: 'Fiction',
    year: 2000,
    pages: 100,
    available: true,
    description: '',
  },
];

describe('bookService.getBooks', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns the books from the JSON file', async () => {
    const fakeFetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve(sampleBooks),
    });
    vi.stubGlobal('fetch', fakeFetch);

    await expect(getBooks()).resolves.toEqual(sampleBooks);
    expect(fakeFetch).toHaveBeenCalledWith(expect.stringContaining('data/books.json'));
  });

  it('throws a helpful error when the file is missing', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 404, json: () => Promise.resolve(null) }),
    );

    await expect(getBooks()).rejects.toThrow('Could not load books (status 404)');
  });
});