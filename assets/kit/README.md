# Antler website kit v2

For the tryantler.com website build. Antler is the AI that grows restaurants. This kit carries the v1 foundations (logo, lockups, 31 service icons, backgrounds) and adds the pieces the build asked for. Nothing in here is published.

Direction: navy-led. Ink `#0D1326` and `#0A1230`, canvas `#F6F4F0`, white cards, Antler blue `#2F6BFF` (`#2D68F7` for buttons with white text), danger `#C42B3B`. Newsreader for headlines, Hanken Grotesk for text. Polished, product-led SaaS. No green, no amber, no orange. Sentence case. Main call to action: **Run my free AI audit**.

Mock-up data uses Maira Mediterranean Grill and is labelled "Sample". Only the approved proof points are used: Trusted by 1,000+ restaurants; Wicked Sushi +$4.5M online sales, 4 locations; Tulsi Indian Cuisine +$2.8M, 3 locations; Aunthentikka Indian Cuisine +$2.5M, 4 locations; Maira Mediterranean Grill +$2.3M, 3 locations; 0% commission on direct orders; delivery apps keep up to 30%. Anything else that would be a number or a quote is a marked placeholder such as `[XX]` or `[Quote placeholder]`.

## Characters

The agent characters are approved (style A, soft deer mascots: Builder the cook, Marketer the host, Analyst the manager, and the Receptionist, the AI Phone agent, ids `phone-*`). They live in `characters/`; see `characters/README.md` for files, sizes and rules. The rejected earlier line-deer agents are not in this kit. The component sheet uses the approved avatars for "Built by Builder", "Run by Marketer" and "From Analyst". The home hero reference layouts use the approved characters: each AI console step shows the 24px light avatar of the agent doing it (Reading the Google profile and Comparing nearby competitors: Analyst; Writing menu and search pages and Building the website: Builder; Drafting the first campaign: Marketer), and the website preview shows Builder in the working pose on desktop, or the Builder avatar at 32px on phone where space is tight. The service page top has no agent spot. On the component sheet, the console footer shows Builder working and the AI assistant card shows the Receptionist avatar.

## 1. Logo and favicon

- Marks and lockups: `logo/antler-mark-*.svg`, `logo/antler-lockup-*.svg`, carried over from v1.
- Browser tab icons use the small mark, the deer's head and antlers drawn heavier so it holds at 16px: `logo/favicon.svg` (same as `logo/favicon-small.svg`), `logo/favicon-16.png`, `logo/favicon-32.png`.
- Large icons keep the full deer: `logo/apple-touch-icon-180.png`, `logo/icon-512.png`. The v1 versions of these two files were broken images, so both were re-exported from `logo/app-tile.svg`.
- `logo/favicon-test-sheet.png` shows before and after at real size and enlarged 6x, the large icons, and a browser tab.
- Suggested markup: `<link rel="icon" href="/favicon-32.png" sizes="32x32"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon-180.png">`
- Don't use the small mark above 48px; use the full deer mark there.

## 2. Fonts

All woff2, Latin subset. Only the files in use ship.

| File | Family | Weights available | Used at |
|---|---|---|---|
| `fonts/Newsreader-Latin-Variable.woff2` | Newsreader | 200 to 800 (variable) | 500 for all headlines |
| `fonts/Newsreader-Italic-500-Latin.woff2` | Newsreader | italic 500 | italic 500 for the accent phrase in a headline |
| `fonts/HankenGrotesk-Latin-Variable.woff2` | Hanken Grotesk | 100 to 900 (variable) | 400 body, 500 labels and nav, 600 buttons and chips, 700 strong labels |

`tokens.css` declares the three `@font-face` rules with paths relative to the kit root, plus `--font-display` and `--font-text`.

## 3. Status palette

No green or amber. Each pair is text on its own tint, measured with WCAG relative luminance.

