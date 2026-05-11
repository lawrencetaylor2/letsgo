# Handoff: Let's Go! — Group Travel Planning App

## Overview
**Let's Go!** is a group travel planning web app that helps large friend groups, families, and teams plan adventures together. It includes a marketing launch page, a 5-step onboarding wizard that feeds into an AI trip generator, and a drag-and-resize widget dashboard for managing a trip in progress.

## About the Design Files
The files in this bundle (`Voyager.html`, `tweaks-panel.jsx`) are **high-fidelity design references created as HTML prototypes** — they show the intended look, behavior, and interactions of the product but are **not production code to ship directly**. Your task is to **recreate these designs in your target codebase** using its established framework, component library, and patterns. If no codebase exists yet, React (Next.js or Vite) is recommended given the component architecture used.

## Fidelity
**High-fidelity.** Colors, typography, spacing, interactions, and copy are final. Recreate pixel-accurately using the codebase's existing design system, or the tokens listed below if starting fresh.

---

## Screens / Views

### 1. Launch Page (`LaunchPage`)
**Purpose:** Marketing landing page — converts visitors to sign-ups.

**Layout:**
- Full-viewport, `min-height: 100vh`, `background: #FFF8F0`
- Static warm radial gradient background + subtle zigzag SVG stripe texture (opacity 0.05)
- Fixed top nav, scrollable hero, feature strip, bottom CTA

**Nav (fixed, `z-index: 100`):**
- Height: ~72px, `padding: 20px 48px`
- `background: rgba(253,250,246,0.9)`, `backdrop-filter: blur(16px)`
- `border-bottom: 1px solid rgba(255,77,28,0.12)`
- Left: Logo mark (32×32px, border-radius 8px, accent gradient bg) + wordmark "LET'S GO!" in Righteous 22px
- Right: Ghost "Sign in" button + Primary "Get started" button
- Button specs — see Button component below

**Hero (centered column, `padding: 120px 24px 100px`, `text-align: center`):**
- Pill badge: `padding: 6px 16px`, `border-radius: 100px`, `border: 1px solid #FF4D1C44`, `background: #FF4D1C11`, Righteous/DM Sans 13px 500 weight, `color: #FF4D1C`, `letter-spacing: 0.06em`. Text: "GROUP ADVENTURES, MADE EASY"
- H1: Righteous, `font-size: clamp(64px, 10vw, 130px)`, `line-height: 0.92`, `letter-spacing: 0.01em`
  - Line 1: "YOUR CREW." — `color: #1A0A00`
  - Line 2: "YOUR WORLD." — accent gradient text (`background: linear-gradient(135deg, #FF4D1C, #FFB020)`, `-webkit-background-clip: text`)
- Body copy: DM Sans 18px, `line-height: 1.6`, `color: rgba(26,10,0,0.45)`, `max-width: 520px`, `margin-top: 32px`
  - Text: "Stop drowning in group chats. Let's Go brings your whole crew together — AI-powered trip ideas, real-time planning, and zero drama."
- CTA row: flex, `gap: 16px`, centered
  - Primary button: "Plan your trip →" (font-size 16px, padding 16px 40px)
  - Ghost button: "See how it works" (font-size 16px, padding 16px 40px)
- Social proof row: `margin-top: 64px`, flex, `gap: 8px`, `opacity: 0.7`
  - 5 avatar circles (32×32px, border-radius 50%, `background: #FFFFFF`, overlapping with `margin-left: -8px`)
  - Label: DM Sans 14px — "**12,400+** groups adventuring"
- **Entry animation:** All hero elements animate in with `opacity: 0 → 1` + `translateY(20px → 0)`, staggered 0.1s delays, 0.7s ease

