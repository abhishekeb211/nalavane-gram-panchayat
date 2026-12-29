# Agent reasoning

## Why the documentation and CI files were added

The site had no typecheck script, no CI workflow, and no engineering log. The loop needs a recorded baseline, a documentation list, and a red-build rule before later phases can be trusted.

## Why the lint errors were fixed

Phase 7 recorded the lint failures. Phase 8 required the same commands to pass locally. The staff layout used a raw anchor for `/`, `ServiceDetail` kept an unused `copy` value, and the header wrote preference state inside an effect. Those were repaired so CI can pass. Preference state now comes from `useSyncExternalStore`, and the text-size and contrast buttons still update the page.

## Why the homepage application card points at the portal

No official form is published. Sending **अधिकृत अर्ज** to `/services` repeated the certificate card. The state RTS form is the published application path, and the card is marked as an external link.

## Why the water-story disclaimer appears once

Repeating the same disclaimer on every step made the story harder to read. The drawing label now follows the active step, and the disclaimer stays in one place.

## Why the P0/P1 visual re-audit upgrades were chosen

- **Uncropped press cutouts (`.shot-press`)**: browser capture proved `object-cover` sliced all three Marathi newspaper headlines on `/`; `object-fit: contain` on a white bordered card keeps headlines legible while `planting.webp` stays full-bleed.
- **Original vector crest & zero-font-fetch OG image**: replaced the stock Next.js favicon with a plateau/watershed vector crest (avoiding the protected State Emblem of India) and rendered `opengraph-image.tsx` in English because no standalone Devanagari `.ttf` is bundled in the repo or CI runner (preventing tofu boxes).
- **Sourced heritage showcase & balanced Khandoba card**: elevated existing verified facts (18 hamlets, LGD `185977` / PIN `412410`, painted office boards `1915–2010`, 2 awards on the undated page-5 form) and surfaced the Khandoba/Champashashthi context beside the photo without inventing records.
- **Print stylesheet & `office-boards.jpg` full-size link**: lets villagers print clean guidance checklists and zoom into historical board photographs on mobile.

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