| Role | Text | Tint | Contrast | Chips |
|---|---|---|---|---|
| positive | `#0F5666` | `#DDEEF1` | 6.91:1 | Live, In sync, Fixed |
| attention | `#7A3A63` | `#F5E6EF` | 6.68:1 | Flagged, Waiting for you |
| neutral | `#454D60` | `#E9E6E0` | 6.79:1 | Draft, Paused, Queued |
| new | `#1B44B8` | `#E3EBFF` | 6.86:1 | New |
| danger | `#A8232F` | `#FBE6E8` | 5.97:1 | errors |

On navy: positive `#8FD3DE` on `#12303A` (8.31:1), attention `#E3AFCB` on `#3A2233` (7.73:1), neutral `#C9CFDC` on `#1B2547` (9.59:1), new `#A9C2FF` on `#172554` (8.29:1).

Tokens: `--status-<role>-fg`, `--status-<role>-bg` and the `--status-<role>-*-dark` versions. Classes: `.chip-status` with `.chip-positive`, `.chip-attention`, `.chip-neutral`, `.chip-new`, `.chip-danger`; add `.on-navy` on navy. Never rely on colour alone; the chip always carries its word.

## 4. Card surfaces

Five approved quiet surfaces so a grid of cards isn't flat: `--surface-white` `#FFFFFF`, `--surface-sky` `#E9F0FF`, `--surface-mist` `#E6ECF5`, `--surface-stone` `#EEEBE5`, `--surface-navy` `#0D1326`. Slate body text on sky, mist and stone measures 5.86:1, 5.64:1 and 5.63:1. Classes `.surface-white`, `.surface-sky`, `.surface-mist`, `.surface-stone`, `.surface-navy`. The component sheet has a six-card demo. Use navy for at most one card in a group.

## 5. Components

`components/component-sheet.html` (also `.png` and `.pdf`) keeps every v1 component and adds: status chips on light and navy with the contrast table; the six-card surfaces demo; section header (left and centred); tabs (pill and line); three-step row; phone frame; AI activity console with steps ticking off; review card with an AI-drafted reply and Approve and Edit buttons; Google listing card (rating, address, hours and phone are placeholders); AI assistant answer card; table rows with status chips; Services mega menu (4 groups) and the phone menu; results and case study card; comparison table (Antler vs delivery apps, approved facts only); logo strip; blue CTA band with the audit input.

Mega menu groups are a proposal to confirm: Get found, Take orders, Bring guests back, Run and grow. The logo strip uses the four approved restaurants set as Newsreader wordmarks until approved logo files arrive.

## 6. Reference layouts

`layouts/` holds the home hero and the top of a service page (Restaurant SEO), each at 1440px and 390px, as HTML, a clean PNG and an annotated spec PNG. The 390 versions are laid out for a phone, not scaled down: 20px side margins, smaller H1, stacked audit input with a full-width button, and no horizontal overflow. Desktop: 1216px content, 112px side margins, 64px nav; H1 Newsreader 500 64/67 (service 56/58), lead 19/29. On the spec images red marks spacing and blue marks type sizes.

## 7. Icons

- `icons/`: 31 service icons from v1. `kitchen-tablet` is one plain tablet receiving orders.
- `icons/utility/`: 19 utility icons in the same style (24 grid, 1.75 stroke, `currentColor`, `fill="none"`, kebab-case): check, arrow-right, chevron-down, plus, minus, menu, close, phone, clock, camera, lock, pin, bell, calendar, pencil, sparkle, star-filled (filled), play, external-link.
- `icons/icon-sheet.png`: all of them, utility icons at 16, 24 and 40px and on navy.

## 8. Food photo treatment

Tokens `--photo-radius` 16px (`--photo-radius-sm` 8px, `--photo-radius-lg` 24px), crop ratios 1:1, 4:3, 3:2, 16:9 and 4:5, `--photo-overlay` (a navy gradient from transparent at 38% to 72% at the bottom, for text on a photo), `--photo-placeholder` `#E6E2DA`. Classes: `.photo` plus `.photo-thumb`, `.photo-square`, `.photo-wide`, `.photo-hero`, `.photo-story`, `.photo-overlay`, `.photo-caption`, `.photo-placeholder`. Demo: `photos/photo-treatment.png`. Photos are CC0; credits in `photos/credits.json`.

## 9. Motion

