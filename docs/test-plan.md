# Test plan

## Commands

- Typecheck: `npm run typecheck`. Pass means exit code 0.
- Lint: `npm run lint`. Pass means no errors.
- Build: `npm run build`. Pass means exit code 0.
- Smoke: `npm run smoke` while `http://localhost:3000` is running. Pass means the listed routes return the expected status.

## Browser checks

- Homepage, English homepage, services, birth certificate, and water story load.
- The homepage illustration caption says the drawing is not a photograph.
- Certificate and official-application cards lead to different destinations.
- Draft notices, forms, and works stay off the public lists.
- Phone and office hours stay unpublished.

## Latest results

- Typecheck: passed.
- Lint: passed after the CI repairs.
- Build: passed on Next.js 16.5.2.
- Smoke: `/`, `/en`, `/services`, `/services/birth-certificate`, `/village/story`, `/notices`, `/works`, `/contact`, and `/search?q=birth` returned 200. The missing URL returned 404.
- Browser: desktop and about 390px checks passed for the main citizen pages.

## Earlier lint baseline

Recorded before the CI fix:

- `app/staff/layout.tsx`: `<a href="/">` should be `Link`.
- `components/records.tsx`: unused `copy` in `ServiceDetail`.
- `components/site-header.tsx`: `setState` inside `useLayoutEffect`.
