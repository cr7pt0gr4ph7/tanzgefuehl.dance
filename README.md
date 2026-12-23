# tanzgefuehl.dance

The website of Tanzgefühl, built with [Astro](https://astro.build) and TypeScript.

```bash
npm install
npm run dev      # Start a local development server
npm run build    # Type-check, and build the site into dist/
npm run preview  # Serve the built site locally
```

- `src/pages/`: The pages of the website. Directories starting with an underscore are not published.
- `src/data/`: Site settings, teachers, and redirects from former page locations.
- `src/styles/`: Sass styles, based on Bootstrap.
- `public/`: Images, fonts and other files that are published unchanged.

Pull requests are type-checked and built, but not deployed.
Every push to `main` is deployed to GitHub Pages.
