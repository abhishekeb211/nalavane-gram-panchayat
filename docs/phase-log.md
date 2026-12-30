# Phase log

Last passed phase: 90
Last local commits: `90490d5`, `8f949b0`, `47d6597`
Local URL: `http://localhost:3000`
Live URL: `https://nalavane-gram-panchayat.vercel.app`

## Phases 1–10

### Phase 1 — Baseline snapshot
- Tasks: recorded branch `master`, commit `fd3664a`, uncommitted homepage and water-story files, local and live URLs.
- Test: `git status` and `git log -3`.
- Gate: passed.

### Phase 2 — Route inventory
- Tasks: listed public routes from `app/(public)`.
- Test: local routes returned 200; missing URL returned 404.
- Docs: [routes.md](routes.md).
- Gate: passed.

### Phase 3 — Live versus local
- Tasks: fetched the live homepage.
- Test: live hero is still `पाण्याने बदललेलं नळवणे`. Local hero is `आपलं नळवणे, आपला अभिमान`.
- Gate: passed. Finding F1 stays open.

### Phase 4 — Documentation skeleton
- Tasks: created the docs files listed in [README.md](README.md).
- Test: every listed file exists.
- Gate: passed.

### Phase 5 — Content rules
- Tasks: documented draft, published, sample, and approver rules from `lib/content.ts`.
- Test: public notices, works, and forms hide drafts.
- Docs: [content-rules.md](content-rules.md).
- Gate: passed.

### Phase 6 — Typecheck command
- Tasks: added `npm run typecheck`.
- Test: `npm run typecheck` exited 0.
- Gate: passed.

### Phase 7 — Lint command
- Tasks: ran `npm run lint` and recorded the baseline errors.
- Test: lint exited 1 with 2 errors and 1 warning.
- Gate: passed as a recorded baseline. Fixes waited for the CI gate.

### Phase 8 — CI workflow
- Tasks: added `.github/workflows/ci.yml`. Fixed the lint errors so the same commands can pass.
- Files: `app/staff/layout.tsx`, `components/records.tsx`, `components/site-header.tsx`.
- Test: typecheck and lint passed locally.
- Gate: passed.

### Phase 9 — CI failure rule
- Tasks: documented that a failed typecheck, lint, or build blocks the next phase.
- Test: the workflow runs those three commands after `npm ci`.
- Gate: passed.

### Phase 10 — Local browser baseline
- Tasks: checked `/`, `/en`, `/services`, `/services/birth-certificate`, and `/village/story`.
- Test: pages loaded. Homepage caption `चित्रण, छायाचित्र नाही` was present on desktop and at about 390px.
- Gate: passed.

## Phases 11–20

### Phase 11 — Re-read the uncommitted diff
- Tasks: confirmed the applications card points at the state portal and the water-story disclaimer appears once.
- Gate: passed.

### Phase 12 — Certificate card
- Tasks: kept `दाखल्यासाठी अर्ज` linked to `/services`.
- Test: click opened `/services`.
- Gate: passed.

### Phase 13 — Portal card
- Tasks: kept `अधिकृत अर्ज` linked to `SITE.portal` and marked it external.
- Test: href is the Aaple Sarkar RTS form.
- Gate: passed.

### Phase 14 — Phone first screen
- Tasks: kept service labels visible at about 390px.
- Test: mobile homepage showed the four service cards.
- Gate: passed.

### Phase 15 — Illustration label
- Tasks: kept `चित्रण, छायाचित्र नाही` and the drawing.
- Gate: passed.

### Phase 16 — Water-story stage
- Tasks: confirmed the drawing label changes with the active step.
- Test: scrolling to a later step changed `data-stage` from `plateau` to `groundwater`.
- Gate: passed.

### Phase 17 — Gallery restraint
- Tasks: kept Junnar town and the taluka map off the homepage gallery.
- Test: homepage HTML has no `junnar-city` or `junnar-tehsil`.
- Gate: passed.

### Phase 18 — Regression fix
- Tasks: no failure from phases 11–17 needed a further code fix.
- Gate: passed.

### Phase 19 — Commit the site fixes
- Tasks: commit the homepage, water-story, and CSS fixes with the wave docs.
- Commit: `90490d5`
- Gate: passed.

### Phase 20 — Wave audit
- Tasks: re-checked the live URL.
- Test: live homepage still shows the old hero.
- Gate: passed. F1 stays open.

