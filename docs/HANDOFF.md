# Handoff Spec: MEPC Landing Page

Developer reference for the Mauritanian Energy Pioneers Club website. Everything here describes the code as built in `index.html`, `styles.css` and `script.js`. When this document and the code disagree, the code wins. Please update this file in the same commit.

---

## Overview

**What it is:** a single-page, bilingual (English default, Arabic RTL) landing site for a student club at the University of Nouakchott, founded in 2026.

**Who it serves:**
1. University of Nouakchott students deciding whether to join. Their primary task is the membership form.
2. Partners and visitors looking for who MEPC is and how to reach it.

Many visitors arrive from the club's Facebook page, often inside Facebook's in-app browser on a phone with mobile data. That shapes three decisions:
- light assets
- a WhatsApp channel for applications, alongside email
- a copy-paste fallback when neither app opens

**Stack:** static HTML5, CSS3 and vanilla JS. No build step, no backend, no dependencies beyond Google Fonts. It is deployed on Vercel as a static site (root `index.html`).

**Section order:** Nav → Hero (`#top`) → About + Leadership (`#about`) → What We Do (`#what-we-do`) → Join (`#join`) → Archives (`#archives`) → Contact (`#contact`) → Footer.

The surfaces alternate dark, light, paper, dark, light, paper, dark. This keeps each section visually distinct without dividers.

---

## Layout

| Element | Spec | Why |
|---|---|---|
| Container | `max-width: 1280px`, inline padding `--gutter` | Comfortable line lengths at desktop sizes |
| Hero | Full-bleed background. Content limited to 1440px via `padding-inline: max(gutter, (100% − 1440px)/2 + gutter)` | No white bands on wide (1920px) screens |
| Hero grid | 2 columns `1.05fr / 1fr`. Copy is on the inline-start side, logo on the inline-end side | Mirrors automatically in RTL |
| Section rhythm | `padding-block: 128px` (96px ≤960px) | Airy at section scale, compact inside components |
| Card gutters | `24px` everywhere | One consistent rhythm |
| Alignment | Start-aligned everywhere (left in EN, right in AR). Nothing is centred except the hero logo on mobile | Start alignment reads naturally in both directions |

**Spacing scale (8px grid):** 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128.

---

## Design Tokens Used

### Colour (`:root` in `styles.css`)

| Token | Value | Usage |
|---|---|---|
| `--color-forest` | `#122314` | Hero, Join and footer backgrounds; text on green buttons |
| `--color-ink` | `#273f2b` | Primary text on light surfaces; dark button fill |
| `--color-leaf` | `#58b237` | **Accent.** Primary buttons, hero emphasis line, active nav, icons. Taken from the MEPC logo |
| `--color-leaf-hover` | `#4a9a2e` | Hover state of green buttons |
| `--color-active-text` | `#2f7a1f` | Green *text* on light surfaces (AA 5.3:1 on white) |
| `--color-mint` | `#e6f1dc` | Hover fill of linked archive tiles |
| `--color-paper` | `#f2f5eb` | Light section bands, cards, fallback panel |
| `--color-white` | `#ffffff` | Light canvas, form card, text on dark |
| `--color-sage` | `#b7bda5` | Secondary text on dark surfaces; dashed placeholder borders |
| `--color-muted` | `#5f6455` | Secondary text on light surfaces (AA 6.1:1 on white) |
| `--color-body` | `#30322a` | Paragraph text on light surfaces |
| `--color-rule` | `#d9deca` | Hairline dividers and borders |
| (literal) | `#c62828` | Form error text and invalid input border |
| (literal) | `#dde1e7` | Default input border |

**Contrast rules:**
- Text on `--color-leaf` is always `--color-forest` (6.1:1). Never use white or ink, because both fail AA.
- Green text on light surfaces uses `--color-active-text`, never `--color-leaf` (2.6:1).
- Every text pair in the build meets WCAG AA, 4.5:1 or better.

**Logo colour:** the source logo is Display P3. The shipped `assets/mepc-logo.webp` is converted to sRGB, so it renders identically in every browser. If you re-export the logo, convert P3 → sRGB first (see `README.md`), or it will look dull in some browsers and neon in others.

