# Trial log — Funniest One-Line Performance Review (batch-9prog builder 2)

- Slug: `u-kiencx-funniest-one-line-performance-review-fa681c1e`
- Repo: `makefun-performance-review` (owner `rwnliwan`)
- Deadline: 26 Nov 2026 22:15 WITA (2026-11-26T14:15:00Z)
- Entry: `Reference: a self-starter — he starts me, then leaves for lunch.`
- Entry length: 64 characters (Python `len()`), 66 bytes UTF-8; limit 140
- Prize: $2 total — 1st $0.91 / 2nd $0.64 / 3rd $0.45; entry free
- Field at research: 106 submissions (detail endpoint, ~16:00 WITA); top 5 finalists
- Judge: z-ai/glm-5.3-flash pairwise, humour first, freshness second; 3 blind rounds

## Kit

- Kit downloaded fresh: `curl https://make.fun/c/<slug>/kit` → `kit.tar.gz`,
  15,991,135 bytes, sha256 `840b1297d738d4737a881f6db8064f924853a34eaedf9e912f70f349d75de597`
- `kit.json` bundle_sha256 `2d5f61fa34c90ac2442105807c95c47eca5cd12258f7acc63ad4883b1b38e2a5`
  == `comp-2.json` bundleSha256 — MATCH, no re-download needed
- CLI: `u-kiencx-funniest-one-line-performance-review-fa681c1e-kit/cli/makefun.mjs`

## Build steps

1. Wrote `main.ts` (Node stdlib only, `const ENTRY` = entry text verbatim
   including the em dash U+2014, writes to `ENTRY_OUTPUT ?? "/output/entry.txt"`
   with no trailing newline), `README.md` (3 live make.fun badges),
   `LICENSE` (MIT, Copyright (c) 2026 rwnliwan), `.makefun/owner.json`,
   and this trial log — all with the file-write tool in this session.
2. Verified entry length with Python: `len() = 64`, UTF-8 bytes = 66.
3. Grepped the repo for the forbidden badge-provider word: 0 matches.
4. Created public GitHub repo, pushed, verified HEAD == ls-remote.
5. Set About homepage + topics via the GitHub API; verified.
6. Bundled with the kit CLI and ran `check`; results below.

## Bundle

- (filled after bundling)

## Check

- (filled after checking)

## Notes

- Entry text was chosen by the coordinator (research.md #2) and built verbatim;
  no re-selection was done by this builder.
- No submission was made by this builder; bundle + check only.
