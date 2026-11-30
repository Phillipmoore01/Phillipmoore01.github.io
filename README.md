# Phillipmoore01.github.io

Portfolio site for Phillip Moore, published at https://phillipmoore01.github.io/.

Single-page React + TypeScript app built with Vite. Pushes to `main` are built and deployed to GitHub Pages by `.github/workflows/deploy-pages.yml`; `.github/workflows/ci.yml` runs lint, tests, and a build on every push and pull request.

## Content

Site content lives in `src/data/`:

- `experience.ts`: work history
- `projects.ts`: public GitHub projects
- `skills.ts`: skill groups

## Development

```sh
npm ci
npm run dev      # local dev server
npm run lint
npm run test
npm run build    # production build to dist/
```

## Contact form

The contact form posts to Formspree when `VITE_FORMSPREE_FORM_ID` is set (see `.env.example`). In production it comes from the repository secret of the same name; without it, the site shows an email link instead.