### Typography

| Role | Family | Size / line-height | Weight | Notes |
|---|---|---|---|---|
| Display (`.display`) | Lilita One | hero `clamp(56px, 7.2vw, 104px)` / 0.9; section `clamp(44px, 6vw, 80px)` | 400 | Uppercase, `-0.01em` tracking |
| Display, mobile ≤560px | Lilita One | hero `clamp(40px, 12vw, 64px)`; section `clamp(42px, 13vw, 56px)` | 400 | Longest word "MAURITANIA'S" must fit at 360px |
| Leadership heading | Lilita One | `clamp(36px, 4vw, 56px)` / 0.86 | 400 | Uppercase |
| Card heading (`.card-heading`) | Inter | 24px / 1.3 | 600 | Sentence case |
| Lead (`.lead`) | Inter | 18px / 1.5 | 400 | |
| Body | Inter | 16px / 1.5 (long copy 1.75) | 400 | |
| Hero support | Inter | `clamp(17px, 1.6vw, 20px)` / 1.5 | 400 | Max width 560px |
| Action (`.btn`) | Inter | 16px / 1.5 | 500 | |
| Small / hint / status | Inter | 14–15px | 400–600 | |
| **Arabic, all roles** | Tajawal | same sizes | display 800, card 700 | No uppercase, `letter-spacing: 0`, display line-height 1.15 (hero 1.12), body 1.9 |

Fonts load from Google Fonts with `display=swap`. Fallbacks: `"Arial Narrow", Arial` for display; `Arial` for body.

### Radius

| Token | Value | Usage |
|---|---|---|
| `--radius-action` | 28px | All capsule buttons, language switch |
| `--radius-nav` | 40px | Navigation capsule |
| `--radius-shell` | 24px | Founder card, board panel, archive tiles, mobile menu |
| `--radius-inner` | 16px | Activity cards, founder caption, fallback panel |
| `--radius-card` | 8px | Value (pillar) cards |
| (literal) | 32px / 24px mobile | Join form card |
| (literal) | 10px | Inputs and textarea |

---

## Components

| Component | Variant | Content / props | Notes |
|---|---|---|---|
| Nav capsule | transparent → forest on scroll | logo, 5 section links, EN/AR switch, Join CTA, hamburger | Fixed. 72px high (64px ≤560px). Gains a forest fill and shadow after 40px of scroll |
| Button `.btn` | `.btn-primary` | Leaf fill, forest text | Main CTA on dark surfaces |
| | `.btn-glass` | 12% white on dark, `backdrop-filter: blur(24px)` | Secondary action on dark surfaces |
| | `.btn-submit` | Ink fill, white text | "Send by email" |
| | `.btn-whatsapp` | Leaf fill, forest text | Hidden when `WHATSAPP_NUMBER` is empty; the email button then spans the full width |
| | `.btn-copy` | Ink fill, white text | Inside the fallback panel |
| Language switch | segmented, 2 options | `EN` / `عربي` | `aria-pressed` shows the active language. Each button has its own `lang` |
| Value card `.pillar` | — | title + 1 sentence | Paper fill |
| Founder card `figure.founder` | — | photo (`object-position: center 20%`), name, role | Caption is a frosted forest panel inset 8px |
| Board slot `.board-slot` | placeholder | silhouette + "Board member" | Dashed sage border. Replace with `.board-member` (solid, white) when real; see the comment in `index.html` |
| Activity card `.activity` | — | icon panel (4:3, forest gradient, leaf-coloured 64px SVG) + title + 1 sentence | 4 cards |
| Form field `.field` | default / focus / invalid | label, input, optional hint, error line | See states below |
| Archive tile `.archive-tile` | coming soon / linked | title + status | An `<a>` without `href` until `ARCHIVE_LINKS[key]` is set; then it opens Google Drive in a new tab |
| Contact list `dl.contact-list` | — | 4 label/value rows | Values that are links (email, phone, Facebook) are underlined in green |
| Fallback panel `.form-fallback` | hidden / shown | text, email link, read-only textarea (9 rows), Copy button | Shown after every valid submit |

