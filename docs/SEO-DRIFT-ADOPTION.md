# Shared static SEO audit and drift (advisory)

Run the existing build, then `npm run audit:seo` in a trusted environment with Python 3. It scans built HTML without contacting the website. The output is ignored by Git and not deployed. The shared comparator can be run using `npm run audit:seo:drift` only after an explicitly reviewed zero-error same-origin static baseline is stored at `tests/seo-baseline.static.json`. A missing baseline is not a release blocker. Do not change actual findings to force a baseline. React-rendered content, HTTP status, indexation and rankings are outside static evidence. No change to build, runtime, indexing, schedules or release gates.

Canonical upstream files: `chenmu2024/Website-Starter-Standard` main, Git blobs audit `2c82bfcc8f7aae5fb52076f455874b04b3b45791`, drift `c3f0305f0f68032219d16366d10373f8d3d65ca0`. Copied verbatim.

## 2026-12-13 metadata corrections

Fix the runtime canonical precedence bug; fallback to the owned origin plus pathname, excluding query/hash. Give the home HTML its own canonical and replace it on generated pages, not on the 404 shell. Static canonicals are Helmet-managed to prevent inherited duplicates. Remove blanket hreflang: the Spanish landing currently only previews a style and links to the English full tool; no equivalent localized cluster is established. Spanish route and language remain. Preserve the existing non-root slashless URL policy pending independent live redirect evidence; the shared static scanner maps directory index.html files to slash routes. Existing audit is advisory. Targeted checks run only in the explicit evidence workflow.

## Explicit directory export review

Existing public canonical and sitemap specify extensionless directory routes (without trailing slash). Adopt merged Starter PR #22 audit blob 6250cbb3aa9c95822d256de7ce0bbaf54dee4623. No URL migration, no change to generated public content, default routing or network requests. Existing baseline uses physical directory identifiers with trailing slash; the review must retain the actual new report and record the scope change before merging. Do not treat unmatched identifiers as lost pages. Temporary evidence output/PR trigger must be removed before merge.

### Reviewed replacement baseline

Actual successful CI job 151312901007, commit 6160fe22433e48a3f327026e7b8f74aecd35227c: 42 HTML files, zero errors, 43 warnings, 1 info items. Full findings retained. Prior baseline blob 5ae854d38c8974d3538f21133656d70fd8a4cff3 remains accessible in Git history. Every old route maps one-to-one to the new explicit directory-clean identifiers (only directory trailing slash removed; root and error template unchanged). This is an audit scope migration, not a public URL migration or assertion of redirects. The 41 orphan observations include 404 and reflect lack of static inbound links in the loading shells; client-side navigation needs independent verification. 404 is intentionally noindexed. No invented observations. Temporary export removed. Retain existing CI and original schedule; signature PR trigger temporary until final comparison validation.
