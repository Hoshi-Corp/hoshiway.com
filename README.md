# hoshiway.com

Personal website of Masaru Hoshi. Static, built with Astro.

- `npm install`, then `npm run dev` to work on it and `npm run build` to build into `dist/`
- Articles: Markdown files in `src/content/articles/`. `sections` in each file says where it is listed (`technology`, `martial-arts`, `about`).
- AI tools shown on the Technology page: `src/data/tools.ts`
- Page colours: `field` (blue, red) and `cols` (where the colour starts, of 12) on `Base` in each page
- Family crest: `src/components/Crest.astro` (homepage, About, footer); `public/favicon.svg` uses its fan and sun
- The crest drawing is adapted from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Japanese_Crest_Maru_ni_Hinomaru_Sen.svg) under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- Apps shown on the Technology page: `apps` in `src/pages/technology.astro`, screenshots in `public/projects/`

## Publishing

Cloudflare Workers serves the built `dist/` folder as static files (`wrangler.jsonc`). With the repository connected in Cloudflare, every push to `main` publishes the site.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
