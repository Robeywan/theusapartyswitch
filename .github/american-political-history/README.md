# American Political History plugin

A read-only research plugin for the public American Political History Atlas. See [installation](https://american-political-history.robeys-atlas.workers.dev/install.html) for supported clients.

## Build and release

Use Node.js 24 from this directory. Install the locked dependencies with `npm ci --ignore-scripts` and `npm ci --prefix .wcag --ignore-scripts`. Install the Chromium shell using `node .wcag/node_modules/playwright/cli.js install --only-shell chromium`. Add `--with-deps` on a Linux runner if needed. `WCAG_BROWSER` can point at an existing headless Chromium binary.

Run `node test/release.mjs` before uploading anything. It builds the final package and site, tests the MCP tools through both generations of the HTTP transport, runs the shared WCAG checks, and verifies keyboard navigation, links, downloads and text resizing. The same checks run in the GitHub workflow. Review the output and the applicable manual checks in `.wcag/REVIEW.md`.

The checked outputs are `dist/worker.mjs` for the dedicated Cloudflare Worker and `dist/public/american-political-history-1.0.0.zip` for the public directory portal. The Worker serves only explicitly built assets. Compile it from the same checked-out Atlas data as the archive and examples. Redeploy after Atlas content changes to refresh the catalog. No query arguments or personal data are stored or sent upstream. Disable observability and preview URLs in the Worker settings.

For a directory verification challenge, set the public `OPENAI_APPS_CHALLENGE` Worker variable to the exact value from the portal. Verify the endpoint from the official portal. The published plugin requires approval in OpenAI Platform. Repository marketplace and direct MCP distribution use the same endpoint and are verified separately.
