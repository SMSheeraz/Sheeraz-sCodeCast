# Sheeraz's CodeCast — Next.js website

A responsive multi-page website for Sheeraz's CodeCast, built with Next.js 14, React, TypeScript, Tailwind CSS, and Framer Motion.

## Pages
- `/` Home
- `/about` About the founder
- `/services` Services
- `/projects` Portfolio / featured project
- `/contact` Contact inquiry form (opens the visitor's email app)

## Run locally
1. Install Node.js 18.17+.
2. Extract this project.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Production build
Run `npm run build`, then `npm start`.

## Customize before launch
- Replace the `SC` text mark in `components/navbar.tsx` with your official logo.
- Add your real LinkedIn / social URLs in `components/footer.tsx`.
- Add additional portfolio projects in `app/projects/page.tsx`.
- Contact email is currently set to `sheeraz.codecast@gmail.com`.
- The contact form uses `mailto:` and does not submit to a server. Connect an API route or form provider if you want server-side submissions.
