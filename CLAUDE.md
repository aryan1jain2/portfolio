# Portfolio — Agent Instructions

This is Aryan Jain's personal portfolio website. Read this file before making any changes.

---

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS 3 (utility-first, no component libraries)
- **Animations:** Framer Motion 12 (installed — layout animations, springs, hover effects)
- **Email:** @emailjs/browser (installed — contact form, placeholder keys need replacing)
- **Language:** JSX (no TypeScript)

---

## Project Structure

```
src/
├── App.jsx                   # Root — intro sequence, background, cursor glow, renders <MainContent />
├── index.css                 # Tailwind imports + custom utilities (no-scrollbar, 3D flip, etc.)
├── styles/
│   └── custom.css            # .box utility class (imported by index.css)
├── assets/
│   ├── Portfolio.jpeg        # Aryan's headshot photo
│   ├── Aryan_s_Resume.pdf    # Resume (downloaded from Header)
│   ├── flowericon.svg        # Decorative icon in Hero
│   └── circleicon.svg        # Unused
└── components/
    ├── MainContent.jsx       # Orchestrates the entire bento grid layout + card entrance animations
    ├── Header.jsx            # Name + nav links + resume download
    ├── Hero.jsx              # "Engineer Learning Everything" headline
    ├── HeadShot.jsx          # Profile photo with layoutId morph from intro
    ├── Skills.jsx            # Language/framework/tool badges on emerald bg
    ├── Projects.jsx          # Project list with hover-expand image previews
    ├── Contact.jsx           # 3D flip card — CTA front / email form back
    ├── SocialLinks.jsx       # LinkedIn, GitHub, Twitter
    ├── CursorGlow.jsx        # Mouse-following emerald glow (renders behind cards)
    └── About.jsx             # Bio section (NOT rendered — contains wrong content)
```

---

## Layout Architecture

`MainContent.jsx` drives a **12-column, 10-row CSS grid**. Do not change the grid structure without understanding all breakpoints.

```
┌──────────────────────────────────────┬─────────────┐
│ Header          (col-span-full, row 1)              │
├──────────────────────┬───────────────┬─────────────┤
│ Hero             5col│ HeadShot  3col│             │
│                  5row│           5row│ Projects    │
├──────────────────────┴───────────────┤   4col      │
│ Skills      4col │ Contact      4col│   8row      │
│             4row │                4row│             │
└──────────────────┴──────────────────┴─────────────┤
                                        SocialLinks  │
                                        4col, 1row   │
└─────────────────────────────────────────────────────┘
```

Responsive breakpoints:
- `max-lg`: collapses to single-column stack
- `max-md`: all components go full-width

---

## Design System

