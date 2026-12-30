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

## Why the "Jalyukta Monsoon Fresh" color schema and light civic UI/UX were chosen

- **Frosted-white civic header instead of a dark top slab**: stacking a ~180px dark forest-green header directly over a dark-scrimmed hero photograph created ~550px of continuous dark weight above the fold. Switching `.site-header` to frosted white (`rgba(255, 255, 255, 0.98)` with `3px` emerald→teal→marigold top ribbon and mint active pills) immediately opens up the viewport while keeping `data-contrast="high"` high-visibility dark pine.
- **Morning-dew canvas (`#f4f8f7`) over yellowed beige (`#f6f4ee`)**: Nalavane's defining civic story is its 2017 watershed transformation (*Jalyukta Shivar* / *Satyamev Jayate Water Cup*). Cool morning-dew `#f4f8f7` paired with crisp `#ffffff` cards, monsoon emerald `#0d6e52` (`6.22:1` AA), river teal `#0e7c7b` (`5.05:1` AA), percolation-lake blue `#0b6477` (`6.64:1` AA), and warm marigold saffron `#f59e0b` feels sunlit and alive rather than archival.
- **Breathable spatial rhythm**: expanding `.page > .wrap.stack` from `0.65rem` (`10.4px`) to `clamp(1.6rem, 2.5vw, 2.35rem)` and `.card` padding to `1.25rem 1.35rem` gives Marathi Devanagari headings and card grids clean visual separation without changing a single sourced fact.

## Why authentic cartographic and statistical interfaces were chosen over generative imagery

- **No AI-generated raster images or generic clip-art**: synthetic village imagery looks fake and violates `docs/content-rules.md` (which forbids inventing village photographs). Instead, visual richness comes from bespoke cartography, hydrological cross-sections, archival broadsheet framing of real press clippings, and data visualizations of Nalavane's verified Census 2011, India Post, press, and village-brief figures.
- **Interactive polar neighbour-village radar alongside OpenStreetMap**: plotting all 10 distance-recorded neighbouring villages (`3.33 km` to `7.32 km`) on a compass rose turns a plain text list into an interactive geographic locator that still works immediately even when external OSM iframe tiles are blocked or slow (`F11`).
- **Scannable civic decisions on `/services` and `/village`**: surfacing RTS charter days/fees, 3-tier appeal chains, 12-month percolation-tank water retention, `2,068 ha` land-use shares, and `408`-household hamlet bars lets residents grasp key facts visually before reading dense source paragraphs.

## Why Phase 94 image sizing, anchor offset, and scroll-spy clamping were applied

- **Capping `deviceSizes` at `1920` and fixing pixel-capped `sizes`**: the widest asset in `public/` is `1920×1080`, yet default Next.js `deviceSizes` caused high-DPR clients to request `w=3840` upscales on Vercel `/_next/image`, creating visible 1–2s placeholder flashes when scrolling into `/village`, `/tourism`, and `/works`. Tightening `sizes` and `deviceSizes` keeps CDN payloads lean for rural mobile networks.
- **Sticky header hash-anchor clearance (`11.5rem`) and Stage 6 clamping**: raising `--anchor-offset` above the `144px` desktop header prevents `#land`/`#people`/`#officials` jump targets from tucking under the header, and clamping `WaterJourneySteps` when `lastRect.bottom <= inset` prevents the diagram from flashing back to Stage `1` when readers scroll into the press gallery below.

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
