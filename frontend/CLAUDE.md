# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev       # dev server on http://localhost:8020
npm run build     # production build
npm run start     # production server
npm run lint      # ESLint (flat config, eslint-config-next)
```

No test runner is configured yet.

## Architecture

**Stack**: Next.js 16.2 (App Router) · React 19 · TypeScript 5 (strict) · Tailwind CSS v4

**Dev basePath**: `/home` — in development, all routes are prefixed with `/home`. In production the basePath is empty. Account for this when constructing links or redirects.

**Path alias**: `@/` → `src/`

**Styling**: Tailwind v4 via PostCSS (`@tailwindcss/postcss`). Theme tokens are declared as CSS custom properties in `globals.css` — no `tailwind.config.*` file (v4 pattern).

---

## Product: Let's Go!

Group travel planning app. High-fidelity design specs live in `design_handoff_lets_go/` — `Voyager.html` (all 4 main screens) and `Sign In.html`. `tweaks-panel.jsx` is design tooling only, not production code.

### Screens & target routes

| Screen | Purpose | Target route |
|--------|---------|--------------|
| `LaunchPage` | Marketing landing page | `app/(marketing)/page.tsx` |
| `OnboardingPage` | 5-step trip preference wizard | `app/onboarding/page.tsx` |
| `GeneratingScreen` | AI loading → trip results | `app/generating/page.tsx` |
| `Dashboard` | Drag/resize widget workspace | `app/dashboard/[tripId]/page.tsx` |
| Sign In | Magic-link auth | `app/(auth)/login/` |
| Verify | Post-magic-link check | `app/(auth)/verify/` |

App-level navigation state: `'launch' | 'onboarding' | 'generating' | 'dashboard'` lives at the root.

### Target component structure

```
src/
  app/
    (marketing)/page.tsx       LaunchPage
    onboarding/page.tsx        OnboardingPage (steps 1–5)
    generating/page.tsx        GeneratingScreen
    dashboard/[tripId]/page.tsx Dashboard
    (auth)/login/page.tsx
    (auth)/verify/page.tsx
  components/
    widgets/                   One file per widget (AITripIdeas, GroupRSVPs, Polls, Budget, Flights)
  hooks/
    useWidgetGrid.ts           Drag/resize state for the dashboard canvas
```

### Design tokens

**Colors** — define as CSS custom properties in `globals.css`:
```css
--color-bg:       #FFF8F0;
--color-surface:  #FFFFFF;
--color-surface2: #FFF0E0;
--color-text:     #1A0A00;
--color-muted:    rgba(26,10,0,0.45);
--color-border:   rgba(255,77,28,0.12);
--color-coral:    #FF4D1C;   /* primary action */
--color-gold:     #FFB020;   /* secondary accent */
--color-teal:     #00BFA5;   /* positive/success */
--gradient-accent: linear-gradient(135deg, #FF4D1C 0%, #FFB020 100%);
--gradient-card:   linear-gradient(145deg, #FFFFFF 0%, #FFF5EC 100%);
```

**Typography** — Google Fonts (load via CDN or `next/font/google`):
- `Righteous` 400 — display/headlines, nav wordmark, ALL-CAPS titles
- `DM Sans` 300/400/500/600 — all body text, UI labels, buttons
- `Fraunces` 600 italic — sparingly, editorial accent only

The existing Geist font setup in `layout.tsx` should be replaced with Righteous + DM Sans.

**Border radius**: pills/buttons/tags `100px` · cards/widgets `20px` · option cards `16px` · logo mark `8px`

**Shadows**:
- Widget default: `0 4px 20px rgba(0,0,0,0.08)` → hover: `0 20px 60px rgba(0,0,0,0.15)`
- Button primary: `0 4px 16px #FF4D1C33` → hover: `0 8px 32px #FF4D1C55`

### Key interactions

**Widget drag & drop** (`useWidgetGrid`):
- `mousedown` on widget header → drag; `mouseup` anywhere → end
- Position snapped to 20px grid: `Math.round(v / 20) * 20`
- Min widget size: 200×150px

**Widget z-index**: `mousedown` on any widget brings it to front (maxZ + 1). Initial z-index 1–5.

**Onboarding transitions**: 200ms fade + `translateX(±40px)` between steps. `goNext()` guarded with `useRef` to prevent double-fire.

**Polls widget**: vote state persisted in component state as `{ [pollId]: optionIndex }`. Bar fill animates `width` with `cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s`.

**AI generating screen**: 2.2s simulated progress (2% per 40ms). Status copy rotates every 700ms. On complete, reveals 3 trip cards with 300ms stagger.

### Backend API

Sign-in form posts to: `POST http://localhost:8081/auth/magic-link`
- Body: `{ "username": "<email or username>" }`
- 2xx → show success state; network error in dev → also show success (prototype behaviour)
- Error response: show banner with `response.message`
