# Audit log

## F1 — Live site is not the current local homepage

- Severity: high
- Status: closed
- Evidence: `git push origin master` (`c283a25`) deployed to Vercel production (`dpl_DrNJEQFfC15nWSjKb3Kb2ShFYL8b`, `READY`) on `https://nalavane-gram-panchayat.vercel.app/`. Live browser verification confirmed the frosted light Monsoon Fresh header, removed spelling bar, hero film frame & quick-fact chips, hydrogeological `WaterTeaser`, 12-month `PercolationTankAtlas`, uncropped `.shot-press` archival cards, interactive `NeighbourRadarMap` (`0` text overlaps), live HTTPS OpenStreetMap tiles, `/village` data charts, `/services` charter chips & appeal chain, `/icon.svg`, `/manifest.webmanifest`, `/opengraph-image`, and `0` Vercel runtime errors.

## F2 — No approved village photograph

- Severity: medium
- Status: open
- Evidence: the local homepage hero uses a frame from the 2017 water film, credited as a film frame and not an official Gram Panchayat photograph. The office has still not supplied an approved village photograph.
- Why it stays open: code cannot create an approved village photograph. The film frame should have the film owner's permission before it is published.

## F3 — Phone and office hours unpublished

- Severity: medium
- Status: open
- Evidence: contact and homepage still say the phone number and hours are not published.
- Why it stays open: the office has not supplied approved values.

## F4 — Notices, forms, and works unpublished

- Severity: medium
- Status: open
- Evidence: public lists stay empty. Draft and sample records remain hidden.
- Why it stays open: no approved public records have been supplied.

## F5 — Lint baseline errors

- Severity: medium
- Status: closed
- Evidence: staff layout link, unused service-detail value, and header preference effect.
- Fix: `Link` for the public site, unused value removed, preference state read with `useSyncExternalStore`.

## F6 — Duplicate homepage application destination

- Severity: medium
- Status: closed
- Evidence: the uncommitted homepage diff now sends **अधिकृत अर्ज** to the state portal when no form is published.

## F7 — Repeated water-story disclaimer

- Severity: low
- Status: closed
- Evidence: the story page shows the disclaimer once, and the drawing label follows the active step.

## F8 — Cropped newspaper headlines in homepage strip

- Severity: high
- Status: closed
- Evidence: `final_step_644.png` showed `.image-strip img` slicing all 3 Marathi press headlines via `object-cover`.
- Fix: added `.shot-press` (`object-fit: contain` inside a crisp white bordered frame) for press clippings in `components/home-page.tsx` and `app/globals.css`. Verified uncropped in `final_step_687.png`.

## F9 — Stock Create Next App favicon and missing social/manifest assets

- Severity: medium
- Status: closed
- Evidence: `app/favicon.ico` dated from `8024cfe` and no `icon.svg`, `manifest.ts`, or `opengraph-image.tsx` existed.
- Fix: added original Nalavane plateau/watershed vector crest in `app/icon.svg`, upgraded `BrandMark` in `components/site-header.tsx`, added `app/manifest.ts` and `app/opengraph-image.tsx` (`1200×630` PNG, zero external font dependency). Verified HTTP `200` on all three routes and visually inspected `og-preview.png`.

## F10 — Homepage tank count framing, sparse Khandoba card, and missing village heritage showcase

- Severity: medium
- Status: closed
- Evidence: homepage showed `2` percolation tanks without mentioning the 3rd tank named in `Nalavane_Info.pdf`; Khandoba right column had large empty whitespace; `CulturalBorder` was unused.
- Fix: qualified the `2` tank stat card label/source, added a 4-card sourced heritage strip framed with `CulturalBorder` (18 hamlets, LGD `185977` / PIN `412410`, historical office boards `1915–2010`, 2 awards on the undated page-5 form), and expanded the Khandoba feature card with Chaitra Purnima + Champashashthi link.

## F11 — Embedded OpenStreetMap iframe dark box in local desktop webview

- Severity: low
- Status: mitigated (renders cleanly on live HTTPS production)
- Evidence: local embedded Chromium webview rendered a dark compositor box on `localhost`, whereas live HTTPS production (`https://nalavane-gram-panchayat.vercel.app/`) renders OpenStreetMap mapnik tiles cleanly with the Nalavane marker, Ane, and NH61.
- Mitigation applied: added a visible `19.1926° N, 74.1954° E` coordinate pill and paired the OSM iframe with the interactive SVG `NeighbourRadarMap` (`0–8 km` polar compass locator) in `components/map-frame.tsx`.

## F12 — Minor CSS cleanup and baked-in mobile watermark clipping

- Severity: low
- Status: open
- Evidence: `app/globals.css` still has 8 repeated top-level selectors (non-breaking), `HeroLandscape` and `prototype-banner.*` remain unused, and `glimpse_02_149s.jpg` / `planting.webp` clip the baked-in `SB Production Pvt. Ltd.` edge text on `390px` mobile. Waiting on approved village photography (`F2`) and optional CSS refactor.

## F13 — Heavy dark header slab, aged beige cast, failing accent contrast, and cramped section rhythm

- Severity: medium
- Status: closed
- Evidence: earlier `globals.css` iterations either leaked failing Tailwind teal (`#14b8a6` at `2.49:1`) with 7 drifting off-whites or stacked a heavy ~180px dark-pine header directly onto the dark hero over yellowed `#f6f4ee` paper with `0.65rem` (`10.4px`) section gaps (`final_step_710.png`).
- Fix: implemented the **Jalyukta Monsoon Fresh** palette and light frosted civic header across `app/globals.css`, `app/icon.svg`, `app/manifest.ts`, `app/opengraph-image.tsx`, `components/site-header.tsx`, `components/village-art.tsx`, and `components/water-journey.tsx`. Verified `30/30` WCAG AA/AAA contrast pairs and live browser QA (`final_step_746.png`) across desktop, mobile (`390×844`), and High Contrast mode.
