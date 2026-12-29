# Audit log

## F1 — Live site is not the current local homepage

- Severity: high
- Status: open
- Evidence: `https://nalavane-gram-panchayat.vercel.app/` no longer shows `पाण्याने बदललेलं नळवणे`. It now shows `आपलं नळवणे, आपला अभिमान`, a labelled drawing hero, the line `या पानावर गावाचे मंजूर छायाचित्र अद्याप नाही.`, four service cards, six figure cards including soybean and PIN, and a gallery of original graphics. Junnar town and the taluka map are not in that homepage gallery. Neighbouring names on the live map are still place buttons. The live page does not show the local film-frame hero, the four-figure row, or the film and press picture strip.
- Why it stays open: deploy was not approved.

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
