# Content rules

Public notices, works, and documents are shown only when all of these are true:

- `sample` is not true.
- `approver` is a non-empty string.
- `status` is in the allowed public statuses. Current notices and works use `published`. Archived notices can appear in the archive.

Draft records stay off the public lists. Sample records stay off the public lists.

Places use `status === "published"`. Facilities are read from `content/facilities.json`.

The public site must not invent a phone number, office hours, notice, form, work, or village photograph. Unpublished items stay unpublished until the Gram Panchayat supplies an approved record.

A supplied village brief is labelled as that brief. Its figures do not replace Census 2011, directory distances, or newspaper reports. Works named in a brief stay notes unless they also meet the publish gate.