## Phases 21–35

### Phase 21 — Services list
- Test: `/services` lists the catalog services and shows symbols on the illustrated services.
- Note: the catalog also includes `इतर सेवा`.
- Gate: passed.

### Phase 22 — Birth certificate
- Test: documents, Rs 20, 7 days, and the portal button are present.
- Gate: passed.

### Phase 23 — Death certificate
- Test: same charter check passed.
- Gate: passed.

### Phase 24 — Marriage registration
- Test: same charter check passed.
- Gate: passed.

### Phase 25 — Local certificates
- Test: no invented Rs 20 fee. Pending wording is present.
- Gate: passed.

### Phase 26 — Notices
- Test: empty state is present. Sample notices stay hidden.
- Gate: passed.

### Phase 27 — Gram Sabha
- Test: homepage and notices page show no invented meeting.
- Gate: passed.

### Phase 28 — Works
- Test: draft road work stays unpublished. Empty state is present.
- Gate: passed.

### Phase 29 — Documents
- Test: sample forms stay unpublished.
- Gate: passed.

### Phase 30 — Contact
- Test: address is shown. Phone and hours stay unpublished.
- Gate: passed.

### Phase 31 — Search
- Test: `जन्म` returned service results. `zzzxnotfound` showed no results.
- Gate: passed.

### Phase 32 — Language switch
- Test: `/en/services/birth-certificate` is in English.
- Gate: passed.

### Phase 33 — Breadcrumbs
- Test: English service page breadcrumbs read Home / Citizen Services / Birth certificate.
- Gate: passed.

### Phase 34 — Not found
- Test: missing URL shows the not-found page and a home link.
- Gate: passed.

### Phase 35 — Journey bug fix
- Tasks: no journey failure needed a code fix.
- Gate: passed.

## Phases 36–50

### Phase 36 — Hero caption
- Test: caption present on desktop and phone.
- Gate: passed.

### Phase 37 — No generated village photograph
- Test: homepage uses the existing drawing and the licensed Khandoba photograph. No new village photograph was added.
- Gate: passed.

### Phase 38 — Khandoba credit
- Test: photographer, licence, and source are shown once in the culture strip.
- Gate: passed.

### Phase 39 — Press photographs
- Test: story page keeps the press note.
- Gate: passed.

### Phase 40 — Video stills
- Test: story page captions the stills as film frames.
- Gate: passed.

### Phase 41 — Service symbols
- Test: services list shows symbols for the illustrated services.
- Gate: passed.

### Phase 42 — Step cards
- Test: birth-certificate page shows documents, fee and time, and where to apply.
- Gate: passed.

### Phase 43 — Empty-state symbols
- Test: homepage empty cards use quiet symbols, not broken images.
- Gate: passed.

### Phase 44 — High contrast
- Test: contrast toggle set `data-contrast="high"` and cards remained readable.
- Gate: passed.

### Phase 45 — Water-story disclaimer
- Test: disclaimer appears once.
- Gate: passed.

### Phase 46 — Gallery captions
- Test: homepage gallery graphics keep “not a photograph” captions.
- Gate: passed.

### Phase 47 — Office symbol
- Test: homepage office card text says office address. The symbol is an icon.
- Gate: passed.

### Phase 48 — Tourism credit
- Test: `/tourism` keeps the Khandoba credit.
- Gate: passed.

### Phase 49 — Graphics bug fix
- Tasks: no graphics failure needed a code fix.
- Gate: passed.

### Phase 50 — Graphics audit
- Tasks: recorded that the missing approved village photograph stays open.
- Gate: passed.

## Phases 51–60

### Phase 51 — Statistic sources
- Test: homepage figures keep their source lines.
- Gate: passed.

### Phase 52 — Soybean source
- Test: soybean remains sourced to the village page.
- Gate: passed.

### Phase 53 — Census label
- Test: 1,755 remains labelled as Census 2011.
- Gate: passed.

### Phase 54 — Press labels
- Test: tank, drip, and soil figures remain labelled as press.
- Gate: passed.

### Phase 55 — Charter note
- Test: birth-certificate page still says Nalavane has not notified a different fee.
- Gate: passed.

### Phase 56 — Spelling preview bar
- Test: preview bar is present on homepage and contact.
- Gate: passed.

### Phase 57 — Footer disclaimer
- Test: footer still says the site is not official communication.
- Gate: passed.

