import { describe, expect, it } from 'vitest';
import { EMPTY_BOOK_FORM, toBookData, validateBook } from '../utils/bookValidation';
import type { BookFormValues } from '../utils/bookValidation';

const validBook: BookFormValues = {
  title: 'The Hobbit',
  author: 'J.R.R. Tolkien',
  genre: 'Fantasy',
  year: '1937',
  pages: '310',
  description: 'An adventure.',
  available: true,
};

describe('validateBook', () => {
  it('reports every required field when the form is empty', () => {
    const errors = validateBook(EMPTY_BOOK_FORM);
    expect(errors.title).toBe('Title is required.');
    expect(errors.author).toBe('Author is required.');
    expect(errors.genre).toBe('Please choose a genre.');
    expect(errors.year).toBe('Year is required.');
    expect(errors.pages).toBe('Number of pages is required.');
  });

  it('rejects a year outside the allowed range', () => {
    const errors = validateBook({ ...validBook, year: '1200' });
    expect(errors.year).toMatch(/between 1450/);
  });

  it('returns no errors for a valid book', () => {
    expect(validateBook(validBook)).toEqual({});
  });

  it('turns the typed-in text into numbers when saving', () => {
    expect(toBookData(validBook)).toMatchObject({ year: 1937, pages: 310 });
  });
});