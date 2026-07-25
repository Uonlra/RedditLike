# Design — RedditLike

A locked design system for this app. Every page redesign reads this file before
emitting code. Do not regenerate per page — extend or amend this file when the
system needs to grow.

## Brief (locked)

- **Audience** · Community users seeking answers, sharing knowledge, starting discussions; they care about post presentation and replies.
- **Primary use** · Compose and publish a post.
- **Tone** · austere
- **Surface** · light (not dark)

## Genre

modern-minimal (austere voice)

## Macrostructure family

- Marketing pages: n/a (product is the app)
- App pages: **Workbench** — fixed top chrome, single primary column (feed / thread / composer), optional quiet side meta on community pages only
- Content pages: same Workbench; typography and list rhythm only

Variation knobs within Workbench: section density, presence of right rail (community about only), expanded vs compact post chrome.

## Theme (light · austere)

Near-white paper, charcoal ink, hairline rules, one low-chroma ink-blue accent for focus/links/primary fill. No orange brand identity. No decorative gradients.

| Token | Value |
| --- | --- |
| `--color-paper` | `oklch(99% 0.002 95)` |
| `--color-paper-2` | `oklch(97% 0.003 95)` |
| `--color-paper-3` | `oklch(94% 0.004 95)` |
| `--color-ink` | `oklch(18% 0.008 95)` |
| `--color-ink-2` | `oklch(42% 0.01 95)` |
| `--color-ink-3` | `oklch(55% 0.008 95)` |
| `--color-rule` | `oklch(90% 0.004 95)` |
| `--color-rule-strong` | `oklch(82% 0.006 95)` |
| `--color-accent` | `oklch(38% 0.09 255)` |
| `--color-accent-ink` | `oklch(99% 0.002 95)` |
| `--color-focus` | `oklch(45% 0.12 255)` |
| `--color-upvote` | `oklch(55% 0.12 45)` |
| `--color-downvote` | `oklch(52% 0.1 255)` |
| `--color-danger` | `oklch(52% 0.14 25)` |
| `--color-success` | `oklch(48% 0.1 145)` |

Hex bridges (implementation): paper `#fafaf8`, paper-2 `#f3f3f0`, ink `#1c1c1a`, rule `#e4e4e0`, accent `#2a3f66`.

## Typography

- Display / body: **Inter Variable**, weight 500–600 for titles, 400 for body (single-family austere stack)
- Mono: system mono for technical metadata only
- Display tracking: `0`
- App chrome: 12–14px
- Feed body: 14–15px
- Card titles: 16–18px, weight 500–600
- Page titles: 22–28px max (no oversized display inside app)

## Spacing

4-point named scale in `tokens.css` / `src/index.css`. Use named tokens only.

`--space-1` 4px · `--space-2` 8px · `--space-3` 12px · `--space-4` 16px · `--space-5` 24px · `--space-6` 32px · `--space-7` 48px

## Radius

Austere: small only. `--radius-xs` 2px · `--radius-sm` 4px · `--radius-md` 6px. Prefer square-ish controls; no large pills except optional search field.

## Motion

- Easings: `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`
- Durations: short 160ms, medium 220ms
- Reveal: none by default (motion-cut project)
- Reduced-motion: opacity-only ≤ 150ms
- Animate only `opacity` and `transform`

## Microinteractions stance

- Silent success (no celebratory toasts)
- Hover tooltip delay 800ms; focus 0ms
- Primary create path always one click from nav
- Vote and comment feedback is state color + count only

## CTA voice

- **Primary** (发帖 / 发布 / 创建社区): solid near-ink or accent fill, text paper, height 36–40px, radius sm, weight 600, copy verb-first (发布, 创建社区, 评论)
- **Secondary**: hairline border on paper, ink text, hover paper-3
- **Ghost / icon**: transparent, hover paper-3, ink-2 icons

## Nav

N-austere app bar: 52px height, paper background, bottom hairline, wordmark (text only — no Reddit mascot), center search, right cluster create + profile + auth. No mega-menu.

## Feed / post card

- Card: paper surface, 1px rule border, radius sm, padding 12–16px
- Zones: compact vote column | meta row | title/body | footer actions
- Title is the scan target; body muted secondary
- Hover: border → rule-strong (no shadow lift)
- Comments: quiet stacked rows, hairline top, no nested heavy boxes

## Vote controls

- Compact icon buttons, default ink-3
- Active upvote / downvote use semantic colors only on icon + count
- Fixed min-width so counts do not shift layout

## What pages MUST share

- Wordmark treatment and nav height
- Light paper / ink / rule / accent tokens
- Inter Variable stack
- CTA voice and radius scale
- Feed card structure and vote column language

## What pages MAY differ on

- Right rail only on community pages
- Expanded post view (full title size, inline comments)
- Composer is a single-column form page (Workbench, denser padding)

## Per-page allowances

- App pages MUST NOT use marketing enrichment, heroes, gradients, or Lottie
- Empty / loading / error states required on every data view

## What was removed from the previous UI

- Reddit orange identity and FaReddit mascot branding
- Light-gray `#dae0e6` canvas + white cards that fought dark tokens
- Heavy blue CTA blocks and multi-color chrome
- Decorative top gradient on body

## Exports

See `tokens.css` and `src/index.css` `@theme` block. Source of truth for runtime is `src/index.css`; `tokens.css` is the portable mirror.