### Phase 58 — Staff publish gate
- Test: public notices, works, and documents hide drafts.
- Gate: passed.

### Phase 59 — Source bug fix
- Tasks: no missing source or leaked draft needed a fix.
- Gate: passed.

### Phase 60 — Source wave commit
- Tasks: no source or publish bug was fixed, so this wave did not need its own commit.
- Gate: passed.

## Phases 61–75

### Phase 61 — Skip link
- Test: skip link reaches `#content`.
- Gate: passed.

### Phase 62 — Focus ring
- Test: focused service card showed a 3px outline.
- Gate: passed.

### Phase 63 — Text size
- Test: Large changed body text on desktop and in the phone menu.
- Gate: passed.

### Phase 64 — High contrast
- Test: contrast button changed the page.
- Gate: passed.

### Phase 65 — Reduced motion
- Test: with reduced motion emulated, all six water-story steps stayed visible.
- Gate: passed.

### Phase 66 — Marathi headings
- Test: homepage and service headings remained fully visible.
- Gate: passed.

### Phase 67 — Phone layout
- Test: homepage, services, story, and contact loaded at about 390px without horizontal overflow.
- Gate: passed.

### Phase 68 — Desktop layout
- Test: the same pages loaded on desktop.
- Gate: passed.

### Phase 69 — Zoom
- Test: homepage text stayed readable at 200 percent zoom.
- Gate: passed.

### Phase 70 — Image dimensions
- Test: story images kept width and height attributes.
- Gate: passed.

### Phase 71 — Fonts
- Test: layout still uses Noto Sans Devanagari and Inter.
- Gate: passed.

### Phase 72 — Internal links
- Test: homepage cards and nav items resolve.
- Gate: passed.

### Phase 73 — External links
- Test: portal, maps, and footer links say they are external.
- Gate: passed.

### Phase 74 — Accessibility bug fix
- Tasks: the earlier lint fix for preference state also kept the text-size and contrast controls working.
- Gate: passed.

### Phase 75 — Accessibility wave commit
- Tasks: no further accessibility code fix was required after the lint repair.
- Gate: passed.

## Phases 76–85

### Phase 76 — CI commands
- Test: local install is already present; typecheck, lint, and build passed.
- Gate: passed.

### Phase 77 — Smoke script
- Tasks: added `npm run smoke`.
- Test: listed routes returned the expected status codes.
- Gate: passed.

### Phase 78 — Build notes
- Test: `npm run build` succeeded. No bundle tool was added.
- Gate: passed.

### Phase 79 — Build after fixes
- Test: build succeeded.
- Gate: passed.

### Phase 80 — Lint
- Test: lint is clean.
- Gate: passed.

### Phase 81 — Test plan update
- Docs: smoke and build results added to [test-plan.md](test-plan.md).
- Gate: passed.

### Phase 82 — Full local check set
- Test: typecheck, lint, build, smoke, and the five main pages passed.
- Gate: passed.

### Phase 83 — Recheck failures
- Tasks: no failure from phase 82.
- Gate: passed.

### Phase 84 — Documentation list
- Test: every doc is linked from [README.md](README.md).
- Gate: passed.

### Phase 85 — Commit CI and documentation
- Tasks: commit CI, smoke, lint repairs, and documentation.
- Commit: `8f949b0`
- Gate: passed.

## Phases 86–90

### Phase 86 — Deploy decision
- Tasks: deploy was not requested, so it was not run.
- Test: live URL is still the old site.
- Gate: passed.

### Phase 87 — Deploy if approved
- Tasks: skipped because deploy was not approved.
- Gate: passed as held.

### Phase 88 — Compare public and local
- Tasks: skipped because no deploy happened.
- Gate: passed. F1 stays open.

### Phase 89 — Final audit
- Tasks: restated open items that code cannot close.
- Gate: passed.

### Phase 90 — Handoff
- Tasks: updated the documentation list, phase log, reasoning log, and audit log.
- Last passed phase: 90
- Last commits: `90490d5`, `8f949b0`, `47d6597`
- Open gates: live deploy, approved village photograph, unpublished phone, hours, notices, forms, and works.
- Gate: passed.

## Phase 91 — Graphics, Visual Identity & Gram Panchayat Showcase Re-audit