`motion/motion.css` and `motion/motion.js`:
- Scroll reveal: 640ms, `cubic-bezier(.16,1,.3,1)`, 16px rise, 80ms stagger (at most 5 items), triggers at 15% visible.
- AI console steps: one step every 900ms; spinner 800ms linear; check 240ms; text change 320ms.
- Chat answer: typing dots on a 1000ms cycle, 300ms minimum, then 22ms per character, capped at 2400ms; caret blink 900ms; settle 200ms.
- Under `prefers-reduced-motion: reduce` everything shows in its finished state with no movement.

`motion/motion-demo.html` is the live demo; `motion-demo.png` and `motion-demo-reduced.png` are stills.

## 10. Backgrounds and share image

`backgrounds/` keeps the v1 swoosh divider, tine field tile and helpers. `og/og-image-1200x630.png` is the share image without characters.

## Open points

- Mega menu group names and which services go in each are a proposal.
- Logo strip: wordmarks until approved restaurant logo files arrive.
- Comparison table: the delivery-app cell for menu updates is a placeholder to confirm.

## Files (291)

### Root (2)

- `README.md`: this file
- `tokens.css`: design tokens (v2.0): colour, type, spacing, radius, shadow, status, surfaces, photo, motion references, @font-face

### Logo and favicon (19)

- `logo/antler-lockup-blue.svg`: deer + wordmark in Antler blue
- `logo/antler-lockup-dark.svg`: deer + wordmark for navy backgrounds
- `logo/antler-lockup-light.svg`: deer + wordmark for light backgrounds
- `logo/antler-lockup-mono.svg`: deer + wordmark, one colour
- `logo/antler-mark-dark.svg`: full deer mark for navy backgrounds
- `logo/antler-mark-light.svg`: full deer mark for light backgrounds
- `logo/antler-mark-mono.svg`: full deer mark, one colour
- `logo/app-tile.svg`: app icon: full white deer on a navy rounded tile
- `logo/apple-touch-icon-180.png`: 180px home-screen icon, full white deer on navy (re-exported from app-tile.svg)
- `logo/favicon-16.png`: 16px small mark
- `logo/favicon-32.png`: 32px small mark
- `logo/favicon-small.svg`: same file as favicon.svg, kept as the explicit small-size name
- `logo/favicon-test-sheet.html`: favicon test sheet source
- `logo/favicon-test-sheet.png`: favicon test sheet: before/after at real size and 6x, large icons, browser tab
- `logo/v1-reference/v1-favicon-16.png`: v1 favicon 16px, used only in the test sheet's Before column
- `logo/v1-reference/v1-favicon-32.png`: v1 favicon 32px, used only in the test sheet's Before column
- `logo/v1-reference/v1-favicon-full-deer.svg`: v1 full-deer favicon, used only in the test sheet's Before column
- `logo/favicon.svg`: small mark (deer head and antlers) for browser tabs
- `logo/icon-512.png`: 512px manifest icon, full white deer on navy (re-exported from app-tile.svg)

### Fonts (5)

- `fonts/HankenGrotesk-Latin-Variable.woff2`: text, used at 400, 500, 600, 700
- `fonts/HankenGrotesk-OFL.txt`: Hanken Grotesk licence (OFL)
- `fonts/Newsreader-Italic-500-Latin.woff2`: headline accent phrases, italic 500
- `fonts/Newsreader-Latin-Variable.woff2`: headlines, used at weight 500
- `fonts/Newsreader-OFL.txt`: Newsreader licence (OFL)

### Components (3)

- `components/component-sheet.html`: component sheet source
- `components/component-sheet.pdf`: component sheet PDF
- `components/component-sheet.png`: component sheet render

### Reference layouts (12)

- `layouts/home-hero-1440-spec.png`: home hero, desktop, annotated
- `layouts/home-hero-1440.html`: home hero, desktop
- `layouts/home-hero-1440.png`: home hero, desktop, clean
- `layouts/home-hero-390-spec.png`: home hero, phone, annotated
- `layouts/home-hero-390.html`: home hero, phone
- `layouts/home-hero-390.png`: home hero, phone, clean
- `layouts/service-top-1440-spec.png`: service page top, desktop, annotated
- `layouts/service-top-1440.html`: service page top (Restaurant SEO), desktop
- `layouts/service-top-1440.png`: service page top, desktop, clean
- `layouts/service-top-390-spec.png`: service page top, phone, annotated
- `layouts/service-top-390.html`: service page top, phone
- `layouts/service-top-390.png`: service page top, phone, clean

