<<<<<<< HEAD
# CGL Desk — SSC CGL Aspirant OS

A multi-page Next.js App Router starter for a focused SSC CGL preparation workspace.

## Pages included
- `/` — Dashboard with daily checklist (saved in browser localStorage)
- `/daily-practice` — Interactive mixed quiz with explanations and score
- `/current-affairs` — Category filters and save-for-revision state
- `/previous-year-questions` — Filter by year/subject and check answers
- `/mock-tests` — Mock-test catalogue and preview state
- `/analytics` — Recharts performance dashboard (sample data)
- `/study-plan` — Add, complete and delete weekly study blocks
- `/resources` — Official/reference resource links

## Requirements
- Node.js 20.9+ recommended
- npm
=======
# SSC CGL Aspirant OS

A multi-page SSC CGL preparation dashboard built with Next.js App Router, React, TypeScript, Tailwind CSS, Lucide icons, and Recharts.

## Features
- Dashboard with daily progress, subject performance, and upcoming tasks
- Daily practice with topic-based questions
- Current affairs reading area (sample/demo content)
- Previous-year question collection (sample/demo content)
- Mock-test overview
- Performance analytics and charts
- Study planner
- Learning resources
>>>>>>> a5b183a3091e42f00fcd851e726aef117e8de79c

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

<<<<<<< HEAD
## Production build
```bash
npm run build
npm start
```

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. Import the repository into Vercel.
3. Framework preset: Next.js. Build command: `npm run build`.
4. Deploy. No environment variables are required for this demo.

## Important implementation notes
This is a front-end MVP foundation with sample content. The current affairs cards, question bank, analytics and mock catalogue contain illustrative/demo data and must not be represented as verified live exam content. Before public launch:
- Create a backend/database (e.g. PostgreSQL + Prisma, Supabase, or Neon).
- Add authentication and user profiles.
- Store question attempts, bookmarks, study plans and mock submissions per user.
- Add a verified editorial pipeline with source URLs, timestamps and human review for current affairs.
- Verify previous-year questions against official papers and ensure licensing/copyright compliance.
- Implement timed full-length mock tests, autosave, server-side scoring and anti-cheating safeguards.
- Add admin CMS, audit trail, rate limiting, privacy policy and terms.
- Keep official exam notices linked to SSC; do not imply SSC endorsement.

## Suggested next architecture step
Use PostgreSQL + Prisma for durable relational data, Auth.js or a managed auth provider for sign-in, and a protected `/admin` area for question and current-affairs publishing. Keep the App Router server-first; add client components only for interactive quiz, filters, charts and checklists.
=======
## Notes
This is a front-end MVP. Question banks, current-affairs content, mock-test sessions, analytics, and study-plan data are demo data. Authentication, database persistence, live current-affairs ingestion, and full timed test evaluation are not connected yet.
>>>>>>> a5b183a3091e42f00fcd851e726aef117e8de79c