---

## States and Interactions

| Element | State | Behaviour |
|---|---|---|
| Any link or button | `:focus-visible` | `outline: 3px solid var(--focus-ring)`, `outline-offset: 3px`. The ring is ink on light surfaces and white on dark ones (header, hero, Join copy, footer). It follows the element's own radius |
| `.btn-primary`, `.btn-whatsapp` | hover | Background → `--color-leaf-hover`, 0.2s |
| `.btn-submit`, `.btn-copy` | hover | Background → `#3e5b43`, 0.2s |
| `.btn-glass` | hover | Background → 18% white |
| Nav link | hover / current section | Text → leaf. Current section is tracked by IntersectionObserver (band 45–50% of viewport) |
| Nav capsule | scrolled > 40px | Forest fill and shadow, 0.3s |
| Hamburger (≤860px) | open | Menu fades and slides down 8px, 0.3s. Bars morph to an ×. `aria-expanded="true"` |
| Mobile menu | close triggers | Link click, Escape (focus returns to the hamburger), click outside |
| Mobile menu | closed | `visibility: hidden`, so links are not tabbable and not read by screen readers |
| Input | focus | Border → leaf, 3px leaf ring at 35% |
| Input | invalid | Validated on blur (if not empty) and on submit. Red border, `aria-invalid="true"`, error text below. Re-validates on each keystroke while invalid |
| University number | input | Spaces are stripped and letters uppercased while typing (`c31202` → `C31202`) |
| Form | submit with errors | Every field is validated; focus moves to the first invalid field |
| Form | submit valid, email | Status "Your email app is opening…", fallback shown, `mailto:` opens |
| Form | submit valid, WhatsApp | Status "WhatsApp is opening…", fallback shown, `wa.me` opens in a new tab (same tab if pop-ups are blocked) |
| Form | edit after submit | Status and fallback clear on the next keystroke |
| Copy button | click | Copies the application; the label reads "Copied" for 2s. If the clipboard is unavailable, the text is selected for manual copy |
| Language switch | click | All `data-i18n` text, `aria-label`s, alt text, page title, `lang` and `dir` update in place. Visible errors re-translate. The choice is saved to localStorage |
| Archive tile (linked) | hover | Fill → mint |

### Validation rules

| Field | Rule | Error (EN) |
|---|---|---|
| Full name | ≥ 2 words, ≥ 4 characters | Enter your full name. |
| Email | `x@y.zz` | Enter a valid email address, for example name@example.com. |
| Phone | 8 digits starting 2, 3 or 4 (Mattel, Mauritel, Chinguitel), optional `+222`, `222` or `00222`; spaces, dots and dashes ignored | Enter an 8-digit Mauritanian number, with or without +222. |
| University number | `C` + 5 digits | Enter C followed by 5 digits, for example C31202. |

---

## Responsive Behaviour

| Breakpoint | Changes |
|---|---|
| > 1180px | Default desktop layout. Activities and archives use 4 columns |
| ≤ 1180px | Activities and archives → 2 columns. Nav links tighten (14px) |
| ≤ 960px | Gutter 24px. Hero stacks (copy, then logo centred, max 480px). About, Leadership, Join, Contact and footer stack. Pillars → 1 column. Founder card → 4:5 ratio, max 480px. Section padding 96px |
| ≤ 860px | Nav links collapse into the hamburger dropdown |
| ≤ 640px | Nav "Join MEPC" button hidden; "Join MEPC" appears as a green item in the mobile menu instead |
| ≤ 560px | Gutter 16px. Nav 64px. Hero buttons full width. Activities, archives and board slots → 1 column. Form padding 28/20px. Form buttons stack. Contact rows stack label over value |

Tested with no horizontal overflow at 360, 390, 768, 1280, 1440 and 1920px, in EN and AR.

---

## Right-to-left (Arabic)

