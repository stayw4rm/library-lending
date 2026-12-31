Library Lending

A responsive single-page application for browsing and managing a small library catalogue, built with React 19, TypeScript and Vite for 5COSC026W Advanced Client-Side Development.

- Live site: https://stayw4rm.github.io/library-lending/
- Repository: https://github.com/stayw4rm/library-lending


Demo login:

- Username: librarian
- Password: books2026

This is a simulated demo account, not a real password. Visitors can browse books without logging in; adding, editing and deleting books and the dashboard require login.


Setup and installation:

Requirements: Node.js 20 or newer and npm.

    git clone https://github.com/stayw4rm/library-lending.git
    cd library-lending
    npm install


Running the application:

    npm run dev

Then open http://localhost:5173/library-lending/ (the /library-lending/ path matches the GitHub Pages base path).

Other commands:

- npm run build: type-checks with TypeScript and builds the production version into dist/
- npm run preview: serves the built version locally
- npm run lint: runs ESLint
- npm test: runs all tests once (see below)


Running the tests:

    npm test

Tests use Vitest with React Testing Library and jsdom (a simulated browser).

- Configuration: the test section of vite.config.ts (environment: 'jsdom', setupFiles: './src/tests/setup.ts').
- Setup file: src/tests/setup.ts adds the jest-dom matchers (e.g. toBeInTheDocument) and cleans the rendered page after each test.
- Test files: all in src/tests/.

What each test file covers:

- bookValidation.test.ts: book form rules: required fields, year range, valid input, converting text to numbers
- loginValidation.test.ts: login rule: minimum password length
- BookForm.test.tsx: component: error appears after leaving an empty field, submit button disabled when invalid, valid form sends the correct data
- ProtectedRoute.test.tsx: route guard: logged-out users are redirected to login; logged-in users get through
- bookService.test.ts: data layer: books returned from fetch, and a helpful error on a 404 (with fetch mocked)
- bookStore.test.ts: Zustand store: add, delete and update a book


Features:

- React + TypeScript: functional components only, typed props and typed state, no any types.
- Routing (React Router, HashRouter): Home, Books list, Book detail (/books/:id, dynamic), Login, Dashboard, Add book, Edit book (/books/:id/edit) and a Not Found page, all inside a shared Layout.
- Data from JSON: books are read from public/data/books.json with fetch() through a service layer that simulates an API delay.
- Loading, error and empty states: on every page that loads data, with a Try again button on errors.
- CRUD: create, read, update and delete books. Changes appear immediately everywhere, the edit form is pre-filled, and delete asks for confirmation in an accessible dialog.
- Forms and validation: controlled inputs, field-level error messages shown after leaving a field, submit button disabled while invalid, and no alert(). Book form: title required (max 100 chars), author required (min 2 chars), genre required, year a whole number 1450 to the current year, pages a whole number 1 to 5000, description max 500 chars. Login form: username min 3 chars, password min 8 chars.
- Simulated authentication: login with a fake token that expires after 30 minutes, protected routes, automatic logout on expiry, and logout that clears the token and redirects.
- State management: Zustand for global state (books and authentication) and useState for local UI state.
- Responsive design: mobile-first custom CSS, tested at 375 px and 1280 px.
- Accessibility: semantic HTML, labelled inputs, ARIA where needed, visible keyboard focus.
- Extensions: custom hook (useSessionExpiry), token-expiry handling.


Project structure:

- src/components: reusable UI: Layout, BookCard, BookForm, FormField, ConfirmDialog, LoadingState, ErrorMessage, EmptyState, Notice, ProtectedRoute
- src/hooks: useSessionExpiry (automatic logout when the token expires)
- src/pages: one component per route
- src/services: bookService (data requests), authService (simulated login)
- src/store: Zustand stores: bookStore, authStore
- src/tests: Vitest + React Testing Library tests
- src/types: Book, User and AuthSession TypeScript types
- src/utils: validation rules and the shared delay helper
- src/App.tsx: route definitions
- src/main.tsx: entry point (wraps the app in HashRouter)
- src/index.css: all styles
- public/data/books.json: the book data

Reusable components used in two or more places: BookCard, BookForm, FormField, LoadingState, ErrorMessage, EmptyState and Notice.


JSON data structure:

The data lives in public/data/books.json: an array of 12 book objects. Anything in public/ is served as a static file, so the app can request it with fetch() as if it were an API.

Fields in each book:

- id: string, e.g. "4". Unique identifier, used in the URL (/books/4)
- title: string, e.g. "The Hobbit". Book title
- author: string, e.g. "J.R.R. Tolkien". Author's name
- genre: string, e.g. "Fantasy". One of the genres in the form's dropdown
- year: number, e.g. 1937. Year first published
- pages: number, e.g. 310. Number of pages
- available: boolean, e.g. true. true = on the shelf, false = on loan
- description: string, e.g. "Bilbo Baggins leaves...". Short summary

Example record:

    { "id": "4", "title": "The Hobbit", "author": "J.R.R. Tolkien", "genre": "Fantasy", "year": 1937, "pages": 310, "available": true, "description": "Bilbo Baggins leaves his quiet home for an adventure with dwarves and a dragon." }

The matching TypeScript type is Book in src/types/book.ts. The path is defined once in bookService.ts using import.meta.env.BASE_URL, so it works both locally and on GitHub Pages.

Note: GitHub Pages only serves static files, so the app cannot write back to the JSON file. New, edited and deleted books are kept in memory (the Zustand store) and are lost when the page is refreshed. The app tells the user this in the footer and on the add and edit pages.


State management:

