# Magazine Navigation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the independent Zunshi editorial site feel like a series of physical issues whose pages cover and uncover one another during cross-route navigation.

**Architecture:** Add Astro 5 `ClientRouter` once in `Base.astro` and a directional transition to the whole `.paper` element. Keep page content server-rendered and links semantic. Convert one-shot browser scripts to idempotent `astro:page-load` initializers so archive and reading interactions survive client navigation.

**Tech Stack:** Astro 5.18.2, TypeScript, CSS View Transitions, existing Phosphor icons; no new runtime dependency.

**Spec:** `docs/superpowers/specs/2026-10-05-magazine-navigation-design.md`

## Global Constraints

- Work only in `/Users/haoo/zunshi-editorial`; `/Users/haoo/zunshi-website` is read-only.
- Preserve `src/data/`, all existing historical wording, and original images. Do not publish or deploy.
- Keep white paper, black typography, blue annotations, sparse fluorescent yellow; no floating content cards or antique brown palette.
- Use two-space formatting, `prefers-reduced-motion`, semantic anchors, and the existing local fonts/icons.
- The new project has no `.git`; do not initialize or invent commits just to satisfy this plan. Record evidence in `DESIGN.md`.
- Run `npm run check`, `npm run build`, and desktop/mobile browser checks before handoff.

---

### Task 1: Give each route a physical issue shell

**Files:**
- Modify: `src/layouts/Base.astro`
- Modify: `src/styles/global.css`

**Interfaces:**
- Consumes: existing `title`, `description`, `home` layout props.
- Produces: one `.paper` wrapper per route, with `data-issue` identifying the current section and a consistent visible editorial marker. The wrapper remains the only transition target in Task 2.

- [ ] **Step 1: Review current shell at desktop and mobile.** Run `npm run dev -- --port 4322` on an unused port and capture `/`, `/story/`, `/people/`, `/archive/` at 1440×900 and 390×844. Note current paper width, masthead variants, and any overflow before edits.
- [ ] **Step 2: Add route identity without changing historical content.** Derive the route family from `Astro.url.pathname` (`home`, `story`, `people`, `archive`, `about`, `not-found`). Add `data-issue={issue}` to `.paper`. Keep page H1s and body copy unchanged; use a compact issue marker in the existing `.issue-line`, with labels such as `总刊`, `历史主线`, `人物口述`, `实物档案`, `关于项目`.
- [ ] **Step 3: Make the physical paper legible at rest.** In `@layer base` and `@layer layout`, set a neutral desktop table color distinct from `--paper`, desktop outer margins, 1px paper edge and restrained two-layer shadow. `.paper` must remain natural document height, not a fixed-aspect card. At the existing mobile breakpoint, reduce outer gap/shadow and preserve at least the current content width. Keep print output white and unframed.
- [ ] **Step 4: Verify the stationary shell.** Inspect the same pages and widths; no text or navigation clipping, horizontal overflow, nested floating cards, or altered historical images. Save the visual evidence outside the old project.

### Task 2: Implement the cover/uncover transition

**Files:**
- Modify: `src/layouts/Base.astro`
- Modify: `src/styles/global.css`

**Interfaces:**
- Consumes: `.paper` from Task 1 and ordinary internal `<a>` links.
- Produces: `ClientRouter`-managed internal route transitions with separate `forwards` and `backwards` animations. Existing same-page hashes and query-only filter updates stay on the current paper.

- [ ] **Step 1: Add `<ClientRouter fallback="swap" />` inside `<head>`.** Import from `astro:transitions`. Set the root transition to `none` and apply a stable `transition:name="issue-paper"` plus `transition:animate={magazineTransition}` to `.paper`. Define the directional animation pair in the layout frontmatter, with old/new keyframe names and 600ms maximum duration. Avoid a persistent DOM clone or manual fetch/router.
- [ ] **Step 2: Define four global keyframes.** Forward: old paper holds at its current view with a subtle shadow/depth change; new paper enters from about 6–10vw right and 10–14vh down, rotates about 2–4 degrees, then lands at zero translation/rotation and normal shadow. Backward: old top paper lifts and exits toward right/down; restored paper stays aligned beneath it. Keep both opaque, set view-transition group/image-pair layering so the moving top sheet is visibly above the lower sheet, and avoid a default whole-page crossfade. If the browser clips or flattens a snapshot, use the View Transition pseudo-elements to animate the viewport snapshot, not the document-height `.paper` DOM.
- [ ] **Step 3: Scope when motion happens.** Route-family changes and person-detail routes use the sheet motion. In-page anchors such as `/#initiative` and `/story/#cycling` scroll to the target without replaying it. Query-only changes used by archive filters do not animate. Navigation to external resources or `target="_blank"` remains normal.
- [ ] **Step 4: Add accessibility and fallback CSS.** Under `prefers-reduced-motion: reduce`, disable named view-transition keyframes and use instant swap. Keep `fallback="swap"` for browsers without native View Transitions. Ensure the page remains usable during the 600ms animation and no fixed overlay traps focus.
- [ ] **Step 5: Browser-gate the mechanics before touching more UI.** Verify `/` → `/story/` → browser Back → Forward in a real browser. Check visual stacking mid-transition, titles, URL changes, restored scroll, and that a second rapid click does not leave a stuck sheet. If the chosen transition target cannot show the required two-sheet composition, revise this task's View Transition CSS before moving on.