**Photo Grid (below social proof, `margin-top: 72px`, `max-width: 1100px`):**
- CSS Grid: `grid-template-columns: 1.4fr 1fr 1fr`, `grid-template-rows: 260px 200px`, `gap: 12px`
- 5 cards total:
  1. **Bali** — `grid-row: 1/3`, `grid-col: 1` — `background: linear-gradient(160deg, #FF8C42, #FF4D1C)`
  2. **Patagonia** — row 1, col 2 — `background: linear-gradient(160deg, #FFD166, #F4A261)`
  3. **Tokyo** — row 1, col 3 — `background: linear-gradient(160deg, #06D6A0, #00BFA5)`
  4. **Ibiza** — row 2, col 2 — `background: linear-gradient(160deg, #9B5DE5, #7B2FBE)`
  5. **Greek Islands** — row 2, col 3 — `background: linear-gradient(160deg, #0096C7, #0077B6)`
- Each card: `border-radius: 20px`, `overflow: hidden`, hover → `scale(1.02)` + `box-shadow: 0 20px 50px rgba(0,0,0,0.18)`, `transition: 0.25s`
- Each card has:
  - Stripe texture overlay (repeating-linear-gradient 135deg, rgba(255,255,255,0.06))
  - Large emoji icon (opacity 0.35, blurred)
  - Bottom gradient overlay (`linear-gradient(to top, rgba(0,0,0,0.55), transparent)`)
  - Destination label: Righteous 28px (tall card) / 20px (small card), `color: #fff`
  - Caption: DM Sans 12px 500 weight, `color: rgba(255,255,255,0.75)`
  - "REAL TRIP" badge: top-left, `background: rgba(255,255,255,0.18)`, `backdrop-filter: blur(8px)`, border-radius 100px, 11px 700 weight
- Entry animation: `opacity: 0 → 1` + `translateY(40px → 0)`, 0.8s ease, 0.55s delay

**Feature Strip (`padding: 80px 48px`):**
- `border-top: 1px solid rgba(255,77,28,0.12)`
- CSS Grid: `repeat(auto-fit, minmax(280px, 1fr))`, `gap: 32px`
- Each card: `padding: 32px`, `border-radius: 20px`, `background: linear-gradient(145deg, #FFFFFF, #FFF5EC)`, `border: 1px solid rgba(255,77,28,0.12)`
- Hover: `translateY(-4px)`, `transition: 0.2s`
- Icon: 24px, `color: #FF4D1C`; Title: DM Sans 20px 600; Body: DM Sans 15px `line-height: 1.6`, `color: rgba(26,10,0,0.45)`
- 3 features:
  1. 🗺 **AI Trip Builder** — "Answer 5 quick questions and get full adventure itineraries crafted for your exact group."
  2. 🎒 **Group Dashboard** — "Flights, budgets, RSVPs, and day-by-day plans — all in one drag-and-drop workspace."
  3. 🙌 **Everyone In** — "No more chasing people down. Built-in voting, RSVPs, and split costs keep your whole crew aligned."

**Bottom CTA (`padding: 100px 48px`, `text-align: center`):**
- H2: Righteous `clamp(40px, 6vw, 80px)`, `letter-spacing: 0.03em`
  - Line 1: "THE WORLD IS WAITING —" — `color: #1A0A00`
  - Line 2: "LET'S GO!" — accent gradient text
- Primary CTA: "Start planning free →" (font-size 18px, padding 18px 56px)

---

### 2. Onboarding Wizard (`OnboardingPage`)
**Purpose:** 5-step questionnaire that collects trip preferences to feed into AI generation.

**Layout:**
- Full-viewport, same warm gradient background as launch page
- Fixed header (logo + step counter), progress bar, scrollable content, bottom nav

**Header:** `padding: 24px 48px`, flex space-between
- Left: Same logo mark + "LET'S GO!" wordmark
- Right: "Step N of 5" — DM Sans 13px, `color: rgba(26,10,0,0.45)`

