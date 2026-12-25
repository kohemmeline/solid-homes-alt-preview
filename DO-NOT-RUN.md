# DO NOT RUN build.py

**DO NOT RUN: generates pre-Maisonfav site; live HTML is hand-maintained since v11, see README**

- `build.py` rebuilds every page from the old WordPress crawl (`/workspace/crawl`) with the pre-Maisonfav templates. Its output path `OUT` is `/workspace/alt-design-kasane`, the old live checkout.
- Since v11 (25 Dec 2026), the live emmelinekoh.sg pages are hand-maintained. Checker confirmed on 25 Dec 2026 that running `build.py` on a copy of `38ba115`:
  - put the CEA registration number back in 122 files,
  - brought back the duplicate disclaimer, the repeated "Emmeline's view" intros, the repeated Location-card districts and the repeated Contact phone,
  - replaced the Maisonfav homepage with the old design.
- `build.py` also runs `launches.py` and then `postprocess.py`. `launches.py` imports templates from `build.py` and regenerates the upcoming-launch pages and the /upcoming-launches/ hub from its own templates.

## Guard

`build.py` exits with status 2 and the message above, before reading or writing anything, unless the environment variable `ALLOW_LEGACY_BUILD=1` is set. The same guard stops `launches.py`, because it imports `build.py`.

Only set `ALLOW_LEGACY_BUILD=1` on a throwaway copy, and never to publish.

## Editing the site

Edit the HTML files directly, plus `overrides/` where a page has a source copy. Do not regenerate pages.
