# Shane D. Oxina’s portfolio

A responsive internship portfolio with a scrapbook-inspired day theme, a twilight theme, and case studies for SAVIRA, TravelBuddy, and Soul Speak.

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

## Update the portfolio

- Edit `content/profile.ts` for contact details, social links, and availability.
- Add a project to `content/projects.ts` and put its artwork under `public/art/`. To add a case study, set `caseStudy: true` and create a matching `content/work/<slug>.mdx` file. Link only to visitor-accessible destinations.
- Edit the other files in `content/` for skills, education, certifications, experience, and current activities. Use `YYYY-MM` for certification dates. The site sorts credentials by issue month.
- Replace `public/resume.pdf` to update the download. Replace the original SVG artwork in `public/art/` to change the mascot and decorative art.
- Case study notes marked `TODO` stay in the source. Keep identifying information and real case data out of SAVIRA visuals.

## Deploy on Vercel

Import this repository as a Next.js project in Vercel. Set `SITE_URL` to the final public HTTPS origin in the production environment to enable the absolute social image URL and sitemap entries. Run the default build using `npm run build`. The static export can also be served from `out/` on any static host.