**Progress Bar:** `padding: 0 48px`, `margin-bottom: 48px`
- Track: `height: 3px`, `background: rgba(0,0,0,0.08)`, `border-radius: 2px`
- Fill: accent gradient, animates `width` with `transition: 0.4s ease`
- Dot indicators: 5 dots, 8×8px, `border-radius: 50%`, active = `#FF4D1C`, inactive = `rgba(0,0,0,0.15)`

**Content area** (`max-width: 640px`, centered, `padding: 0 24px`):
- H2: Righteous `clamp(36px, 5vw, 60px)`, `line-height: 1`, `letter-spacing: 0.02em`
- Subtitle: DM Sans 16px, `color: rgba(26,10,0,0.45)`, `line-height: 1.6`, `margin-bottom: 40px`
- Step transition: `opacity` + `translateX(±40px)` → 0, 0.2s ease

**Step 1 — Group Size (slider):**
- Large number display: Righteous 80px, accent gradient text
- Range input: full width, custom styled (accent color fill, 6px height)
- Range: 2–50 travelers
- Tick marks at: 2, 10, 20, 30, 50

**Steps 2, 3, 5 — Single-select Grid:**
- CSS Grid: `repeat(auto-fill, minmax(180px, 1fr))`, `gap: 12px`
- Each option card: `padding: 20px 16px`, `border-radius: 16px`, `text-align: center`
- Default: `background: rgba(0,0,0,0.03)`, `border: 1.5px solid rgba(0,0,0,0.08)`
- Selected: `background: #FF4D1C22`, `border: 1.5px solid #FF4D1C`, `transform: scale(1.02)`
- Icon: 28px emoji; Label: 600 weight; Sub-label: 12px muted

  **Step 2 options (dates/season):** Spring 🌸, Summer ☀️, Fall 🍂, Winter ❄️, Flexible ✦, Specific dates 📅
  **Step 3 options (duration):** Long weekend ⚡ (3d), Short trip ✈️ (5d), One week 🏖 (7d), Extended 🌍 (10d), Two weeks 🗺 (14d), Epic journey 🚀 (30d+)
  **Step 5 options (style):** Sun & Beach 🏝, City Hopping 🌆, Adventure ⛰, Cultural 🎭, Party & Festival 🎊, Mix it all 🔀

**Step 4 — Multi-select Pills:**
- Flex wrap, `gap: 10px`
- Pill: `padding: 12px 20px`, `border-radius: 100px`, flex row with emoji + label
- Default: DM Sans 14px 400, `background: rgba(0,0,0,0.04)`, `border: 1.5px solid rgba(0,0,0,0.08)`
- Selected: 600 weight, `color: #FF4D1C`, `background: #FF4D1C15`, `border-color: #FF4D1C`
- Options: 🏄 Beach & Water, 🥾 Hiking & Nature, 🎉 Nightlife, 🍜 Food & Cuisine, 🏛 Art & Culture, ⛷ Sports & Adventure, 🧘 Wellness & Spa, 🛍 Shopping, 🎭 Festivals & Events, 🦁 Wildlife

**Footer Nav (`padding: 32px 48px`):**
- Left: "← Back" text button (hidden on step 1), DM Sans 14px, `color: muted`
- Right: Primary "Continue →" button (or "Generate my trips ✦" on final step)
- Button disabled-looking at 40% opacity when no answer selected

---

### 3. AI Generating Screen (`GeneratingScreen`)
**Purpose:** Loading/processing state between onboarding and dashboard.

**Phase 1 — Generating (2.2s):**
- Centered column, same warm bg
- Pulsing circle: 100×100px, `border-radius: 50%`, accent gradient bg, `animation: pulse 1.5s ease infinite` (scale 1→1.08)
- H2: Righteous 48px — "COOKING UP YOUR ADVENTURE"
- Progress bar: 320px wide, 4px tall, accent gradient fill animating from 0→100%
- Rotating status copy: "Analyzing your crew..." → "Searching 50,000 destinations..." → "Matching to your vibe..." → "Crafting your adventures..."

