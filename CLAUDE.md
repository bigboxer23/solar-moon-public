# Claude Code Project Guide

## Project Overview

Public marketing and documentation site for Solar Moon Analytics (solarmoonanalytics.com): home page, pricing, docs, about, terms, and privacy pages. It has no authentication or API client; the "Sign up / Sign in" and checkout buttons link out to the app (app.solarmoonanalytics.com, built from `solar-moon-frontend`).

Tooling and conventions mirror `solar-moon-frontend`; when in doubt, match what that repo does.

## Key Technologies

- **TypeScript** in strict mode (including `noUncheckedIndexedAccess`)
- **React 19** with functional components and hooks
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
├── index.tsx           # App entry; imports tailwind.css then index.scss
├── App.tsx             # Routes
├── vite-env.d.ts       # Vite client types and import.meta.env typing
├── components/
│   ├── about/  account/  common/  docs/  home/  nav/  pricing/  tos/
│   └── Footer.tsx
├── assets/             # SVGs and doc screenshots
├── styles/
│   ├── tailwind.css    # Tailwind import, @theme tokens, v3-compat base styles, a few custom rules
│   ├── index.scss      # Global body/font styles
│   └── icons.scss
├── setupTests.ts       # jest-dom matchers, matchMedia / IntersectionObserver mocks
└── __tests__/          # Tests, mirroring src/
```

## Development Commands

```bash
npm start                 # Vite dev server on http://localhost:3000
npm run build             # Type check (tsc), then production build to build/
npm run typecheck         # Type check only (src, tests, and __mocks__)
npm run preview           # Serve the production build

npm test                  # Vitest watch mode
npm run test:run          # Run once
npm run test:coverage     # Run once with coverage (what CI runs)
npx vitest run path/to/file.test.tsx

npm run lint              # ESLint + Stylelint
npm run lint-fix
npx prettier --check .    # CI also checks formatting
```

## TypeScript

- `tsconfig.json` covers `src/` (tests included) and `__mocks__/`; `tsconfig.eslint.json` adds the config files for type-aware linting.
- Define an `interface` for each component's props and annotate the return type (`: ReactElement`).
- No `any` (`@typescript-eslint/no-explicit-any` is an error). Prefer typed queries (`querySelector<HTMLElement>`, `getAllByRole<HTMLImageElement>`) over casts.
- New env vars must be added to `ImportMetaEnv` in `src/vite-env.d.ts`.
- Unused variables and parameters fail the build; prefix intentionally unused ones with `_`.

## Styling

- Theme tokens (brand colors, shadows) are defined in the `@theme` block of `src/styles/tailwind.css`; there is no `tailwind.config.js`.
- Dark mode follows the OS (`prefers-color-scheme`), Tailwind's default; use `dark:` variants.
- Prefer Tailwind's canonical classes over arbitrary values (`max-w-220`, not `max-w-[55rem]`); `eslint-plugin-tailwindcss` enforces this and the class order.
- Don't use the v3 `theme('...')` function in SCSS. Put rules that need theme values in `tailwind.css` and use the CSS variables (`var(--color-brand-primary)`).

## Testing Patterns

- Vitest globals are on (`describe`, `it`, `expect`, `vi`) and typed via `vitest/globals`; no imports are needed for them.
- Type the props of mock components inline (e.g. `{ title: string; content: ReactNode }`); type-only imports are fine inside hoisted `vi.mock` factories.
- Use `vi.mocked(fn)` to get a typed mock of an imported function (see `Docs.test.tsx`).
- After a test has checked an element exists, a non-null assertion is fine (`container.querySelector('main')!`).
- `vi.mock()` factories for default exports must return `{ default: ... }`:

  ```tsx
  vi.mock('../../../components/docs/Step', () => ({
    default: function MockStep({ title }: { title: string }) {
      return <div data-testid='step'>{title}</div>;
    },
  }));
  ```

- `vi.mock('react-router')` with no factory uses `__mocks__/react-router.tsx`. For a partial mock, use an async factory with `await vi.importActual(...)`.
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

- `.github/workflows/prettier.yml` (CI): `npm ci`, tests with coverage, type check, lint, Prettier check, Codecov upload.
- `.github/workflows/deploy.yml`: on push to `master` (or manual dispatch), builds and syncs `build/` to S3.
- `package-lock.json` is committed and CI installs with `npm ci --legacy-peer-deps`; keep the lockfile in sync when changing dependencies.
- Dependabot opens weekly npm and GitHub Actions updates; `auto-merge.yml` enables squash auto-merge on them using the `AUTOMERGE_PAT` Dependabot secret.
