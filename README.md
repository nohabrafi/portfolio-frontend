# rafiscodeforge: my portfolio

My personal portfolio site, built to introduce myself in a more creative way than a PDF résumé, and to serve as a sandbox for practicing things I want to learn.

**Live site: [rafiscodeforge.dev](https://rafiscodeforge.dev)**

![Home page](src/assets/my_projects/portfolio/1.jpg)

> This is a hand-built project that I keep adding to, not a polished product. Some things are deliberately experimental and some are not best practice yet. The interesting parts are listed below.

## What's in it

- **Terminal-style intro**: an animated fake terminal on the home page that "types" out who I am.
- **Journey timeline**: an animated timeline of my path so far.
- **Interactive 3D tech orbit**: on the résumé page, the technologies I've worked with orbit in a Three.js scene you can drag, spin and zoom.
- **Projects overview and detail pages**: projects I worked on professionally and personally, driven by data and translation files.
- **Live commit feed**: a GitHub-styled commit history of this project, powered by my own webhook pipeline (see below) rather than the GitHub API.
- **Three languages**: English, German and Hungarian, with the browser language detected on first visit and the choice remembered.
- **Live app version in the footer**, read from `package.json` at build time.

## Tech stack

| Area | Tools                                                                                               |
| --- |-----------------------------------------------------------------------------------------------------|
| Framework | React 19, React Router 8 (framework mode, SPA build with `ssr: false`)                              |
| Language and build | TypeScript, Vite 8                                                                                  |
| Styling | Tailwind CSS 4, shadcn/ui-style components on Base UI, `class-variance-authority`, `tw-animate-css` |
| Animation and 3D | Three.js, backgrounds adapted from [React Bits](https://reactbits.dev)                              |
| Data fetching | TanStack Query                                                                                      |
| i18n | i18next, react-i18next, i18next-browser-languagedetector                                            |
| Tooling | ESLint, `vite-plugin-svgr`                                                                          |
| CI/CD | GitHub Actions, rsync deployment to my own Linux VPS (nginx)                                        |

## How the commit feed works

The commit feed on the projects page avoids the GitHub API entirely and so has no rate limits.

1. A small webhook receiver on my VPS listens for GitHub `push` events.
2. It normalizes the payload and stores the commits in PostgreSQL.
3. The portfolio backend serves them through a cached endpoint.
4. This frontend fetches that endpoint and renders the commits GitHub-style, separately for the frontend and backend repositories.

For local development I didn't want to depend on a third-party tunnel, so I built a small webhook tunnel myself: a runner on the VPS and a client on my machine that talk over Server-Sent Events and forward live webhook calls to my local backend.

The backend lives in its own repository (add the linka to the backend repo here).

## Deployment

Pushing a version tag (`v*`) triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which:

1. installs dependencies with `npm ci` and builds the site,
2. syncs `build/` to the server with rsync over SSH (host, user, path and key come from encrypted repository secrets),
3. creates a GitHub release with generated release notes.

The release flow is just `npm version <patch|minor|major>` followed by pushing the commit and tag.


## Known rough edges

- `vite.config.ts` contains a small workaround plugin (`forceExitPlugin`) because the SPA build never exits on its own. The `vite-build-hang-fix` branch has the comment that describes what I know so far. The root cause will be investigated there.
- There are no tests
- TypeScript is looser than it should be in some places ( a few `any`s and `//@ts-ignore`s).

## Credits

Animated backgrounds are adapted from [React Bits](https://reactbits.dev). UI primitives follow the [shadcn/ui](https://ui.shadcn.com) approach. Technology and brand logos belong to their respective owners.

## Contact

Rafael Molnar: [LinkedIn](https://linkedin.com/in/rafael-molnar-4b026b449) · [GitHub](https://github.com/nohabrafi) · rafael.molnar@protonmail.com

## License

[MIT](LICENSE)

The MIT license covers the source code. Photos and personal content in public/… are © Rafael Molnar, all rights reserved.