**Phase 2 — Results:**
- 3 trip cards revealed with staggered animation (opacity+translateY, 300ms between each)
- Grid: `repeat(auto-fit, minmax(340px, 1fr))`, `gap: 24px`, `max-width: 1200px`

**Trip Card anatomy:**
- `border-radius: 24px`, `border: 1px solid rgba(255,77,28,0.12)`, `background: linear-gradient(145deg, #FFFFFF, #FFF5EC)`
- Hover: `translateY(-6px)` + colored box-shadow

- **Card hero (200px height):** Colored gradient bg + diagonal stripe texture + large faded country code text (Righteous 80px, 0.4 opacity) + star rating badge (top-right, blur bg) + "BEST MATCH" badge (top-left, trip color bg) on card 1

- **Card body (`padding: 24px`):**
  - Name: DM Sans 22px 700
  - Meta: country · N days · N reviews — 13px muted
  - Price: 24px 700, trip accent color; "/person" 11px muted
  - Tags: pills with `background: color+18`, `color: trip color`, 11px 600 ALL-CAPS, border-radius 100px
  - Description: 14px muted, `line-height: 1.6`
  - Highlights grid: 2-col, 12px muted with colored bullet dots
  - CTA button: full width, `justify-content: center`, colored gradient bg

  **3 trips:**
  1. **Bali Group Retreat** — Indonesia, 10 days, $1,840/person, color: `#FF4D1C`
  2. **Tokyo Adventure** — Japan, 7 days, $2,200/person, color: `#FFB020`
  3. **Greek Island Hopping** — Greece, 10 days, $2,650/person, color: `#00BFA5`

---

### 4. Trip Dashboard (`Dashboard`)
**Purpose:** Main planning workspace — draggable, resizable widget grid for active trip management.

**Layout:**
- Full-viewport, sticky topbar + scrollable widget canvas
- Canvas: dot-grid background (`radial-gradient` 1px dots, 40px spacing), warm gradient wash

**Topbar (`padding: 16px 28px`, sticky, `z-index: 1000`):**
- `background: rgba(253,250,246,0.97)`, `backdrop-filter: blur(12px)`, `border-bottom: 1px solid rgba(255,77,28,0.12)`
- Left: Logo + divider + current trip name ("Bali Group Retreat")
- Right: Online count badge (`background: #00BFA522`, `color: #00BFA5`, flex row with pulse dot) + user avatar circle
- "8 members online" — DM Sans 12px 600

**Widget canvas label row:** "WORKSPACE — DRAG TO MOVE · RESIZE FROM CORNER" — 12px muted + "+ Add widget" outline button

**Widget anatomy (all 5 widgets follow same shell):**
- `position: absolute` (free-form positioning)
- `background: linear-gradient(145deg, #FFFFFF, #FFF5EC)`
- `border: 1px solid rgba(255,77,28,0.12)` → hover: `rgba(255,77,28,0.33)`
- `border-radius: 20px`, `overflow: hidden`
- `box-shadow: 0 4px 20px rgba(0,0,0,0.08)` → hover: `0 20px 60px rgba(0,0,0,0.15)`
- **Drag handle (header):** `padding: 12px 16px`, `cursor: grab`, `background: rgba(0,0,0,0.02)`, `border-bottom: 1px solid border`
  - Left: title label (12px 600, muted, `letter-spacing: 0.06em`)
  - Right: 3 colored dots (coral, gold, teal), 8×8px circles
- **Body:** `padding: 14px 16px`, `flex: 1`
- **Resize handle:** bottom-right corner, 16×16px, `cursor: nwse-resize`, SVG chevron icon
- Click to bring to front (z-index management)

**Default widget positions:**
| Widget | X | Y | W | H |
|--------|---|---|---|---|
| ✦ AI Trip Ideas | 20 | 80 | 440 | 340 |
| ◈ Group RSVPs | 480 | 80 | 340 | 360 |
| 🗳 Group Polls | 840 | 80 | 340 | 380 |
| $ Budget Tracker | 20 | 440 | 380 | 340 |
| ✈ Flights | 420 | 460 | 400 | 300 |

