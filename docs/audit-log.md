# Audit log

## F1 — Live site is still the old homepage

- Severity: high
- Status: open
- Evidence: `https://nalavane-gram-panchayat.vercel.app/` still shows `पाण्याने बदललेलं नळवणे` and the older homepage layout, including Junnar town and the taluka map in the gallery.
- Why it stays open: deploy was not approved.

## F2 — No approved village photograph

- Severity: medium
- Status: open
- Evidence: the homepage says an approved village photograph is not yet on the page. The hero uses a labelled drawing.
- Why it stays open: code cannot create an approved village photograph.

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
