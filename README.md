# Skillpath Next.js Landing Page

A working Next.js version of the Skillpath landing page assignment.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## What is included

- Hero, live courses section, and footer.
- Live data from `https://syncsphere-hiv6.onrender.com`.
- GET-only Next.js proxy routes to avoid browser CORS issues.
- Loading skeletons, retryable error state, zero-results state, and working state.
- Country pricing fallback: if country lookup fails but courses load, USD is shown with a note.
- Correct paise/cents conversion.
- Search, sort by price, and refundable badge.
- Responsive grid: 3 columns desktop, 2 tablet, 1 mobile.

## Main files

- `src/app/page.tsx`
- `src/components/courses/CoursesSection.tsx`
- `src/app/api/course-data/route.ts`
- `src/app/api/country-code/route.ts`