---

### Widget: AI Trip Ideas
- 3 tab buttons (Bali / Tokyo / Greek) — selected: `background: color+22`, `border: color`
- Content area: trip description + highlight pill tags + color-coded title + price

### Widget: Group RSVPs
- Status summary row: 3 stat blocks (Going/Maybe/Pending) with colored counts
- Member list: avatar emoji + name + status badge per row
- Status badge: GOING (teal), MAYBE (gold), PENDING (muted) — 10px 700 ALL-CAPS pills

### Widget: Group Polls
- Poll tab selector (3 tabs + "+" add button)
- Question displayed in subtle card
- Vote options: rounded rectangles, click to vote
  - Pre-vote: empty radio circle on right
  - Post-vote: animated fill bar (background % fill), percentage + vote count shown
  - Winner: ⭐ icon + colored border
  - Your vote: ✔ checkmark + colored label
- Footer: total votes count + "Tap to vote" / "✔ Recorded" status
- Vote state persisted in component state per poll ID

### Widget: Budget Tracker
- Hero summary card: accent gradient bg, total budget left / booked amounts
- Per-category rows: emoji icon + label + spent/budget text + progress bar (4px, accent gradient fill)
- Categories: ✈️ Flights ($890), 🏨 Accommodation ($480), 🎭 Activities ($200), 🍜 Food ($150), 🚗 Transport ($80)

### Widget: Flights
- Route summary: FROM/TO/GROUP size boxes
- Flight option cards: airline + duration + stops + price
- "BEST VALUE" badge on cheapest option (coral tinted card + colored border)
- Hover: border brightens to `coral+88`

---

## Interactions & Behavior

### Widget Drag & Drop
- `mousedown` on widget header → starts drag
- `mousemove` on canvas → updates x/y position, snapped to 20px grid (`Math.round(v / 20) * 20`)
- `mouseup` anywhere → ends drag
- Offset calculated from initial mousedown position
- `cursor: grabbing` set on canvas during drag via absolute overlay div

### Widget Resize
- `mousedown` on resize handle → starts resize
- `mousemove` → updates w/h from delta since resize start
- Min size: w=200px, h=150px
- Also snapped to 20px grid

### Z-index / Focus
- `mousedown` on any widget → brings it to front (maxZ + 1)
- Z starts at 1–5 for initial widgets

### Onboarding Flow
- `goNext()` guarded with `useRef` flag to prevent double-fire
- `step` clamped to `ONBOARDING_STEPS.length - 1` for safe array access
- Step transitions: 200ms fade+slide out, then increment step, fade+slide in

### AI Generation
- 2.2s simulated progress (2% per 40ms interval)
- Status copy rotates every 700ms through 4 messages
- On complete: switches to results phase, reveals 3 cards with 300ms stagger

---

## State Management

| State | Location | Description |
|-------|----------|-------------|
| `screen` | `App` | `'launch' \| 'onboarding' \| 'generating' \| 'dashboard'` |
| `answers` | `App` | Onboarding form data passed to AI generator |
| `step` | `OnboardingPage` | Current onboarding step index (0–4) |
| `answers` | `OnboardingPage` | `{ group_size, dates, duration, activities[], style }` |
| `widgets` | `useWidgetGrid` | Array of `{ id, title, x, y, w, h, z, type }` |
| `dragging` / `resizing` | `useWidgetGrid` | Active interaction widget ID or null |
| `voted` | `PollsWidget` | `{ [pollId]: optionIndex }` |
| `activePoll` | `PollsWidget` | Currently displayed poll index |
| `phase` | `GeneratingScreen` | `'generating' \| 'results'` |
| `visibleCards` | `GeneratingScreen` | Array of revealed card indices |

---

## Design Tokens

