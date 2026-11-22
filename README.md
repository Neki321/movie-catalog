# Movie Catalog

A movie search and browsing app: find films by title or genre, sort results, and open a details page with similar movies.

> Work in progress. Built step by step as a learning project, with a clean commit history.

## Tech stack

- React 19 + TypeScript
- Vite
- ESLint + Prettier

Planned: Redux Toolkit, React Router, CSS Modules, Vitest + React Testing Library, Cypress.

## Getting started

Requirements: Node.js 20.19+ (or 22+) and Git.

```bash
git clone https://github.com/Neki321/movie-catalog.git
cd movie-catalog
npm install
npm run dev
```

The app opens at http://localhost:5173.

## Scripts

| Command                | Description                         |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Start the dev server                |
| `npm run build`        | Type-check and build for production |
| `npm run preview`      | Preview the production build        |
| `npm run lint`         | Run ESLint                          |
| `npm run format`       | Format the code with Prettier       |
| `npm run format:check` | Check formatting without changes    |

## Branching

GitFlow-style: `main` (stable), `develop` (integration), `feature/*` (one per task, merged through pull requests).
Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/).

## Roadmap

- [x] Project setup (Vite, React, TypeScript, linting, formatting)
- [ ] Styling, state management, test setup, dev/prod configuration
- [ ] UI components, error boundary, smart/dumb split
- [ ] Unit and end-to-end tests
- [ ] Data fetching and store
- [ ] Routing: search, film page, 404
- [ ] SEO, CI and deployment to GitHub Pages
