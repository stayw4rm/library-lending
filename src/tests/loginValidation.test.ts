import { describe, expect, it } from 'vitest';
import { validateLogin } from '../utils/loginValidation';

describe('validateLogin', () => {
  it('requires a password of at least 8 characters', () => {
    const errors = validateLogin({ username: 'librarian', password: 'short' });
    expect(errors.password).toBe('Password must be at least 8 characters.');
    expect(errors.username).toBeUndefined();
  });
});