### Icons (52)

- `icons/ai-phone-agent.svg`: service icon
- `icons/ai-search-visibility.svg`: service icon
- `icons/catering.svg`: service icon
- `icons/customer-surveys.svg`: service icon
- `icons/delivery.svg`: service icon
- `icons/dispute-recovery.svg`: service icon
- `icons/email-marketing.svg`: service icon
- `icons/free-ai-audit.svg`: service icon
- `icons/gift-cards.svg`: service icon
- `icons/google-business-profile.svg`: service icon
- `icons/icon-sheet.html`: icon sheet source
- `icons/icon-sheet.png`: icon sheet: 19 utility icons and 31 service icons
- `icons/insights-and-reporting.svg`: service icon
- `icons/kitchen-tablet.svg`: service icon
- `icons/loyalty.svg`: service icon
- `icons/menu-control.svg`: service icon
- `icons/multi-location.svg`: service icon
- `icons/online-ordering.svg`: service icon
- `icons/order-aggregation.svg`: service icon
- `icons/order-with-google.svg`: service icon
- `icons/partners.svg`: service icon
- `icons/pos-integrations.svg`: service icon
- `icons/qr-code-ordering.svg`: service icon
- `icons/reservations-and-waitlist.svg`: service icon
- `icons/restaurant-seo.svg`: service icon
- `icons/retargeting.svg`: service icon
- `icons/reviews.svg`: service icon
- `icons/smart-upsells.svg`: service icon
- `icons/sms-marketing.svg`: service icon
- `icons/social-media.svg`: service icon
- `icons/utility/arrow-right.svg`: utility icon
- `icons/utility/bell.svg`: utility icon
- `icons/utility/calendar.svg`: utility icon
- `icons/utility/camera.svg`: utility icon
- `icons/utility/check.svg`: utility icon
- `icons/utility/chevron-down.svg`: utility icon
- `icons/utility/clock.svg`: utility icon
- `icons/utility/close.svg`: utility icon
- `icons/utility/external-link.svg`: utility icon
- `icons/utility/lock.svg`: utility icon
- `icons/utility/menu.svg`: utility icon
- `icons/utility/minus.svg`: utility icon
- `icons/utility/pencil.svg`: utility icon
- `icons/utility/phone.svg`: utility icon
- `icons/utility/pin.svg`: utility icon
- `icons/utility/play.svg`: utility icon
- `icons/utility/plus.svg`: utility icon
- `icons/utility/sparkle.svg`: utility icon
- `icons/utility/star-filled.svg`: utility icon
- `icons/virtual-brands.svg`: service icon
- `icons/website.svg`: service icon
- `icons/white-label.svg`: service icon

### Food photos (8)

- `photos/credits.json`: photo credits (CC0)
- `photos/falafel.jpg`: food photo (CC0)
- `photos/kabob-plate.jpg`: food photo (CC0)
- `photos/photo-treatment.html`: food photo treatment demo source
- `photos/photo-treatment.png`: food photo treatment demo
- `photos/plated.jpg`: food photo (CC0)
- `photos/salad.jpg`: food photo (CC0)
- `photos/shawarma.jpg`: food photo (CC0)

### Motion (5)

- `motion/motion-demo-reduced.png`: motion demo under reduced motion
- `motion/motion-demo.html`: live motion demo
- `motion/motion-demo.png`: motion demo still
- `motion/motion.css`: motion tokens and keyframes, reduced-motion safe
- `motion/motion.js`: scroll reveal, console steps, typed answers

### Backgrounds (3)

- `backgrounds/backgrounds.css`: background helpers
- `backgrounds/swoosh-divider.svg`: swoosh divider
- `backgrounds/tine-field-tile.svg`: tine field tile

