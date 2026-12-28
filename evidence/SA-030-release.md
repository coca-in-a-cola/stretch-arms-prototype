# SA-030 release receipt

## Released artifact and refs

- Built/tested source: `e4e8dd7136e7a512ebbe4fe0be8e151779a08298` (existing parent-built `dist`; no rebuild).
- Remote prototype at artifact publication: `e4e8dd7136e7a512ebbe4fe0be8e151779a08298`. A subsequent receipt-only commit may advance prototype; it does not change the artifact/tag/marker.
- Remote gh-pages: `cb4caa1e257a01d3cb3fb1ac52d11ad4a1c7db6f`.
- Immutable annotated tag `sa-030-r15-new-year`: tag object `cd03ee8c4788c8c8e545b80c88402e18e7597ce0`; peeled source `e4e8dd7136e7a512ebbe4fe0be8e151779a08298`.
- Normal pushes used the existing Git credential helper. Exact refs read back with `git ls-remote`.
- Author and committer: `DevOps <DevOps@agents.mice.zone>`; coauthor: `Дмитрий Дронов <coca-in-a-cola@protonmail.com>`.
- Deploy tree: `97a3461b5add1c5259cecd9f2942109d5ca9a631`.

## Live endpoints

- Root: https://coca-in-a-cola.github.io/stretch-arms-prototype/
- Immutable version: https://coca-in-a-cola.github.io/stretch-arms-prototype/r15-new-year/
- Catalog: https://coca-in-a-cola.github.io/stretch-arms-prototype/releases.html
- Version catalog: https://coca-in-a-cola.github.io/stretch-arms-prototype/r15-new-year/releases.html
- Previous release: https://coca-in-a-cola.github.io/stretch-arms-prototype/r14-hitboxes/
- Marker at both root and version: `build-commit.txt`, content `e4e8dd7136e7a512ebbe4fe0be8e151779a08298` followed by newline.

Bounded CDN polling converged on attempt 3 (20-second intervals; attempts 1 and 2 hit local curl connection timeouts on some URLs and were retried): all 21 checked endpoint files returned HTTP 200 with exact expected SHA-256. This covers root/version index, marker, catalog, entry JS, main JS, and every catalog archive launch target including r14.

| File (both root and r15 unless noted) | SHA-256 |
| --- | --- |
| `index.html` | `99665931c5f83dd08812ccac7eb1ac0883bb83e3cfdd1f58e57389c30cbf79f3` |
| `build-commit.txt` | `45107ccd5bd8a950c2d05b11a9da58373ccf4f4bcdb3dafdb602967a5d8d0a18` |
| `assets/index-CmqfzV1K.js` | `a5ee1d2a16d997c59cc1ef1c1025671a650218f615590db3b1fe08265318ee9a` |
| `assets/main-DSR56xtD.js` | `5fc97c03df060b5bd494460f5acbab62bf8fd8fc02e774d33bd827e1b934993c` |
| Root `releases.html` | `95af487d91a051eb8547f189bbba6c9a75f48a5c9fc83bdebfc3da1f9e38760a` |
| Version `releases.html` | `85bb7c288f0e1f2ae3964359e6834d81868cf62740b6158cf965a567a662beac` |
| `r14-hitboxes/index.html` | `e8c32c733f99a6237a4c71cebc6b9202d610668ce78a7d9f182587bf95617b8f` |

All copied artifact files except the deliberately updated release catalog match existing dist bytes. Markers are added release metadata. Catalog hashes intentionally differ from bundled dist: canonical gh-pages catalog was patched, and the version copy adds `<base href="../">` so all launch links resolve to canonical root paths. `dist/releases.html` (stale, 8 cards) was not published at all.

## Preservation and idempotency

- Isolated detached deployment worktree (`cache/scratch/sa030-ghpages`); shared dirty prototype evidence was not staged, reset or stashed.
- Existing gh-pages base: `c6b76c15ac12fd929d39aa710977a850a71f58c5`.
- Preserved every historical archive file (all version directories r3..r14, including uncatalogued r9/r10) and every preexisting root asset; SHA-256 inventory before (875 files) vs after (973 files) shows exactly three modified pre-existing paths — `index.html`, `build-commit.txt`, `releases.html` — and zero deletions; 98 files added (11 new root assets, 87 in `r15-new-year/`). Common asset names between dist and root were byte-identical.
- Canonical catalog went from 12 cards (1 latest + 11 archive) to 13 cards (1 latest + 12 archive): the latest slot now promotes r15-new-year per the SA-029 pattern, one new r15-new-year archive card was inserted, and all 11 pre-existing archive cards (r14..r3, 11 launch links) are retained. Every catalog launch link resolves to an existing version directory with `index.html`.
- Bundled catalog was stale relative to canonical gh-pages: after artifact copy the canonical `releases.html` was restored from `HEAD` and `evidence/SA-030-releases.patch` was applied (`git apply --check` passed). No unrelated canonical content was replaced.
- Second identical artifact/catalog/marker application produced the identical Git tree `97a3461b5add1c5259cecd9f2942109d5ca9a631`; no duplicate deployment commit.
- What r15 adds: Russian UI on golos-text/russo-one fonts, character reactions (windup, hit reaction, return to pose — acting.ts), optional New Year decor (trees with gifts, wreath, garlands in the bar, street snow — newYear.ts), off by default, settings toggle persisted in localStorage, decor excluded from hit checks; under "less motion" garlands light steadily and snow is disabled; site icon; updated README/briefing text (АВТОПОБЕДА, «Пропустить»); new acting.test.ts.

## Acceptance scope and limitations

Parent reports the release SHA was merge-verified: 272 tests passing, build exit 0; `dist/` was taken as-is and not rebuilt (only checked that `dist/index.html` references the fresh `assets/index-CmqfzV1K.js` and `assets/index-CveBJLzF.css`).

Not checked during this release: no `bun test`/build re-run, no browser or interaction test of the new Russian UI / character reactions / New Year decor toggle, no localStorage persistence check on a real browser, no physical-phone test. Live verification was HTTP status + SHA-256 equality only; HTML rendering of the patched catalog was inspected by diff/link resolution, not in a browser.

Live state dump: `/home/tyler/.hermes/profiles/tyler/cache/scratch/sa030-live-state.txt` (per-file HTTP code, local and live SHA-256). Inventories: `sa030-inventory-before.txt`, `sa030-inventory-after.txt` in the same scratch dir.

No main branch, force push, service, DNS, Namecheap, or Git configuration changes.