### Task 3: Restore interactions after client navigation

**Files:**
- Modify: `src/scripts/site.ts`
- Modify: `src/scripts/archive-filter.ts`
- Modify: `src/scripts/archive-viewer.ts`
- Modify: `src/components/ArchiveViewer.astro` only if script placement must change
- Modify: `src/pages/archive.astro` only if script placement must change

**Interfaces:**
- Consumes: Astro `astro:page-load` after each page replacement.
- Produces: `initSite(): void`, `initArchiveFilter(): void`, `initArchiveViewer(): void` behavior scoped to the current DOM. The exact exported signatures may remain private if the scripts attach their own lifecycle listeners.

- [ ] **Step 1: Convert site listeners to a per-page initializer.** On each `astro:page-load`, re-query `.cover-art`, `[data-back-top]` and `[data-reading-section]`; update reading progress and scroll animation for the current page. Disconnect the prior `IntersectionObserver` and remove prior `scroll`, `resize`, and media-query listeners via `AbortController` or explicit cleanup. Ensure initial document load also initializes once.
- [ ] **Step 2: Convert archive filtering to a guarded initializer.** If `#archive-search` is absent, return without error. When present, re-read URL params and current `.archive-entry` nodes; bind input/change/reset controls exactly once for this DOM. Preserve `q`, `stage`, count, empty state, and `history.replaceState` behavior.
- [ ] **Step 3: Convert viewer to a guarded initializer.** Re-read the current `#archive-data` and dialog, bind `[data-archive]` triggers for the current page, and remove the old document click listener before rebinding. Preserve modal image, zoom, next/prev, Escape, original image, `item` deep link and focus return. Close an open dialog before the route snapshot if a navigation starts; do not close it for same-page filter interactions.
- [ ] **Step 4: Test cross-page regression paths.** From `/`, open a photo, close it, navigate to `/archive/?stage=north`, change the filter, open a visible archive and follow its historical-node link; return and repeat. Navigate through `/people/` and both person detail pages. Observe console errors, duplicate click responses, stale progress line, and broken focus restoration.

### Task 4: Finish responsive QA and handoff

**Files:**
- Modify: `src/styles/global.css` only for defects found in Task 1–3 checks
- Modify: `DESIGN.md` with this round's decisions and validation results
- Modify: `README.md` only if local running or behavior instructions actually change

**Interfaces:**
- Consumes: completed shell, transition, and interaction setup.
- Produces: a locally runnable build with recorded validation evidence; no deployment.

- [ ] **Step 1: Run static checks.** `npm run check` must finish with zero errors; `npm run build` must generate all eight routes. Address introduced failures before browser QA.
- [ ] **Step 2: Test 1440×900 and 390×844.** Inspect first viewport and scrolled content on `/`, `/story/`, `/people/`, `/archive/`, `/about/`, both person routes, and 404. Check all main navigation links, browser Back/Forward, route-specific issue marker, shadow/edge, zero horizontal overflow, and no clipped mastheads.
- [ ] **Step 3: Test motion preferences and no-script fallback.** With `prefers-reduced-motion: reduce`, cross-route navigation must be instant and all controls work. With JavaScript disabled, internal links navigate as normal static pages and key content remains readable. Verify an unsupported View Transition path falls back to immediate swap, not a frozen overlay.
- [ ] **Step 4: Capture proof and document it.** Save desktop/mobile screenshots plus a short forward/back transition capture in the independent project's `output/` or the Codex visualization directory. Add dated results, any intentional compromises, and exact command outcomes to `DESIGN.md`; do not copy generated evidence into the original project. Leave the local preview running and report its URL.

## Final Review

- Confirm no source or data file under `/Users/haoo/zunshi-website` was modified. Run `node scripts/verify-original.mjs`; if it reports existing unrelated changes, distinguish them from this task rather than reverting anything.
- Read this plan and the spec again, compare every acceptance item to a concrete browser observation, and report any unverified browser/platform separately.