- bookStore (Zustand): the list of books, loading status, error, and the actions fetchBooks, addBook, updateBook, deleteBook. Why: books are server state shared by several pages (list, detail, edit, dashboard). Keeping them in one store means a change shows everywhere at once, and the JSON is only fetched once.
- authStore (Zustand + persist): token, user and expiry time, with the actions login and logout. Why: many components need to know whether the user is logged in (nav, route guard, buttons).
- useState (local): form inputs, which fields have been visited, submitting status, whether the delete dialog is open. Why: only one component cares about these, so making them global would add complexity for no benefit.

Add, update and delete pass errors back to the page that called them, so each operation shows its own error message.


Authentication and security limitations:

Authentication is simulated: authService.login checks the demo username and password in the browser and returns a random fake token with a 30-minute expiry. There is no real server or real account.

Token storage choice: the token is stored in sessionStorage (through Zustand's persist middleware). This keeps the user logged in when they refresh the page, but the token is removed when the browser tab is closed, which is safer than localStorage, where it would stay indefinitely.

Security limitations:

- XSS risk: any JavaScript running on the page can read sessionStorage. If an attacker managed to inject a script (cross-site scripting), they could steal the token. Real applications usually store tokens in httpOnly cookies set by a server, which JavaScript cannot read. This is not possible on GitHub Pages because there is no server.
- Client-side checks can be bypassed: the route guard and hidden buttons only control what the interface shows. Anyone can open the developer tools, edit sessionStorage or change the JavaScript. In a real system the server must check the token on every request.
- Visible credentials: the demo username and password are in the client code and shown on the login page. This is acceptable only because they are fake and protect nothing. Real secrets must never be placed in front-end code.
- No real expiry enforcement: the 30-minute expiry is checked in the browser. A real token would be signed and validated by the server.


Routing and GitHub Pages deployment:

- HashRouter: GitHub Pages only knows about one real file (index.html). With normal URLs, refreshing /books/4 would ask the server for a file that doesn't exist and show a 404. HashRouter keeps the route after a # (for example .../library-lending/#/books/4), which is never sent to the server, so every route works on refresh.
- Base path: vite.config.ts sets base: '/library-lending/' to match the repository name, so the built files and the JSON data are found.
- Automatic deployment: .github/workflows/deploy.yml builds the app with GitHub Actions and publishes it to GitHub Pages on every push to main. The dist/ build output is never committed.


Responsive design and accessibility:

- Mobile-first CSS: in src/index.css, with two breakpoints: 640 px (two-column book grid, three dashboard tiles) and 1024 px (three-column book grid). The navigation wraps on small screens, so there is no horizontal scrolling at 375 px.
- Semantic HTML: header, nav, main, footer, section, article, dl/dt/dd, and real button and Link elements (no clickable divs).
- Forms: every input has a label connected with htmlFor. Invalid fields get aria-invalid and aria-describedby pointing at their error message.
- Live messages: loading text uses role="status"; errors use role="alert".
- Delete dialog: the native dialog element moves focus into the dialog and closes with Esc.
- Keyboard: everything works with Tab and Enter, and a high-contrast focus-visible outline shows where focus is.
- Lighthouse (Mobile) accessibility score: Home [__], Books [__]


Screenshots:

Home (laptop):
![Home page](docs/screenshots/home.png)

Books list (laptop):
![Books list](docs/screenshots/books.png)

Books list (mobile, 375 px):
![Books list on mobile](docs/screenshots/books-mobile.png)

Book detail:
![Book detail](docs/screenshots/book-detail.png)

Add book form with validation errors:
![Form errors](docs/screenshots/form-errors.png)

Delete confirmation:
![Delete dialog](docs/screenshots/delete-dialog.png)

Login:
![Login page](docs/screenshots/login.png)

Dashboard:
![Dashboard](docs/screenshots/dashboard.png)


Reflection:

I built Library Lending, a single-page app where anyone can browse a small library catalogue and a librarian with a log-in can add, edit and delete books. This domain was chosen because a book has several kinds of data (text, numbers and true/false), which made it a good fit for CRUD and form validation.

The biggest challenges were small mistakes that had big effects. Pages went blank multiple times because I typed ‘link’ instead of ‘Link’; React treated it as an HTML tag and crashed. I learned to open the browser console to read the error, which named the exact problem. Another time, books would not load and showed “Status 404”. The cause was one missing slash in the Vite base path, which joined the folder name and ‘data’ together into an address that did not exist.

Constructing a React app practically helped me gain a better understanding of how the parts fit together: components receive props, pages read shared data from a Zustand store and a service layer is the only place fetching data. I also learnt when state should be global, such as books and login tokens, and when it should remain local, like form inputs or whether a dialog is open.

With more time, I would add search and filtering, pop-up messages when books are saved, and a real backend so changes aren't lost on refresh.

I used Claude as a tutor throughout. It explained concepts, suggested most of the code, which I typed in and tested myself, helped me debug errors, and helped draft my documentation.

I stored the login token in sessionStorage, so it will survive a refresh but clear if the tab is closed. The weakness is that any script on the page can read it, so a cross-site scripting attack could steal it. Real apps would use httpOnly cookies set by a server, which JavaScript cannot read.


AI tools declaration:

- Used: Claude (Anthropic).
- Purpose: used as a step-by-step tutor to plan the project against the brief, explain React, TypeScript, Zustand, React Router and Vitest concepts, suggest code for each feature, help debug errors (for example import typos, the Vite base path and GitHub Pages setup), and draft this README.
- How much: 70% (I have checked, tested and understand all submitted code and can explain it.)
