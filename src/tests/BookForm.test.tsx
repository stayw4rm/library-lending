import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookForm from '../components/BookForm';
import { EMPTY_BOOK_FORM } from '../utils/bookValidation';

describe('BookForm', () => {
  it('shows an error after leaving the title empty and keeps the button disabled', async () => {
    const user = userEvent.setup();
    render(<BookForm initialValues={EMPTY_BOOK_FORM} submitLabel="Add book" onSubmit={vi.fn()} />);

    await user.click(screen.getByLabelText('Title'));
    await user.tab(); // leave the box

    expect(screen.getByText('Title is required.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add book' })).toBeDisabled();
  });

  it('sends the finished book to onSubmit when every field is valid', async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn().mockResolvedValue(undefined);
    render(
      <BookForm initialValues={EMPTY_BOOK_FORM} submitLabel="Add book" onSubmit={handleSubmit} />,
    );

    await user.type(screen.getByLabelText('Title'), 'Dune');
    await user.type(screen.getByLabelText('Author'), 'Frank Herbert');
    await user.selectOptions(screen.getByLabelText('Genre'), 'Science Fiction');
    await user.type(screen.getByLabelText('Year published'), '1965');
    await user.type(screen.getByLabelText('Pages'), '412');
    await user.click(screen.getByRole('button', { name: 'Add book' }));

    expect(handleSubmit).toHaveBeenCalledWith({
      title: 'Dune',
      author: 'Frank Herbert',
      genre: 'Science Fiction',
      year: 1965,
      pages: 412,
      description: '',
      available: true,
    });
  });
});