# Improvement log

## 2026-11-15, cycle 1

Baseline: `npm run lint` and `npx tsc --noEmit` both pass with no output. There is no test runner and no test script.

### Done this cycle (branches awaiting review, not merged)

| Item | Branch | Commit | Result |
|---|---|---|---|
| The "N/5 cleaned" status sat inside a `role="img"` element, so its `aria-live` was never exposed (src/components/CleanTable.tsx:35-42). Fix: the `aria-live` attribute is removed. The text and layout are unchanged. Changes what screen readers get, nothing visual. | fix/status-live-region | 1ce5f6a | Lint and tsc clean |
| README was the starter template and named the wrong page path and font (README.md:19-21). Docs only, no behaviour change. | fix/readme-real | ada2814 | Lint and tsc clean |
| The contact button built `mailto:` from an empty email (src/app/page.tsx:191-196). Fix: the button is hidden when the email is empty. Changes nothing today, because the email is set. | fix/empty-email-guard | 8185d5b | Lint and tsc clean |

Each branch holds one commit on top of main.

### Not verified

- `next build` was not run.
- No screen reader was used. The live-region change is checked by reading the code only.
- With the guard in place and the email empty, the line "Email me and I will reply." still shows while the button is hidden. Not fixed this round.

### Backlog, re-ranked

1. The reduced-motion path starts a 0 ms interval, and `clearInterval` runs inside a state updater (src/components/CleanTable.tsx:20-30). Effort S, risk low. Slight behaviour change.
2. No tests and no test script (package.json:5-10, src/app/page.tsx:19-29, src/components/CleanTable.tsx:16-31). Effort M, risk low.
3. The 17 sticky project cards may overflow short or phone screens (src/app/page.tsx:102-106, src/data/site.ts:37-169). A guess from the code, not rendered. Effort M, risk medium.
4. The portrait image has no `sizes` hint (src/app/page.tsx:61-67). Effort S, risk low.
5. The photo check uses `fs.existsSync` on every render, and the file is committed (src/app/page.tsx:18, :60-75, next.config.ts:5). Removing it drops the fallback. Effort S, risk low.

### Lessons

- The README had never been updated after the starter template, so it contradicted the layout (src/app/layout.tsx:2-13) and the data file (src/data/site.ts:1).
- The empty-email guard follows the pattern already used for empty links (src/app/page.tsx:24-29), which the Resume entry already relies on.
- With no tests, lint and tsc are the only checks. They do not cover accessibility.

### Diagrams

Component and data-flow diagrams are in `docs/diagrams/` (components.md, data-flow.md). They live on the `docs/diagrams` branch, not on main.

### Status

All branches are local. Nothing is pushed or merged. They wait for the owner's approval.
(Superseded: see the 2026-12-12 status update below.)

## 2026-12-12, status update

The three cycle 1 branches above (status live region, README, empty-email guard) are merged into main. The diagrams are on main too, in `docs/diagrams/`. CI runs lint, the tests and `next build` (#2, #5).

| Backlog item | Status |
|---|---|
| 1. 0 ms interval under reduced motion, `clearInterval` inside a state updater | Done in #7: one `setTimeout` per step, and the demo stops at the last step |
| 2. No tests and no test script | Partly done in #5: `npm test` runs 4 checks on the site data in CI. The page and the clean table demo still have no tests |
| 3. Sticky project cards overflow short screens | Done in #8: cards stack only when the screen is at least 40rem wide and 50rem tall. Checked in Chromium at 13 window sizes |
| 4. Portrait image has no `sizes` hint | Dropped: Chromium picked the same image file with and without it |
| 5. `fs.existsSync` photo check | Open, low value: the page is static, so the check runs at build time, not on every visit |

Still open from the cycle 1 notes: with the email empty, "Email me and I will reply." would still show while the button is hidden. The email is set, so nothing shows wrong today. Done 2026-12-13: that sentence now shows only when an email is set.
