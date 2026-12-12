# Antler characters (kit v2)

Four AI agents drawn as soft deer mascots. Builder, Marketer and Analyst each have a restaurant job; the fourth, the AI Phone agent, answers the phone at the front desk. Style A approved by Nirbhay on 12 Dec 2026 (sheet 00-15); the fourth agent was added the same day. Nothing here is published.

| Agent | Restaurant role | Body | Antlers | What it wears or holds |
|---|---|---|---|---|
| Builder | Cook | round, stocky | square brackets either side of the hat | chef hat between the antlers, white apron; cloche (idle, done) or plate and a piece (working) |
| Marketer | Host at the door | tall, narrow | branching; lighter tines grow from the tips | bow tie; menu card |
| Analyst | Manager doing the books | wide, low | four rising bars, the last one blue | round glasses; clipboard; magnifier (working) |
| Receptionist (AI Phone agent) | Front desk, takes the calls and the bookings | big round head on a small pear body | short curled hooks with a small side prong, right tip Antler blue | headset with mic (navy on light, pale `#E4EBFF` on navy); reservations book (idle, working); working: hand to the headset and three signal arcs |

Poses: **idle** (calm), **working** (focused and pleased, eyes on the task), **done** (happy, arms up, sparkles). Never cross or suspicious.

## Palette
| Use | Hex |
|---|---|
| Builder body, on light | `#1B2550` |
| Builder body, on navy | `#3A4C8C` (ears inner `#B6C4EE`) |
| Marketer body, antlers, bars | `#2F6BFF` Antler blue (feet `#2457D6`, ear inner `#6E95FF`) |
| Analyst body | `#5C86F0` mid blue (feet `#4468C8`) |
| Receptionist body | `#45A5F8` sky blue (feet `#2B83D6`, belly `#D6EBFF`, ear inner `#A6D2FF`); headset `#0D1326` on light, `#E4EBFF` on navy; ring arcs `#2F6BFF` on light, `#8FB0FF` on navy |
| Newest Marketer tines | `#8FB0FF` on light, `#DCE6FF` on navy |
| Sparkles | `#2F6BFF` on light, `#8FB0FF` on navy |
| Pale details, apron pocket, ear insides | `#DCE6FF` |
| Eyes, paper, hat, apron | `#FFFFFF`; pupils and glasses `#0D1326` |
| Light canvas / navy background | `#F6F4F0` / `#0D1326` |

No green, no amber, no orange anywhere.

r2 (12 Dec 2026): light Builder files have a thin navy `#0D1326` edge around the chef hat so it holds on white cards. Builder's working brows are lifted and sit just under the hat brim. The dark svg-small files and the dark 24px avatar for Builder have a lighter face patch `#A9BAEE` (avatar muzzle `#E4EBFF`).

## Files
All SVGs are flat, filled paths. Every group has an id that starts with a unique per-file prefix (for example `mkt-working-light-tine-7`), so several characters can be inlined on one page. Light files are for `#F6F4F0` or white; dark files are for navy. PNGs are transparent.

- `svg/` (24): `{builder|marketer|analyst|phone}-{idle|working|done}-{light|dark}.svg`. Full body with props, viewBox `-8 -8 116 116`.
- `svg-small/` (24): the same set as `...-{light|dark}-24.svg` with arms and props dropped, for 20 to 32px. Keeps the hat, bow tie or glasses, the antlers, the body shape and the colour.
- `avatars/` (16 SVG + 16 PNG): `{agent}-avatar-{48|24}-{light|dark}.svg/.png`. Face only, hat, bow tie, glasses or headset kept, no props. The Receptionist's headset keeps a thicker band and cups so it reads at 24px.
- `png/512/`, `png/160/`, `png/48/` (24 each): the full-body files as transparent PNGs. `png/24/` (24): the no-props versions.
- `antler-growth.css`: Marketer antler growth animation (see below).
- `demo-antler-growth.html`: live demo with replay, uses `antler-growth.css`.
- `antler-signatures.css`: one signature animation per character (Builder plating, Marketer growth, Analyst bars rising, Receptionist ringing). See below.
- `demo-antler-signatures.html`: live demo of all four, light and navy, with Replay buttons.
- `README.md`: this file.

