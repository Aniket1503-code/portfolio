# Aniket Dabade · ERP Consulting Portfolio

Next.js 16 (static export) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide · React Flow.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Where to edit content

All copy lives in **`lib/content.ts`**: profile links, roles, modules, processes, case studies, skills.
Every module and process carries an `evidence` level:

- `implemented`: delivered in client work (from the resume)
- `hands-on`: used directly as a supporting capability
- `conceptual`: shown for process understanding only, labelled on the site

To promote a module (e.g. Project or HR) once confirmed, change its `evidence` and `experience` text.

- **GitHub link**: set `profile.github` (hidden while empty).
- **Resume**: replace `public/Aniket_Dabade_Resume.pdf`.
- **Templates**: `public/templates/` (generic, no client data).

## Contact form

Works with zero setup: without an endpoint it opens the visitor's email app with the message pre-filled.
To receive submissions directly, create a free form at Formspree (or Web3Forms / Getform) and build with:

```bash
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/<your-id> npm run build
```

The form POSTs JSON `{ name, email, reason, message }` and includes a honeypot field against spam.

## Deploy

- **GitHub Pages**: `.github/workflows/deploy.yml` is ready. Set Pages source to "GitHub Actions" and adjust `NEXT_PUBLIC_BASE_PATH`
  (`/portfolio` for `aniket1503-code.github.io/portfolio`, empty for a root user site).
- **Vercel / Netlify**: import the repo; build command `npm run build`, output directory `out`.

## Structure

```
app/            layout (SEO metadata, JSON-LD), page, global styles
components/     one component per section + shared ui.tsx
lib/content.ts  all site content
public/         resume PDF, templates, favicon
```
