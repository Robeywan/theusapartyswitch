# American Political History security

## Reporting a concern

Please [report security problems privately through GitHub](https://github.com/Robeywan/theusapartyswitch/security/advisories/new).
Include the affected page or component and a brief description. Omit credentials,
personal information and restricted historical records. If a credential has been
exposed, revoke it at the provider immediately. Removing a file cannot revoke
access or erase earlier copies.

## Before contributing

This repository and its Git history are public. Keep private research, deployment
credentials, backups and sensitive geographic data outside the checkout. Review
the staged diff, including any generated data, before pushing. Automated checks
can miss sensitive information.

Install [Gitleaks 8.30.1](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1)
on PATH and run `git config --local core.hooksPath tools/hooks` in each new clone.
For a standalone executable, use
`git config --local atlas.gitleaksPath "/absolute/path/to/gitleaks"`.
The Windows x64 standalone executable is verified against its pinned checksum.
Keep the scanner version, checksums and CI download in sync when upgrading.

Run `node tools/scan-staged.cjs` to check staged changes. The commit hook runs
this check before the build and again after staging generated content. If the
scanner is unavailable or reports a problem, fix the issue before committing.
CI independently scans a fresh checkout before deploying Pages. That scan runs
after a push, when a public commit is already visible.

## What goes online

The Pages build uses the file lists in `tools/stage-pages.cjs` and
`tools/release-policy.cjs` and the generated Atlas catalog. The public plugin
archive contains only its two manifests, icon and skill document. Review changes
to these lists, the plugin connection and workflow action revisions before release.
Never put secrets in browser code, images, plugin manifests or public data.