- `html[dir="rtl"]` is set by JS. The layout uses grid/flex plus logical properties (`padding-inline`, `inset-inline`, `margin-inline`), so everything mirrors with **no RTL-specific layout overrides**. Do not add `row-reverse` or `justify-self` overrides; the review found they double-mirror.
- LTR islands: the email, phone and university-number inputs and the email/phone links carry `dir="ltr"`. In RTL, LTR inputs are right-aligned so the field still feels Arabic.
- Typography switches to Tajawal (see Typography).
- Placeholders that are data (`+222 XX XX XX XX`, `C31202`) stay in Latin digits on purpose: that is what the user must type.

---

## Edge Cases

- **Empty archives:** a tile without a link shows "Coming soon" and is not focusable or clickable. Adding a URL in `ARCHIVE_LINKS` turns it into a link.
- **Empty board:** four dashed placeholder slots and "The board will be announced soon." Replace slots one at a time. The 2-column grid accepts any number of members.
- **No WhatsApp number:** set `WHATSAPP_NUMBER = ""`. The WhatsApp button hides and the email button fills the row.
- **No email or WhatsApp app (for example a desktop without a mail client, or Facebook's in-app browser):** the fallback panel always appears with the full application text and a Copy button.
- **Long text:** headings wrap naturally, with no truncation anywhere. Arabic strings run about 10–20% longer and are tested at 360px. Card copy is one sentence; keep new copy under about 140 characters per card so card heights stay similar.
- **No JavaScript:** all content is visible (reveal animations only hide content when the `js` class is present). Language stays English. The contact email shows as `moussamed06 [at] icloud.com` without a link. The form cannot submit.
- **Slow connection:** fonts use `swap`, so text shows immediately in fallbacks. The founder photo is `loading="lazy"`. Total page weight is about 0.4 MB plus fonts.
- **localStorage blocked (private mode):** the language works but isn't remembered.
- **Local preview:** Vercel Analytics is skipped on localhost, private IPs and `.local` hosts, so no 404 appears in the console.

---

## Animation / Motion

| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Hero copy (headline, text, buttons) | page load | fade + rise 24px, staggered 0 / 0.1 / 0.2s | 0.9s | `cubic-bezier(.2,.7,.2,1)` |
| Hero logo | page load | fade + rise 24px + scale 0.97 → 1 | 1.4s | same |
| Hero rings | page load | fade | 1.6s (+0.2s delay) | ease |
| Section blocks `.reveal` | 15% in viewport, once | fade + rise 24px | 0.8s | same |
| Nav capsule fill | scroll > 40px | background + shadow | 0.3s | ease |
| Mobile menu | open/close | fade + 8px slide | 0.3s | ease / same |
| Buttons, links | hover | colour/background | 0.2s | ease |
| Anchor navigation | link click | smooth scroll; `scroll-padding-top: 112px` clears the fixed nav | browser | — |

`prefers-reduced-motion: reduce` turns off all animations and transitions and smooth scrolling, and shows reveal content immediately.

---

## Accessibility Notes

- **Focus order:** skip link → logo → nav links (desktop) → EN → عربي → Join MEPC / hamburger (mobile) → hero buttons → page content in visual order → footer links.
- **Skip link:** "Skip to content" appears top-left (top-right in RTL) on focus and jumps to `#main`.
- **Landmarks:** `header`, `nav[aria-label="Primary"]`, `main`, `footer` with `nav[aria-label="Footer"]`. All aria-labels are translated.
- **Headings:** one `h1` (hero); `h2` per section; `h3` for cards and leadership.
- **Images:** the hero logo is decorative (`alt=""`, `aria-hidden`). The nav logo has `alt=""` because the link carries `aria-label`. The footer logo is "MEPC logo" / "شعار MEPC". The founder photo has `alt=""` because the caption directly below names him.
- **Form:** every input has a `<label>`. Hints and errors are linked with `aria-describedby`, errors use `aria-live="polite"`, invalid fields get `aria-invalid`. The submit status is `role="status"`.
- **Menu:** the hamburger has a translated `aria-label`, `aria-controls="nav-links"` and `aria-expanded`.
- **Language buttons:** `aria-pressed`, `lang`, and `aria-label` ("English" / "العربية").
- **Contrast:** all text meets WCAG AA (see Colour).
- **Touch targets:** buttons are 48–52px high; the language-switch buttons have about 40px effective height inside a 48px group.
