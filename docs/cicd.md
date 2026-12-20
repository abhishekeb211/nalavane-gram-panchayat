# CI

The workflow is `.github/workflows/ci.yml`. It runs on push and pull request.

Jobs:

1. `npm ci`
2. `npm run typecheck`
3. `npm run lint`
4. `npm run build`

A red build means one of those commands failed. The next phase does not start until the same commands pass locally.

CI does not deploy. Deploy stays blocked until a later phase is explicitly approved.

Local smoke is separate from CI. `npm run smoke` needs a running local server and is not part of the GitHub workflow.