### Share image (1)

- `og/og-image-1200x630.png`: share image, no characters

### Characters (approved) (181)

- `characters/README.md`: approved characters: style, palette, files, sizes, do and don't
- `characters/antler-growth.css`: Marketer antler growth animation
- `characters/antler-signatures.css`: one signature animation per character (Builder, Marketer, Analyst, Receptionist)
- `characters/avatars/analyst-avatar-24-dark.png`: face avatar
- `characters/avatars/analyst-avatar-24-dark.svg`: face avatar
- `characters/avatars/analyst-avatar-24-light.png`: face avatar
- `characters/avatars/analyst-avatar-24-light.svg`: face avatar
- `characters/avatars/analyst-avatar-48-dark.png`: face avatar
- `characters/avatars/analyst-avatar-48-dark.svg`: face avatar
- `characters/avatars/analyst-avatar-48-light.png`: face avatar
- `characters/avatars/analyst-avatar-48-light.svg`: face avatar
- `characters/avatars/builder-avatar-24-dark.png`: face avatar
- `characters/avatars/builder-avatar-24-dark.svg`: face avatar
- `characters/avatars/builder-avatar-24-light.png`: face avatar
- `characters/avatars/builder-avatar-24-light.svg`: face avatar
- `characters/avatars/builder-avatar-48-dark.png`: face avatar
- `characters/avatars/builder-avatar-48-dark.svg`: face avatar
- `characters/avatars/builder-avatar-48-light.png`: face avatar
- `characters/avatars/builder-avatar-48-light.svg`: face avatar
- `characters/avatars/marketer-avatar-24-dark.png`: face avatar
- `characters/avatars/marketer-avatar-24-dark.svg`: face avatar
- `characters/avatars/marketer-avatar-24-light.png`: face avatar
- `characters/avatars/marketer-avatar-24-light.svg`: face avatar
- `characters/avatars/marketer-avatar-48-dark.png`: face avatar
- `characters/avatars/marketer-avatar-48-dark.svg`: face avatar
- `characters/avatars/marketer-avatar-48-light.png`: face avatar
- `characters/avatars/marketer-avatar-48-light.svg`: face avatar
- `characters/avatars/phone-avatar-24-dark.png`: face avatar, Receptionist (AI Phone agent)
- `characters/avatars/phone-avatar-24-dark.svg`: face avatar, Receptionist (AI Phone agent)
- `characters/avatars/phone-avatar-24-light.png`: face avatar, Receptionist (AI Phone agent)
- `characters/avatars/phone-avatar-24-light.svg`: face avatar, Receptionist (AI Phone agent)
- `characters/avatars/phone-avatar-48-dark.png`: face avatar, Receptionist (AI Phone agent)
- `characters/avatars/phone-avatar-48-dark.svg`: face avatar, Receptionist (AI Phone agent)
- `characters/avatars/phone-avatar-48-light.png`: face avatar, Receptionist (AI Phone agent)
- `characters/avatars/phone-avatar-48-light.svg`: face avatar, Receptionist (AI Phone agent)
- `characters/demo-antler-growth.html`: live demo of the Marketer growth animation
- `characters/demo-antler-signatures.html`: live demo of all four signature animations
- `characters/png/160/analyst-done-dark.png`: transparent PNG export
- `characters/png/160/analyst-done-light.png`: transparent PNG export
- `characters/png/160/analyst-idle-dark.png`: transparent PNG export
- `characters/png/160/analyst-idle-light.png`: transparent PNG export
- `characters/png/160/analyst-working-dark.png`: transparent PNG export
- `characters/png/160/analyst-working-light.png`: transparent PNG export
- `characters/png/160/builder-done-dark.png`: transparent PNG export
- `characters/png/160/builder-done-light.png`: transparent PNG export
- `characters/png/160/builder-idle-dark.png`: transparent PNG export
- `characters/png/160/builder-idle-light.png`: transparent PNG export
- `characters/png/160/builder-working-dark.png`: transparent PNG export
- `characters/png/160/builder-working-light.png`: transparent PNG export
- `characters/png/160/marketer-done-dark.png`: transparent PNG export
- `characters/png/160/marketer-done-light.png`: transparent PNG export
- `characters/png/160/marketer-idle-dark.png`: transparent PNG export
- `characters/png/160/marketer-idle-light.png`: transparent PNG export
- `characters/png/160/marketer-working-dark.png`: transparent PNG export
- `characters/png/160/marketer-working-light.png`: transparent PNG export
- `characters/png/160/phone-done-dark.png`: transparent PNG export
- `characters/png/160/phone-done-light.png`: transparent PNG export
- `characters/png/160/phone-idle-dark.png`: transparent PNG export
- `characters/png/160/phone-idle-light.png`: transparent PNG export
- `characters/png/160/phone-working-dark.png`: transparent PNG export
- `characters/png/160/phone-working-light.png`: transparent PNG export
- `characters/png/24/analyst-done-dark.png`: transparent PNG export
- `characters/png/24/analyst-done-light.png`: transparent PNG export
- `characters/png/24/analyst-idle-dark.png`: transparent PNG export
- `characters/png/24/analyst-idle-light.png`: transparent PNG export
- `characters/png/24/analyst-working-dark.png`: transparent PNG export
- `characters/png/24/analyst-working-light.png`: transparent PNG export
- `characters/png/24/builder-done-dark.png`: transparent PNG export
- `characters/png/24/builder-done-light.png`: transparent PNG export
- `characters/png/24/builder-idle-dark.png`: transparent PNG export
- `characters/png/24/builder-idle-light.png`: transparent PNG export
- `characters/png/24/builder-working-dark.png`: transparent PNG export
- `characters/png/24/builder-working-light.png`: transparent PNG export
- `characters/png/24/marketer-done-dark.png`: transparent PNG export
- `characters/png/24/marketer-done-light.png`: transparent PNG export
- `characters/png/24/marketer-idle-dark.png`: transparent PNG export
- `characters/png/24/marketer-idle-light.png`: transparent PNG export
- `characters/png/24/marketer-working-dark.png`: transparent PNG export
- `characters/png/24/marketer-working-light.png`: transparent PNG export
- `characters/png/24/phone-done-dark.png`: transparent PNG export
- `characters/png/24/phone-done-light.png`: transparent PNG export
- `characters/png/24/phone-idle-dark.png`: transparent PNG export
- `characters/png/24/phone-idle-light.png`: transparent PNG export
- `characters/png/24/phone-working-dark.png`: transparent PNG export
- `characters/png/24/phone-working-light.png`: transparent PNG export
- `characters/png/48/analyst-done-dark.png`: transparent PNG export
- `characters/png/48/analyst-done-light.png`: transparent PNG export
- `characters/png/48/analyst-idle-dark.png`: transparent PNG export
- `characters/png/48/analyst-idle-light.png`: transparent PNG export
- `characters/png/48/analyst-working-dark.png`: transparent PNG export
- `characters/png/48/analyst-working-light.png`: transparent PNG export
- `characters/png/48/builder-done-dark.png`: transparent PNG export
- `characters/png/48/builder-done-light.png`: transparent PNG export
- `characters/png/48/builder-idle-dark.png`: transparent PNG export
- `characters/png/48/builder-idle-light.png`: transparent PNG export
- `characters/png/48/builder-working-dark.png`: transparent PNG export
- `characters/png/48/builder-working-light.png`: transparent PNG export
- `characters/png/48/marketer-done-dark.png`: transparent PNG export
- `characters/png/48/marketer-done-light.png`: transparent PNG export
- `characters/png/48/marketer-idle-dark.png`: transparent PNG export
- `characters/png/48/marketer-idle-light.png`: transparent PNG export
- `characters/png/48/marketer-working-dark.png`: transparent PNG export
- `characters/png/48/marketer-working-light.png`: transparent PNG export
- `characters/png/48/phone-done-dark.png`: transparent PNG export
- `characters/png/48/phone-done-light.png`: transparent PNG export
- `characters/png/48/phone-idle-dark.png`: transparent PNG export
- `characters/png/48/phone-idle-light.png`: transparent PNG export
- `characters/png/48/phone-working-dark.png`: transparent PNG export
- `characters/png/48/phone-working-light.png`: transparent PNG export
- `characters/png/512/analyst-done-dark.png`: transparent PNG export
- `characters/png/512/analyst-done-light.png`: transparent PNG export
- `characters/png/512/analyst-idle-dark.png`: transparent PNG export
- `characters/png/512/analyst-idle-light.png`: transparent PNG export
- `characters/png/512/analyst-working-dark.png`: transparent PNG export
- `characters/png/512/analyst-working-light.png`: transparent PNG export
- `characters/png/512/builder-done-dark.png`: transparent PNG export
- `characters/png/512/builder-done-light.png`: transparent PNG export
- `characters/png/512/builder-idle-dark.png`: transparent PNG export
- `characters/png/512/builder-idle-light.png`: transparent PNG export
- `characters/png/512/builder-working-dark.png`: transparent PNG export
- `characters/png/512/builder-working-light.png`: transparent PNG export
- `characters/png/512/marketer-done-dark.png`: transparent PNG export
- `characters/png/512/marketer-done-light.png`: transparent PNG export
- `characters/png/512/marketer-idle-dark.png`: transparent PNG export
- `characters/png/512/marketer-idle-light.png`: transparent PNG export
- `characters/png/512/marketer-working-dark.png`: transparent PNG export
- `characters/png/512/marketer-working-light.png`: transparent PNG export
- `characters/png/512/phone-done-dark.png`: transparent PNG export
- `characters/png/512/phone-done-light.png`: transparent PNG export
- `characters/png/512/phone-idle-dark.png`: transparent PNG export
- `characters/png/512/phone-idle-light.png`: transparent PNG export
- `characters/png/512/phone-working-dark.png`: transparent PNG export
- `characters/png/512/phone-working-light.png`: transparent PNG export
- `characters/svg-small/analyst-done-dark-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/analyst-done-light-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/analyst-idle-dark-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/analyst-idle-light-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/analyst-working-dark-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/analyst-working-light-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/builder-done-dark-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/builder-done-light-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/builder-idle-dark-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/builder-idle-light-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/builder-working-dark-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/builder-working-light-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/marketer-done-dark-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/marketer-done-light-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/marketer-idle-dark-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/marketer-idle-light-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/marketer-working-dark-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/marketer-working-light-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/phone-done-dark-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/phone-done-light-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/phone-idle-dark-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/phone-idle-light-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/phone-working-dark-24.svg`: no-props version for 20 to 32px
- `characters/svg-small/phone-working-light-24.svg`: no-props version for 20 to 32px
- `characters/svg/analyst-done-dark.svg`: full-body character
- `characters/svg/analyst-done-light.svg`: full-body character
- `characters/svg/analyst-idle-dark.svg`: full-body character
- `characters/svg/analyst-idle-light.svg`: full-body character
- `characters/svg/analyst-working-dark.svg`: full-body character
- `characters/svg/analyst-working-light.svg`: full-body character
- `characters/svg/builder-done-dark.svg`: full-body character
- `characters/svg/builder-done-light.svg`: full-body character
- `characters/svg/builder-idle-dark.svg`: full-body character
- `characters/svg/builder-idle-light.svg`: full-body character
- `characters/svg/builder-working-dark.svg`: full-body character
- `characters/svg/builder-working-light.svg`: full-body character
- `characters/svg/marketer-done-dark.svg`: full-body character
- `characters/svg/marketer-done-light.svg`: full-body character
- `characters/svg/marketer-idle-dark.svg`: full-body character
- `characters/svg/marketer-idle-light.svg`: full-body character
- `characters/svg/marketer-working-dark.svg`: full-body character
- `characters/svg/marketer-working-light.svg`: full-body character
- `characters/svg/phone-done-dark.svg`: full-body character
- `characters/svg/phone-done-light.svg`: full-body character
- `characters/svg/phone-idle-dark.svg`: full-body character
- `characters/svg/phone-idle-light.svg`: full-body character
- `characters/svg/phone-working-dark.svg`: full-body character
- `characters/svg/phone-working-light.svg`: full-body character
