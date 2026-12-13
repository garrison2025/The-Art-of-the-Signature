# Shared static SEO audit and drift (advisory)

Run the existing build, then `npm run audit:seo` in a trusted environment with Python 3. It scans built HTML without contacting the website. The output is ignored by Git and not deployed. The shared comparator can be run using `npm run audit:seo:drift` only after an explicitly reviewed zero-error same-origin static baseline is stored at `tests/seo-baseline.static.json`. A missing baseline is not a release blocker. Do not change actual findings to force a baseline. React-rendered content, HTTP status, indexation and rankings are outside static evidence. No change to build, runtime, indexing, schedules or release gates.

Canonical upstream files: `chenmu2024/Website-Starter-Standard` main, Git blobs audit `2c82bfcc8f7aae5fb52076f455874b04b3b45791`, drift `c3f0305f0f68032219d16366d10373f8d3d65ca0`. Copied verbatim.
