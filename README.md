# Next App

## Live Site

[https://kishansainidev08.github.io/nextapp/](https://kishansainidev08.github.io/nextapp/)

## GitHub Pages Export

- `next.config.ts` uses `output: "export"` for static output.
- `basePath: "/nextapp"` matches the GitHub Pages project URL.
- Run `npm run export` to cleanly rebuild, rename `out/` to `docs/`, and create `docs/.nojekyll`.
- Deploy the contents of `docs/` with GitHub Pages.
- In GitHub, choose **Settings > Pages**, set **Source** to **Deploy from a branch**, select the branch containing `docs/`, and set the folder to `/docs`.
- Keep the repository name `nextapp`; if renamed, update `basePath` to match.

## Commands

```bash
npm run dev     # Start the local development server
npm run build   # Create a static export in out/
npm run export  # Clean, build, and prepare docs/ for GitHub Pages
npm run lint    # Run ESLint
```

## Local Development

```bash
npm run dev
```

Open [http://localhost:3000/nextapp/](http://localhost:3000/nextapp/). If port 3000 is busy, use the port printed by Next.js.
