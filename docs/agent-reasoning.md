# Agent reasoning

## Why the documentation and CI files were added

The site had no typecheck script, no CI workflow, and no engineering log. The loop needs a recorded baseline, a documentation list, and a red-build rule before later phases can be trusted.

## Why the lint errors were fixed

Phase 7 recorded the lint failures. Phase 8 required the same commands to pass locally. The staff layout used a raw anchor for `/`, `ServiceDetail` kept an unused `copy` value, and the header wrote preference state inside an effect. Those were repaired so CI can pass. Preference state now comes from `useSyncExternalStore`, and the text-size and contrast buttons still update the page.

## Why the homepage application card points at the portal

No official form is published. Sending **अधिकृत अर्ज** to `/services` repeated the certificate card. The state RTS form is the published application path, and the card is marked as an external link.

## Why the water-story disclaimer appears once

Repeating the same disclaimer on every step made the story harder to read. The drawing label now follows the active step, and the disclaimer stays in one place.

## What was rejected

- Inventing a village photograph, phone number, office hours, notice, form, or work.
- Publishing draft records.
- Treating the live Vercel site as updated. It still shows the old hero.
- Deploying. Phase 86 was not approved.
- Committing `content/search-log.json` or `Info search/media`.

## Evidence used

- `git status` and `git log`
- Local route status codes
- Live homepage fetch
- Browser checks at desktop and about 390px
- `npm run typecheck`, `npm run lint`, `npm run build`, and `npm run smoke`
