# Claude Code Project Guide

## Project Overview

Public marketing and documentation site for Solar Moon Analytics (solarmoonanalytics.com): home page, pricing, docs, about, terms, and privacy pages. It has no authentication or API client; the "Sign up / Sign in" and checkout buttons link out to the app (app.solarmoonanalytics.com, built from `solar-moon-frontend`).

Tooling and conventions mirror `solar-moon-frontend`; when in doubt, match what that repo does.

## Key Technologies

- **React 19** with functional components and hooks (plain JavaScript / JSX)
- **React Router v8** (import from `react-router`; `react-router-dom` is discontinued)
- **Vite** for development and build
- **Tailwind CSS v4** (CSS-first config in `src/styles/tailwind.css`, built via `@tailwindcss/postcss`)
- **Vitest + React Testing Library** for testing
- **ESLint 9 + Prettier + Stylelint** for code quality

## Project Structure

```
__mocks__/              # Package mocks used by vi.mock('<package>') (must live at the repo root)
index.html              # Vite entry HTML
src/
├── index.jsx           # App entry; imports tailwind.css then index.scss
├── App.jsx             # Routes
├── components/
│   ├── about/  account/  common/  docs/  home/  nav/  pricing/  tos/
│   └── Footer.jsx
├── assets/             # SVGs and doc screenshots
├── styles/
│   ├── tailwind.css    # Tailwind import, @theme tokens, v3-compat base styles, a few custom rules
│   ├── index.scss      # Global body/font styles
│   └── icons.scss
├── setupTests.js       # jest-dom matchers, matchMedia / IntersectionObserver mocks
└── __tests__/          # Tests, mirroring src/
```

## Development Commands

```bash
npm start                 # Vite dev server on http://localhost:3000
npm run build             # Production build to build/
npm run preview           # Serve the production build

npm test                  # Vitest watch mode
npm run test:run          # Run once
npm run test:coverage     # Run once with coverage (what CI runs)
npx vitest run path/to/file.test.jsx

npm run lint              # ESLint + Stylelint
npm run lint-fix
npx prettier --check .    # CI also checks formatting
```

## Styling

- Theme tokens (brand colors, shadows) are defined in the `@theme` block of `src/styles/tailwind.css`; there is no `tailwind.config.js`.
- Dark mode follows the OS (`prefers-color-scheme`), Tailwind's default; use `dark:` variants.
- Prefer Tailwind's canonical classes over arbitrary values (`max-w-220`, not `max-w-[55rem]`); `eslint-plugin-tailwindcss` enforces this and the class order.
- Don't use the v3 `theme('...')` function in SCSS. Put rules that need theme values in `tailwind.css` and use the CSS variables (`var(--color-brand-primary)`).

## Testing Patterns

- Vitest globals are on (`describe`, `it`, `expect`, `vi`); no imports are needed for them.
- `vi.mock()` factories for default exports must return `{ default: ... }`:

  ```jsx
  vi.mock('../../../components/docs/Step', () => ({
    default: function MockStep({ title }) {
      return <div data-testid='step'>{title}</div>;
    },
  }));
  ```

- `vi.mock('react-router')` with no factory uses `__mocks__/react-router.js`. For a partial mock, use an async factory with `await vi.importActual(...)`.
- `vi.mock()` calls are hoisted; factories can't reference variables from the test file.
- `waitFor` hangs while fake timers are enabled. After `vi.runAllTimers()` inside `act()`, assert synchronously.
- To fake the current date, use `vi.useFakeTimers({ toFake: ['Date'] })` with `vi.setSystemTime(...)`, then `vi.useRealTimers()`.
- Many tests assert on Tailwind class names, so renaming classes in a component means updating its tests.
- Use array destructuring instead of index access (`const [, second] = screen.getAllByRole('navigation')`); `prefer-destructuring` is enforced.

## Code Style Guidelines

- Functional components with hooks; prefer `const`.
- Template literals instead of string concatenation (`prefer-template`).
- No nested ternaries.
- Imports sorted by `simple-import-sort`; JSX props sorted (`react/jsx-sort-props`).
- Single quotes everywhere, including JSX attributes (see `.prettierrc`).

## CI / Deployment

- `.github/workflows/prettier.yml` (CI): `npm ci`, tests with coverage, lint, Prettier check, Codecov upload.
- `.github/workflows/deploy.yml`: on push to `master` (or manual dispatch), builds and syncs `build/` to S3.
- `package-lock.json` is committed and CI installs with `npm ci --legacy-peer-deps`; keep the lockfile in sync when changing dependencies.
- Dependabot opens weekly npm and GitHub Actions updates; `auto-merge.yml` enables squash auto-merge on them using the `AUTOMERGE_PAT` Dependabot secret.