### Named groups
Each file has groups you can target: `-tine-N` (antler pieces; for Analyst the four bars, for Builder the two antlers), `-spark-N` (sparkles), `-face`, `-body`, `-ears`, `-feet`, `-arm-l`, `-arm-r`, and the role cue: `-hat`, `-apron`, `-bowtie`, `-headset`, `-prop-cloche`, `-prop-plate`, `-prop-piece`, `-prop-book`, `-prop-menu`, `-prop-clipboard`, `-prop-magnifier`.

Receptionist ids start `phone-` (for example `phone-working-light-tine-1`). Her groups: `-tilt` (whole head, class `phone-head`, used by the head-tilt), `-head` (the head shape), `-headset`, `-ring-1` to `-ring-3` (signal arcs, working pose only, class `ring`), `-tine-1` to `-tine-6` (1 and 2 stems, 3 and 4 curls, 5 and 6 side prongs). Builder's plating pieces carry classes `plate`, `piece` and `lid` (the cloche lid is its own group, `-lid`).

Marketer tines: 1 to 6 are the base antlers (1 and 2 stems, 3 and 4 lower branches, 5 and 6 upper branches, odd numbers on the left). Tines 7 to 10 are the newest, lighter pieces; each grows from the tip of an existing tine and shares its round joint, so nothing floats. Idle has only tine 8; working and done have 7 to 10 plus sparks.

### Growth animation
Inline the SVG (an `<img>` cannot play CSS animation), wrap it in `.antler-grow`, and load `antler-growth.css`:

```html
<link rel="stylesheet" href="characters/antler-growth.css">
<div class="antler-grow"> <!-- paste svg/marketer-working-light.svg here --> </div>
```
Tunable: `--grow-step` (110ms between tines), `--grow-dur` (520ms), `--grow-ease`, `--grow-delay`. Under `prefers-reduced-motion: reduce` there is no animation and the antlers show fully grown.

### Signature animations
One move per character, tied to the job. Load `antler-signatures.css`, inline the SVG (an `<img>` cannot animate), wrap it in the character's class, and add `is-playing` to play (remove, reflow, add again to replay):

| Wrapper | Move | Length | Targets |
|---|---|---|---|
| `.sig-builder` | plate slides in, piece drops on, cloche lid lifts and settles | about 1.0 s (working), 1.5 s (done) | `.plate`, `.piece`, `.lid` |
| `.sig-marketer` | antlers grow tine by tine from their own tips, then sparks | about 1.7 s | `.tine`, `.spark` |
| `.sig-analyst` | the four bars rise from the baseline, one after another | about 1.3 s | `.tine` |
| `.sig-phone` | three signal arcs pulse out from the headset, head tilts to answer, three rings then rest | about 2.6 s | `.ring`, `.phone-head` |

Every animation ends exactly on the static drawing, so the final frame is the normal file. Under `prefers-reduced-motion: reduce` nothing animates and each character shows that final state. Tested in a browser with and without reduced motion (demo-antler-signatures.html). The Marketer move is the same as `antler-growth.css`; use either file, not both.

## Sizes
- Full bodies: 160px and up. At 48px the props still read. Below 48px use `svg-small/` or the avatars.
- 32px: hat, antlers, headset, body shape and colour tell the four apart. 20px: the shapes still separate; faces blur, so use 20px only for decoration, never as the only label.

## Do
- Show the Marketer with growing antlers when the work is about reach, posts, emails or replies.
- Use Sample on any mock-up that names Maira Mediterranean Grill, and keep figures to the approved proof points.
- Sign AI work as "Antler AI" or with the agent's name and role in plain sentences.

## Don't
- No kiosk, kitchen display screen, POS terminal, phone app or alcohol props. The Receptionist wears a headset and holds a paper reservations book; she never holds a mobile phone or shows a screen. A plain single order tablet is the only screen allowed, and none is drawn here.
- No robots, no skull-like or creepy faces, no cross or suspicious expressions.
- No green, amber or orange, and no recolouring outside the palette above.
- Don't re-draw antlers or change a character's silhouette (round, tall, wide, big-headed); the silhouettes are how they are told apart.
- Don't scale props below 48px; switch to `svg-small/`.
