# Story Back Scroll Restoration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 修复 `/story/#cycling` 在跨刊导航后浏览器 Back 返回时的阅读位置跳动，让返回页稳定落在离开前的章节位置，同时保持现有换刊动画、历史内容和图片不变。

**Architecture:** 先在真实浏览器中记录 Back 期间的滚动值、文档高度、目标章节位置和图片加载状态，区分 Astro ClientRouter 的历史滚动恢复与图片布局变化。确认根因后只改一个最小边界：优先给会影响布局的历史图片提供稳定的 intrinsic 尺寸或等价的 CSS 占位；若证据指向路由恢复时机，则在 `astro:after-swap`/`astro:page-load` 的现有生命周期内做条件化、一次性的恢复协调。不得手动把所有 Back 强制滚回顶部或覆盖同页锚点行为。

**Tech Stack:** Astro 5.18.2, TypeScript, CSS, Astro ClientRouter View Transitions, existing browser validation workflow.

**Spec:** `docs/superpowers/specs/2026-10-05-magazine-navigation-design.md`

## Global Constraints

- 只修改 `/Users/haoo/zunshi-editorial`；`/Users/haoo/zunshi-website` 保持只读。
- 保留 `src/data/`、历史文案、人物口述和原始公开图片；不新增史料，不重编码图片。
- 先完成根因调查，再实施单一最小修复；不要把多个猜测同时合并。
- 保持同页锚点、跨路由换刊、浏览器 Forward、`prefers-reduced-motion` 和 JavaScript 关闭时的普通导航。
- 完成后运行 `npm run check` 与 `npm run build`，并在 1440×900、390×844 浏览器中验证。
- 将结果和未覆盖项记录到 `DESIGN.md`；不部署、不初始化 Git。

---

### Task 1: Reproduce and instrument the Back jump

**Files:**
- Read: `src/layouts/Base.astro`
- Read: `src/components/ArchivePhoto.astro`
- Read: `src/pages/story.astro`
- Read: `src/styles/global.css`
- Modify temporarily outside committed source or use browser console; remove temporary artifacts before handoff.

**Interfaces:**
- Consumes: existing `/story/`, `/people/`, `#cycling`, Astro ClientRouter lifecycle, and browser history.
- Produces: timestamped evidence for navigation start, Back restoration, image `complete`/`naturalWidth`, `document.documentElement.scrollHeight`, `window.scrollY`, `#cycling.getBoundingClientRect().top`, and target image geometry.

- [ ] **Step 1: Start the local server on an unused port.**

Run:

```bash
npm run dev -- --port 4322
```

Expected: Astro serves the independent project at `http://127.0.0.1:4322/`.

- [ ] **Step 2: Reproduce at 1440×900.**

Flow: `/story/` → click the directory link to `#cycling` → wait for the section/image to settle → click sticky `人物口述` → wait for route transition → browser Back. Record the stable pre-navigation and post-Back values. The existing repro is approximately `scrollY≈2423`, `#cycling.top≈160` before navigation and `scrollY≈1955`, `#cycling.top≈629` after Back.

- [ ] **Step 3: Observe the full Back interval.**

Sample every animation frame or at 50–100ms intervals until 2s after `popstate`/`astro:page-load`. For each sample record:

```js
{
  t,
  scrollY: window.scrollY,
  height: document.documentElement.scrollHeight,
  cyclingTop: document.querySelector('#cycling')?.getBoundingClientRect().top,
  imageComplete: [...document.querySelectorAll('#cycling img')].map((img) => img.complete),
  imageWidth: [...document.querySelectorAll('#cycling img')].map((img) => img.naturalWidth),
}
```

- [ ] **Step 4: Decide the root-cause branch before editing.**

Use the evidence:

- If `scrollHeight`/target top changes when the image becomes complete and the image has no reserved geometry, root cause is image-induced layout shift.
- If geometry is stable before/after image completion but `scrollY` is restored at the wrong lifecycle phase, root cause is ClientRouter/browser history restoration timing.
- If neither changes, inspect the existing `scroll-behavior: smooth`, transition pseudo-elements, and hash scroll timing; do not guess.

Deliverable: a short root-cause note in the agent handoff and a single selected hypothesis.

### Task 2: Implement the minimal root-cause fix

**Files:**
- Modify only the files implicated by Task 1, most likely `src/components/ArchivePhoto.astro` and/or `src/styles/global.css`, or the smallest relevant lifecycle script.
- Do not change `src/data/` or historical copy.

**Interfaces:**
- Consumes: confirmed root cause and measurements from Task 1.
- Produces: stable Back restoration for the story flow without changing forward navigation or same-page anchors.

- [ ] **Step 1: Add one failing verification case.**

Use a temporary browser script or documented manual assertion that fails before the fix: after the Back flow settles, `#cycling` top must be within 80px of its pre-navigation top, and `scrollHeight` must stop changing after the page-load settle window.

- [ ] **Step 2: Make one minimal change.**

If image layout shift is confirmed, pass intrinsic `width`/`height` metadata for `ArchivePhoto` or add a ratio-preserving wrapper for the affected image classes. Keep rendered dimensions, captions, and object-fit behavior unchanged.

If lifecycle timing is confirmed, add a narrowly scoped restoration guard keyed to a real popstate/back navigation and wait for the current page’s layout to settle before one `scrollTo` using the browser-saved position. Do not intercept ordinary hash navigation or set a global scroll position.

- [ ] **Step 3: Re-run the failing case and inspect for collateral changes.**

Expected: the Back landing position is close to the pre-navigation position, target geometry remains stable, and no visible jump occurs during the settle window.

### Task 3: Regression validation and documentation

**Files:**
- Modify: `DESIGN.md`
- Remove: all temporary scripts or logs created for diagnosis.
- Modify CSS/component/script only if a regression is directly observed.

- [ ] **Step 1: Run static checks.**

```bash
npm run check
npm run build
```

Expected: both succeed; build emits all existing static routes.

- [ ] **Step 2: Validate desktop and mobile Back flows.**

At 1440×900 and 390×844 verify `/story/` → `#cycling` → `/people/` → Back. Record pre/post `scrollY`, target top, and whether document height changes after restoration.

- [ ] **Step 3: Validate adjacent navigation behavior.**

Check `/story/#cycling` direct load, same-page directory links, Forward after Back, `/people/` detail navigation, and reduced-motion mode. Confirm the existing magazine layering rule remains intact.

- [ ] **Step 4: Update `DESIGN.md`.**

Append a dated entry with: confirmed root cause, exact changed files, desktop/mobile readings, `npm run check`/`npm run build` outcomes, and any still-unverified browser/platform items. Preserve the existing 2026-10-05 magazine navigation record.

## Final Review

- Confirm no file under `/Users/haoo/zunshi-website` changed.
- Re-read this plan and compare every acceptance item to a concrete browser observation.
- Report any remaining Safari/Firefox, physical-device, reduced-motion, or no-JavaScript gaps explicitly.
