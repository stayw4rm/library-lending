import { useState } from 'react';
import type { ChangeEvent, FocusEvent, FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router';
import { useAuthStore } from '../store/authStore';
import FormField from '../components/FormField';
import ErrorMessage from '../components/ErrorMessage';
import Notice from '../components/Notice';
import { validateLogin } from '../utils/loginValidation';
import type { LoginFormValues } from '../utils/loginValidation';

type Field = keyof LoginFormValues;

export default function LoginPage() {
  const token = useAuthStore((state) => state.token);
  const login = useAuthStore((state) => state.login);
  const location = useLocation();

  // Where to go after logging in: the page they were trying to visit, or Books
  const from = (location.state as { from?: string } | null)?.from ?? '/dashboard';

  const [values, setValues] = useState<LoginFormValues>({ username: '', password: '' });
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const errors = validateLogin(values);
  const isValid = Object.keys(errors).length === 0;

  // Already logged in (or just logged in): go on to the next page
  if (token) {
    return <Navigate to={from} replace />;
  }

  function errorFor(field: Field): string | undefined {
    return touched[field] ? errors[field] : undefined;
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ username: true, password: true });
    if (!isValid) return;

    setIsSubmitting(true);
    setLoginError(null);
    try {
      await login(values.username, values.password);
      // No navigate needed: the token is now set, so the line above redirects
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed. Please try again.');
      setIsSubmitting(false);
    }
  }

  return (
    <section>
      <h1>Log in</h1>
      <Notice>
        Demo login: username <strong>librarian</strong>, password <strong>books2026</strong>. This
        is not a real account.
      </Notice>

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        {loginError && <ErrorMessage message={loginError} />}

        <FormField id="username" label="Username" error={errorFor('username')}>
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            value={values.username}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errorFor('username') ? true : undefined}
            aria-describedby={errorFor('username') ? 'username-error' : undefined}
          />
        </FormField>

        <FormField id="password" label="Password" error={errorFor('password')}>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errorFor('password') ? true : undefined}
            aria-describedby={errorFor('password') ? 'password-error' : undefined}
          />
        </FormField>

        <button type="submit" disabled={!isValid || isSubmitting}>
          {isSubmitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>
    </section>
  );
}