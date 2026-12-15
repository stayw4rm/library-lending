import { useState } from 'react';
import type { ChangeEvent, FocusEvent, FormEvent } from 'react';
import type { Book } from '../types/book';
import FormField from './FormField';
import ErrorMessage from './ErrorMessage';
import { GENRES, toBookData, validateBook } from '../utils/bookValidation';
import type { BookFormValues } from '../utils/bookValidation';

interface BookFormProps {
  initialValues: BookFormValues;
  submitLabel: string;
  onSubmit: (data: Omit<Book, 'id'>) => Promise<void>;
}

type Field = keyof BookFormValues;
type TextField = Exclude<Field, 'available'>;
type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export default function BookForm({ initialValues, submitLabel, onSubmit }: BookFormProps) {
  const [values, setValues] = useState<BookFormValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const errors = validateBook(values);
  const isValid = Object.keys(errors).length === 0;

  // Only show a field's error after the user has left that field
  function errorFor(field: Field): string | undefined {
    return touched[field] ? errors[field] : undefined;
  }

  function handleChange(event: ChangeEvent<FieldElement>) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(event: FocusEvent<FieldElement>) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function handleAvailableChange(event: ChangeEvent<HTMLInputElement>) {
    const { checked } = event.target;
    setValues((prev) => ({ ...prev, available: checked }));
  }

  // The props every text box needs, in one place
  function inputProps(field: TextField) {
    const error = errorFor(field);
    return {
      id: field,
      name: field,
      value: values[field],
      onChange: handleChange,
      onBlur: handleBlur,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `${field}-error` : undefined,
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ title: true, author: true, genre: true, year: true, pages: true, description: true });
    if (!isValid) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit(toBookData(values));
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Could not save the book. Please try again.');
      setIsSubmitting(false);
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit} noValidate>
      {submitError && <ErrorMessage message={submitError} />}

      <FormField id="title" label="Title" error={errorFor('title')}>
        <input type="text" {...inputProps('title')} />
      </FormField>

      <FormField id="author" label="Author" error={errorFor('author')}>
        <input type="text" {...inputProps('author')} />
      </FormField>

      <FormField id="genre" label="Genre" error={errorFor('genre')}>
        <select {...inputProps('genre')}>
          <option value="">Choose a genre</option>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="year" label="Year published" error={errorFor('year')}>
        <input type="number" inputMode="numeric" {...inputProps('year')} />
      </FormField>

      <FormField id="pages" label="Pages" error={errorFor('pages')}>
        <input type="number" inputMode="numeric" {...inputProps('pages')} />
      </FormField>

      <FormField id="description" label="Description (optional)" error={errorFor('description')}>
        <textarea rows={4} {...inputProps('description')} />
      </FormField>

      <div className="form-check">
        <input
          id="available"
          name="available"
          type="checkbox"
          checked={values.available}
          onChange={handleAvailableChange}
        />
        <label htmlFor="available">Available to borrow</label>
      </div>

      {!isValid && <p className="form-hint">Fill in all required fields to enable the button.</p>}

      <button type="submit" disabled={!isValid || isSubmitting}>
        {isSubmitting ? 'Saving…' : submitLabel}
      </button>
    </form>
  );
}