- Tasks:
  - Ran static asset, SVG, CSS duplication, and WCAG AA contrast audit across `public/`, `components/`, and `app/globals.css`.
  - Audited rendered desktop (`1280×800`), mobile (`390×844`), English (`/en`), High Contrast, Large Text, `/village`, `/village/story`, `/tourism`, and `/services/schemes` via browser subagent.
  - Implemented P0/P1 fixes: `app/icon.svg`, `app/manifest.ts`, `app/opengraph-image.tsx`, upgraded `BrandMark` crest, `.shot-press` uncropped newspaper strip, hero bottom scrim + mobile framing, clarified `2` vs `3` tanks card, 4-card sourced heritage strip with `CulturalBorder`, balanced Khandoba card, enlarged `WaterTeaser` mobile SVG labels, clickable full-size `office-boards.jpg` link, map coordinate pill + light iframe fallback, equal-height `.stat-card`, and `@media print` stylesheet.
- Tests: `npm run typecheck` (`0`), `npm run lint` (`0`), `npm run build` (`0` — `/icon.svg`, `/manifest.webmanifest`, `/opengraph-image` static), `node scripts/smoke.mjs` (`passed`), metadata endpoint checks (`200`), and before/after browser re-verification (`0` console errors, `0` failed local requests, `0px` horizontal overflow on desktop & mobile).
- Docs: updated `README.md`, `audit-log.md`, `agent-reasoning.md`, and `phase-log.md`.
- Gate: passed (F1–F4 and F11–F12 remain open as documented).

## Phase 92 — Refreshing Color Schema & Modern Civic UI/UX Redesign

- Tasks:
  - Re-audited color combination and UI/UX spatial hierarchy across desktop (`1280×800`), mobile (`390×844`), and High Contrast modes; diagnosed why the dark-pine header slab, yellowed beige canvas, and `10.4px` section stacking felt heavy and cramped.
  - Designed and verified the **Jalyukta Monsoon Fresh** civic palette (`--page: #f4f8f7`, `--card: #ffffff`, `--green: #0d6e52`, `--green-dark: #0b5d46`, `--green-deep: #0c3835`, `--teal: #0e7c7b`, `--teal-light: #6ee7d8`, `--lake: #0b6477`, `--saffron: #f59e0b`, `--gold: #fbbf24`, `--terracotta: #b8500b`, `--mint: #e6f6f0`, `--water-mist: #e5f4f8`, `--apricot-soft: #fff8f1`, `--text: #0f2926`, `--muted: #3d5753`) with `30/30` pairs passing WCAG 2.1 AA (`≥ 4.5:1`) and primary ink/headings passing AAA.
  - Redesigned `.site-header` into an airy frosted-white civic header (`rgba(255, 255, 255, 0.98)` + `backdrop-filter: blur(14px)`), added `.preview-bar::before` and `.site-footer::before` gradient ribbons, modern segmented `.a11y-group` & `.lang-switch` controls, fresh-mint active nav pill (`#e6f6f0` + `2.5px` underline), spacious `clamp(1.6rem, 2.5vw, 2.35rem)` section rhythm, elevated `16px`-radius cards with `1.25rem 1.35rem` padding, clean mobile menu search label layout, and full High Contrast (`data-contrast="high"`) overrides.
  - Synced `app/icon.svg`, `app/manifest.ts`, `app/opengraph-image.tsx`, `components/site-header.tsx`, `components/village-art.tsx`, and `components/water-journey.tsx` to the Monsoon Fresh palette.
- Tests: `npm run typecheck` (`0`), `npm run lint` (`0`), `npm run build` (`0`), `node scripts/smoke.mjs` (`passed`), social preview verification (`og-preview-v3.png`), and live browser QA on desktop `1280×800`, mobile `390×844`, `/village#gallery`, and High Contrast ON/OFF (`0` console errors, `0` failed local requests, `0px` horizontal overflow).
- Docs: updated `README.md`, `audit-log.md`, `agent-reasoning.md`, `phase-log.md`, and `color-audit.md`.
- Gate: passed (F1–F4 and F11–F12 remain open as documented).

## Phase 93 — Authentic Civic Data Visualizations, Cartographic Neighbour Radar & Editorial Visual Interfaces

