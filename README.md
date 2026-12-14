# Movie Catalog

A movie search and browsing app: find films by title or genre, sort them by release date or rating, and open a film page with similar movies. Movie data comes from [TMDB](https://www.themoviedb.org/).

**Live demo:** https://neki321.github.io/movie-catalog/

> Built step by step as a learning project, with a clean commit history.

## Features

- Search by title or genre, starting while you type
- Pick a genre from a list or click a genre on any movie
- Sort by rating (the number of votes counts too) or by release date
- Film page with TMDB recommendations
- The search is kept in the address, so it can be shared or reloaded
- Page titles, Open Graph tags and movie structured data

## Tech stack

- React 19 + TypeScript, Vite
- Redux Toolkit
- React Router
- CSS Modules
- Vitest + React Testing Library, Cypress
- ESLint + Prettier

## Getting started

Requirements: Node.js 22.22+ and Git.

```bash
git clone https://github.com/Neki321/movie-catalog.git
cd movie-catalog
npm install
```

Create a `.env.local` file in the project root with your TMDB **API Read Access Token** (free, from [TMDB API settings](https://www.themoviedb.org/settings/api)):

```
VITE_TMDB_TOKEN=your_token
```

Then start the app:

```bash
npm run dev
```

It opens at http://localhost:5173.

## Routes

| Address                   | Page                      |
| ------------------------- | ------------------------- |
| `/`                       | Search with empty results |
| `/search/:query`          | Search results            |
| `/search/:query?by=genre` | Search results by genre   |
| `/film/:id`               | Film details with similar |
| anything else             | 404 page                  |

## Scripts

| Command                 | Description                                |
| ----------------------- | ------------------------------------------ |
| `npm run dev`           | Start the dev server                       |
| `npm run build`         | Type-check and build for production        |
| `npm run build:dev`     | Type-check and build in development mode   |
| `npm run preview`       | Preview the production build               |
| `npm run lint`          | Run ESLint                                 |
| `npm run format`        | Format the code with Prettier              |
| `npm run format:check`  | Check formatting without changes           |
| `npm test`              | Run unit tests                             |
| `npm run test:watch`    | Run unit tests in watch mode               |
| `npm run test:coverage` | Run unit tests with a coverage report      |
| `npm run cypress:open`  | Open Cypress (start the dev server first)  |
| `npm run cypress:run`   | Run e2e tests (start the dev server first) |

End-to-end tests use mocked TMDB responses, so they do not need a token or internet access to TMDB.

## CI and deployment

GitHub Actions check formatting, lint, unit tests with coverage, the build and the e2e tests on every pull request.

A push to `main` publishes the site to GitHub Pages. The token comes from the `VITE_TMDB_TOKEN` repository secret. It ends up in the built files, as in any app without a backend.

## Branching

GitFlow-style: `main` (stable), `develop` (integration), `feature/*` (one per piece of work, merged through pull requests).
Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/).

## Roadmap

- [x] Project setup (Vite, React, TypeScript, linting, formatting)
- [x] Styling, state management, test setup, dev/prod configuration
- [x] UI components, error boundary, smart/dumb split
- [x] Unit and end-to-end tests
- [x] Data fetching and store
- [x] Routing: search, film page, 404
- [x] Improvements, SEO, CI and deployment to GitHub Pages