### Color Palette (dark theme with emerald accents)
| Token | Usage |
|---|---|
| `#0a0a0a` + radial emerald gradient | Page background (set via inline style in App.jsx) |
| `neutral-900` (#171717) | Card backgrounds (Header, Hero, Projects, Contact, SocialLinks) |
| `emerald-500` | Skills card background |
| `emerald-400` | Accent text, hover states, loading bar |
| Emerald glow boxShadow | Hover effect on all cards |

### Background & Ambient Effects
- **Background:** Dark `#0a0a0a` with a subtle `radial-gradient` emerald glow at the top center
- **Blobs:** Three floating `blur-3xl` gradient orbs that animate in loops (20s, 26s, 32s cycles)
- **Cursor glow:** `CursorGlow.jsx` renders a 400px emerald radial gradient at `z-[5]` (behind cards at `z-10`)

### `.box` Utility (defined in `src/styles/custom.css`)
```css
.box { width: 100%; height: 100%; overflow: hidden; border-radius: 16px; padding: 1.5rem; }
```
Every bento card component uses `.box` on its root element for consistent shape and padding. **Do not add `rounded-*` or `p-*` to these root elements separately.**

Exception: `HeadShot.jsx` and `Contact.jsx` — they manage their own border-radius via inline styles.

### Typography
- `font-heading` (DM Serif Display) — configured in `tailwind.config.js`, imported in `index.css`
- Used in `Hero.jsx` headline and `Contact.jsx` headings
- Body text uses Tailwind's default sans-serif

### Hover Effects
- All cards (except Contact) use a `whileHover` boxShadow via the `spring()` helper in `MainContent.jsx`
- Glow: `0 0 0 1px rgba(52,211,153,0.25), 0 0 30px rgba(52,211,153,0.12)`
- `HeadShot.jsx` has its own `whileHover` on its `motion.div`
- `Contact.jsx` has `whileHover` on both front and back face `motion.div` elements — glow disappears during flip via `pointer-events-none` toggling

### Custom CSS Utilities (in `src/index.css`)
- `.no-scrollbar` — hides scrollbar on overflow containers
- `.perspective-1000`, `.preserve-3d`, `.backface-hidden`, `.rotate-y-0`, `.rotate-y-180`, `.transition-transform` — 3D flip utilities used by Contact card

---

## Component Notes

### App.jsx
- **Intro sequence:** 1.2s loading bar + headshot centered via flex, name fade-in
- **Headshot morph:** Uses `layoutId="headshot-morph"` — intro headshot morphs to grid position via `LayoutGroup` when intro ends. Intro headshot wrapped in `AnimatePresence` with opacity exit to prevent flicker
- **CursorGlow** is rendered here at `z-[5]`
- Background gradient and blobs are defined here

### MainContent.jsx
- **Do not restructure the grid** without testing all breakpoints
- `spring()` helper creates staggered entrance animations (scale 0.05→1) with emerald hover glow
- Card entrance delays: 0.15s–0.56s stagger
- HeadShot wrapper is a plain `div` (no spring) — its `layoutId` morph IS the entrance
- Contact wrapper has no `whileHover` — Contact handles its own glow internally

### Projects.jsx
- All 4 projects use the **same placeholder image** — needs real screenshots
- Project items use `flex-1` to fill card height evenly
- Hover: text color changes to emerald (no background hover)
- Expanded image uses `object-contain` with `max-h-60`

### Skills.jsx
- Three groups: Languages, Frameworks, Tools
- Frosted glass pill badges (`bg-white/20 border-white/25 backdrop-blur-sm`)
- Inner emerald glow blob for depth

### Contact.jsx
- **3D flip card** using CSS utilities from `index.css`
- Front face: CTA with emerald gradient background, click to flip
- Back face: Email form (name, email, message), close button flips back
- `pointer-events-none` toggles between faces to prevent click-through
- Each face is a `motion.div` with its own `whileHover` glow
- **EmailJS:** Placeholder keys (`YOUR_SERVICE_ID`, `YOUR_TEMPLATE_ID`, `YOUR_PUBLIC_KEY`) — user must replace with real credentials

### HeadShot.jsx
- Uses `layoutId="headshot-morph"` for intro→grid morph animation
- Has its own `whileHover` emerald glow
- `object-cover object-top` for image positioning

### About.jsx
- Currently **not rendered** (not imported in MainContent.jsx)
- Contains wrong content ("Julia Huang") — needs complete rewrite with Aryan's bio
- When added back, needs a grid slot in MainContent

### CursorGlow.jsx
- Spring-based mouse tracking (`stiffness: 80, damping: 25`)
- 400px radial gradient, `z-[5]` (behind cards)
- `pointer-events: none` so it never blocks interactions

---

## Known Issues

| Issue | Location | Status |
|---|---|---|
| All project images identical placeholders | `Projects.jsx:4-7` | Needs real images |
| About section not rendered | `MainContent.jsx` | Not imported |
| About content wrong person | `About.jsx` | Needs rewrite |
| EmailJS placeholder keys | `Contact.jsx:19-21` | User must provide real keys |
| Page title says "Vite + React" | `index.html` | Should be updated |

---

## Dev Commands

```bash
npm run dev      # Start dev server (Vite, hot reload)
npm run build    # Production build
npm run preview  # Preview production build
```

---

## Rules for Future Agents

1. **Dark theme with emerald accents only.** Do not introduce other accent colors without explicit user approval.
2. **Do not restructure the bento grid** unless the user explicitly asks for a layout change.
3. **Do not add new npm packages** without user approval — list the package and purpose first.
4. **Do not add comments or docstrings** to code you did not change.
5. **Do not create new components** for one-off things — prefer editing existing files.
6. **EmailJS keys are secrets** — never hardcode real values. Use placeholder strings and instruct the user to replace them.
7. **Do not push to git** without explicit user instruction.
8. Always read a component before modifying it.
9. The `.box` class handles border-radius, padding, and overflow — do not duplicate these with Tailwind classes.
10. The `layoutId="headshot-morph"` connection between `App.jsx` and `HeadShot.jsx` is critical for the intro animation — do not remove or rename it without updating both files.
11. Contact card hover glow lives on the front/back face `motion.div` elements, not on the outer wrapper — this ensures the glow participates in the 3D flip.