### Colors
```
--color-bg:        #FFF8F0   (warm cream background)
--color-surface:   #FFFFFF   (card/panel surface)
--color-surface2:  #FFF0E0   (secondary surface)
--color-text:      #1A0A00   (near-black, warm tint)
--color-muted:     rgba(26,10,0, 0.45)
--color-border:    rgba(255,77,28, 0.12)

--color-coral:     #FF4D1C   (primary action color)
--color-gold:      #FFB020   (secondary/accent)
--color-teal:      #00BFA5   (positive/success states)

--gradient-accent: linear-gradient(135deg, #FF4D1C 0%, #FFB020 100%)
--gradient-card:   linear-gradient(145deg, #FFFFFF 0%, #FFF5EC 100%)
```

### Typography
```
--font-display:  'Righteous', sans-serif     (headlines, nav wordmark, all-caps titles)
--font-body:     'DM Sans', sans-serif       (body text, UI labels, buttons)
--font-serif:    'Fraunces', serif           (accent/editorial — available but sparingly used)

Google Fonts import:
  Righteous (400)
  DM Sans (300, 400, 500, 600)
  Fraunces (italic, optical size 9–144, weight 600)
```

### Spacing
- Base unit: 4px
- Common values: 4, 8, 12, 16, 20, 24, 32, 48, 64, 80, 100

### Border Radius
```
pill/badge:    100px
button:        100px
card:          20px
widget:        20px
option card:   16px
tag/chip:      100px
input-like:    10–12px
logo mark:     8px
avatar:        50%
```

### Shadows
```
widget default: 0 4px 20px rgba(0,0,0,0.08)
widget hover:   0 20px 60px rgba(0,0,0,0.15)
button primary: 0 4px 16px {coral}33 → hover: 0 8px 32px {coral}55
card hover:     0 20px 50px rgba(0,0,0,0.18)
```

### Transitions
```
default UI:       all 0.15–0.2s ease
widget move/size: immediate (no transition during drag)
poll bar fill:    width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)
card entry:       opacity + translateY, 0.5s ease
hero entry:       opacity + translateY, 0.6–0.8s ease, staggered 0.1s
```

---

## Assets
- **Fonts:** Google Fonts (Righteous, DM Sans, Fraunces) — loaded via CDN or self-hosted
- **Icons:** Emoji characters used throughout (no icon library required)
- **Images:** No real photos — all cards use CSS gradient backgrounds as placeholders. Replace with real photography of travel/group experiences.
- **Logo mark:** CSS-drawn — colored square (32px, border-radius 8px, accent gradient) with "LG" text in white. Replace with real SVG logo.

---

---

### 5. Sign In Page (`Sign In.html`)
**Purpose:** Authentication entry point using magic link (passwordless).

**Layout:** Two-column full-viewport split (`grid-template-columns: 1fr 1fr`). Collapses to single column on mobile (≤768px, brand panel hidden).

**Left — Brand Panel:**
- `background: linear-gradient(155deg, #FF4D1C 0%, #FFB020 100%)`
- Diagonal stripe texture overlay (repeating-linear-gradient 135deg, rgba(255,255,255,0.06))
- Large decorative circle: bottom-right, 480×480px, `background: rgba(255,255,255,0.08)`
- Logo mark + "LET'S GO!" wordmark (top)
- Headline: Righteous `clamp(48px, 5vw, 72px)`, white + `rgba(255,255,255,0.55)` for secondary line
  - "YOUR CREW" / "AWAITS."
- Body: 16px, `color: rgba(255,255,255,0.75)`
- Photo mosaic grid (bottom): `grid-template-columns: 1.2fr 1fr`, `grid-template-rows: 120px 90px`, `gap: 8px`
  - First card spans both rows; 3 total cards with frosted glass look (`rgba(255,255,255,0.1–0.2)`)
  - Replace with real travel photography in production

