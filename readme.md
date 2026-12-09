# Shane D. Oxina’s portfolio

A responsive internship portfolio with a scrapbook-inspired day theme, a twilight theme, and project cards for SAVIRA, TravelBuddy, and Soul Speak.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```

The development server prints the local URL. The production build exports static files to `out/`.

## Project structure

| Path                 | Purpose                                                              |
| -------------------- | -------------------------------------------------------------------- |
| `app/`               | Next.js routes, layout, metadata, and global styles                  |
| `components/`        | Navigation, project cards, and shared UI                             |
| `content/`           | Profile, projects, skills, certifications, education, and experience |
| `public/assets/img/` | Site artwork and project screenshots, served from `/assets/img/`     |
| `public/`            | Public files including the résumé and social preview                 |

## Update the portfolio

- Edit `content/profile.ts` for contact details, social links, and availability.
- Add a project to `content/projects.ts` and put its artwork under `public/assets/img/`. Use the `/assets/img/` URL in the project entry. Link only to visitor-accessible destinations.
- Edit the other files in `content/` for skills, education, certifications, and experience. Use `YYYY-MM` for certification dates. The site sorts credentials by issue month.
- Replace `public/resume.pdf` to update the download. Replace `public/assets/img/violet-blue-cat-loaf.webp` to update the mascot.
- Keep identifying information and real case data out of SAVIRA visuals.

## Deploy on Vercel

Import this repository as a Next.js project in Vercel. Set `SITE_URL` to the final public HTTPS origin in the production environment to enable the absolute social image URL and sitemap entries. Run the default build using `npm run build`. The static export can also be served from `out/` on any static host.
