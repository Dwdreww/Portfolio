# Deployment

## Automatic production deploys

The existing GitHub Pages workflow in `.github/workflows/deploy.yml` builds and deploys every push to `main` (and `master`). It installs the locked dependencies with `npm ci`, builds using Node 22, and publishes `dist`.

Production URL: https://dwdreww.github.io/Portfolio/

## Vercel

The application is configured for Vercel with `vercel.json`: Vite, `npm ci`, `npm run build`, and `dist`. The source upload allowlist in `.vercelignore` excludes local skills, tooling, and test captures. No application secrets are required.

Account connection and Git integration are not completed yet. After connecting the Vercel plugin, import `Dwdreww/Portfolio`, use the repository root, and select `main` as the production branch. Vercel's Git integration will then produce a production deployment for each push to `main`, and previews for other branches and pull requests. Confirm a Ready deployment before treating the Vercel URL as live.

## Asset paths

GitHub Pages builds use `/Portfolio/`. Vercel builds use `/`, including when run from GitHub Actions with `VERCEL=1`. Hash-based navigation works on both hosts.

## Local verification

Run `npm ci`, `npm run build`, and `npm run preview`. Review the deployed site after each production deployment.