**Right — Form Panel:**
- `padding: 48px 64px`, centered content `max-width: 380px`
- Subtle radial gradient echo top-right (rgba(255,176,32,0.1))
- Entry animation: `fadeUp` 0.6s ease

**Form elements:**
- "WELCOME BACK" eyebrow pill badge (coral tint, 11px 700 ALL-CAPS)
- H2: Righteous 38px — "SIGN IN"
- Subtitle: DM Sans 15px muted
- Error banner: coral tint, flex row with SVG warning icon — hidden until error
- **Input field:**
  - `id="username"`, `name="username"`, `type="text"`
  - Label: "Email or Username" — DM Sans 13px 600
  - `padding: 14px 16px 14px 44px` (left icon inset)
  - `border-radius: 14px`, `border: 1.5px solid rgba(255,77,28,0.14)`
  - Focus: `border-color: #FF4D1C`, `box-shadow: 0 0 0 3px rgba(255,77,28,0.12)`
  - Left icon: envelope SVG, `color: var(--muted)`
- Magic link info box: teal tint (`rgba(0,191,165,0.08)`), `border: 1px solid rgba(0,191,165,0.2)`, `border-radius: 12px`
- Submit button: full width, pill shape (`border-radius: 100px`), accent gradient, loading spinner state
  - Loading: spinner replaces arrow icon, button disabled, label → "Sending..."
- Divider: "OR CONTINUE WITH" — 12px 500, `letter-spacing: 0.04em`
- Social buttons: 2-col grid, `border-radius: 12px`, Google + Apple SVG logos
- Footer: "New here? Create an account · Back to home" — 13px, coral links

**Form submission:**
- `POST http://localhost:8081/auth/magic-link`
- Headers: `Content-Type: application/json`
- Body: `{ "username": "<value>" }`
- On success (HTTP 2xx): hide form, show success state
- On network error (dev/demo): show success state anyway for prototype preview
- On server error: show error banner with message from `response.message`

**Success state:**
- Hidden by default, shown after successful POST
- ✉️ icon circle (teal tint), Righteous "CHECK YOUR INBOX", body with submitted address
- "← Try a different email" resets to form
- `border: 1.5px solid rgba(0,191,165,0.3)`, `box-shadow: 0 8px 32px rgba(0,191,165,0.12)`

---

## Files in This Bundle

| File | Description |
|------|-------------|
| `Voyager.html` | Complete hi-fi prototype — all 4 screens (launch, onboarding, AI generation, dashboard) |
| `Sign In.html` | Standalone sign-in page with magic link form |
| `tweaks-panel.jsx` | Design tweaks panel helper (not needed in production) |
| `README.md` | This document |

---

## Implementation Notes for Claude Code

1. **Split into components:** The monolithic HTML file maps cleanly to these components:
   - `<LaunchPage>` → `app/(marketing)/page.tsx`
   - `<OnboardingPage>` → `app/onboarding/page.tsx` (multi-step with URL params for each step)
   - `<GeneratingScreen>` → `app/generating/page.tsx`
   - `<Dashboard>` → `app/dashboard/[tripId]/page.tsx`
   - `useWidgetGrid` → `hooks/useWidgetGrid.ts`
   - Widget components → `components/widgets/`

2. **Widget persistence:** In production, widget positions/sizes should be persisted to a database (or localStorage) per user per trip. The prototype uses local React state only.

3. **AI integration:** The generating screen is purely simulated. In production:
   - POST onboarding answers to an API route
   - Stream results from Claude (or similar) back to the client
   - Replace `TRIP_IDEAS` static data with real AI-generated structured output

4. **Drag & drop:** The custom drag system in the prototype works well but consider using `react-dnd` or `@dnd-kit/core` for production accessibility (keyboard support, touch support).

5. **Polls:** Real-time voting should use WebSockets or polling to sync votes across group members.

6. **Theming:** Two themes exist in the prototype (Warm Bold / Ocean Blue). These map to a simple CSS variables system — easy to implement with CSS custom properties or a theme provider.