- Tasks:
  - Added `components/neighbour-radar.tsx` and integrated it beside OpenStreetMap in `components/map-frame.tsx`: an interactive `0–8 km` polar compass locator plotting 10 distance-recorded neighbouring villages at their true compass bearings (`डोंगरवाडी`, `आणे`, `पेमदरा`, `आनंदवाडी`, `बांगरवाडी`, `गुलुंचवाडी`, `उंचखडकवाडी`, `राजुरी`, `संतवाडी`, `केळेवाडी`) with live distance/direction readout and Google Maps route links.
  - Added `components/civic-visuals.tsx` with 6 zero-JS Server Component data visualizations built strictly from existing verified records: `PercolationTankAtlas` (12-month monsoon-to-summer retention matrix for Morshet, Palasthika, and Surkulwadi + 4 watershed structure counters), `LandUseAtlas` (`2,068 ha` stacked Census 2011 terrain bar), `DemographicsAtlas` (sex-ratio benchmark `1,070` vs Taluka `975` vs District `933` + literacy/livelihood meters), `HamletSettlementChart` (`408`-household wadi distribution bars + `11`-handpump dot meter + `18`-wadi pill cloud), `LeadershipCenturyStrip` (`1915–2010` painted-board timeline), `SamruddhaRubricChart` (100-mark GR rubric breakdown), and `BriefWorksLedger` (`/works` counts from the supplied brief).
  - Upgraded `WaterScene` & `WaterJourneySteps` in `components/water-journey.tsx` into a hydrogeological cross-section with geological strata labels, stone-bund masonry, and clickable `१..६` stage-selector buttons; added miniature field-guide schematics to all 6 `ExplainerCard` posters in `components/explainer-card.tsx`; upgraded hero chips, archival broadsheet cards, service charter chips, 3-step citizen journey banner, 3-tier RTS appeal flow, visual story timeline, and categorized tourism/facility grids.
  - Fixed 3 live browser QA defects: moved `2.5 / 5 / 7.5 km` radar ring labels onto the open `42°` NE ray so `"डोंगरवाडी"` never overlaps `"७.५ कि.मी."`, gave `.hamlet-bar-row` full-width bar tracks below `<640px`, and locked `WaterJourneySteps` scroll-spy during smooth-scroll clicks so Stage `६` activates reliably.
  - Removed the top `.preview-bar` spelling notice in `components/site-header.tsx` and `lib/i18n.ts` as requested, moving the `3px` emerald-teal-marigold accent ribbon onto `.site-header::before`.
- Tests: `npm run typecheck` (`0`), `npm run lint` (`0`), `npm run build` (`0`), `node scripts/smoke.mjs` (`passed`), and live browser QA across desktop `1280×800`, mobile `390×844`, and High Contrast mode (`0` console errors, `0` failed local requests, `0px` horizontal overflow).
- Docs: updated `README.md`, `agent-reasoning.md`, and `phase-log.md`.
- Gate: passed (F1–F4 and F11–F12 remain open as documented).

## Phase 94 — Production Deployment Verification & Live Audit Polish

- Tasks:
  - Pushed Phases 91–93 (`c283a25`) to `origin/master`, confirmed Vercel production deployment `dpl_DrNJEQFfC15nWSjKb3Kb2ShFYL8b` (`READY`, `0` runtime errors), and audited `https://nalavane-gram-panchayat.vercel.app/` across 11 routes, `/icon.svg`, `/manifest.webmanifest`, `/opengraph-image`, desktop (`1280×800`), mobile (`390×844`), English (`/en`), and High Contrast mode.
  - Applied 3 live-audit polishes: capped `images.deviceSizes` at `1920` (with `512` in `imageSizes`) in `next.config.ts` and tightened `sizes` across `media-figure.tsx`, `photo-grid.tsx`, `home-page.tsx`, `village-page.tsx`, `tourism-page.tsx`, and `records.tsx` so Vercel CDN stops serving oversized `w=3840` upscales; raised `--anchor-offset` to `11.5rem` (`184px`) in `app/globals.css` for clean hash-anchor clearance beneath the `144px` sticky header; and clamped `WaterJourneySteps` scroll-spy to Stage `6` (`benefit`) when scrolled past Step 6 on `/village/story`.
  - Closed `F1` in `docs/audit-log.md` and updated deployment status in `docs/README.md`.
- Tests: `npm run typecheck` (`0`), `npm run lint` (`0`), `npm run build` (`0`), live Vercel production deployment verification, and follow-up browser confirmation of all 3 polishes.
- Gate: passed (F2–F4 and F12 remain open as documented).
