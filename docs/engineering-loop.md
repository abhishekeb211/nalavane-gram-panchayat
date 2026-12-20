# Engineering loop

Each phase runs in this order. The next phase does not start until the gate passes.

1. Read the previous phase log and the current code.
2. Implement only that phase’s tasks.
3. Test with `npm run typecheck`, `npm run lint`, and the phase’s browser or command check.
4. Fix every failure found in that test, then re-test.
5. Update the documentation list in [README.md](README.md).
6. Append the agent reasoning, evidence, and audit result.
7. If a check fails, stay in the phase. If it passes, mark the phase done and continue.

## Commands

- `npm run typecheck` runs `tsc --noEmit`.
- `npm run lint` runs ESLint.
- `npm run build` builds the Next.js app.
- `npm run smoke` requests the main local routes when the dev server is running.

## Gates

- A failed typecheck, lint, build, or required browser check keeps the phase open.
- Do not invent a village photograph, phone number, office hours, notice, form, or work.
- Do not publish draft records.
- Do not deploy unless a later phase is explicitly approved.
- Do not commit `content/search-log.json` or `Info search/media` unless a phase explicitly needs them.
