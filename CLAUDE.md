# Portfolio — Saravanakumar V

## Design Tokens

### Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `page-bg` | `#020309` | Page background |
| `navy-900` | `#011530` | Darkest card bg, gradient start |
| `navy-800` | `#022351` | Card bg end, stats band |
| `navy-700` | `#042457` | Mid accents |
| `blue-500` | `#055397` | Borders (30-40% opacity), glows, button gradient base |
| `blue-400` | `#0A7AE6` | Derived lighter tint — highlighted words, button hover, active links |
| `text-white` | `#FFFFFF` | Headings |
| `text-muted` | `#94A3B8` | Body text (grey-blue, passes AA on #020309) |
| `border-card` | `rgba(5,83,151,0.35)` | Card borders |

### Typography
- Headings: **Urbanist** (next/font/google) — weight 600–800
- Body: **DM Sans** (next/font/google) — weight 400–500
- Sizes: hero 4.5rem→2.5rem, section headings 2.5rem→1.75rem

### Radii & Spacing
- Buttons: `rounded-full` (pill)
- Cards: `rounded-3xl` (24px) or `rounded-[32px]`
- Section padding: `py-24 lg:py-32`
- Max container: `max-w-7xl mx-auto px-4 sm:px-6`

## Stack
- **Next.js 14** App Router + TypeScript
- **Tailwind CSS v3** — tokens in `tailwind.config.ts`
- **Framer Motion** — scroll-reveal, hover, count-up, floating crystals
- **Lenis** — smooth scroll
- **next/font** — Urbanist + DM Sans
- **lucide-react** + **react-icons** — icons
- **react-three-fiber** (optional) — hero crystals; CSS fallback always present

## Content Rules
- ONLY use facts from the spec. No invented metrics, testimonials or lorem ipsum.
- Email address must NEVER appear as scrapable plain text.
- Profile photo: `/public/assets/Profile.png` — the only photo file.
- Resume: `/public/assets/resume.pdf` — already exists.
- No stock photos, no fake screenshots.
- Project visuals are code-generated (gradient + icon cards, inline SVG diagrams).
- If a project image file exists at `/public/assets/projects/<slug>.png`, it replaces the generated visual.

## Page Structure (single page, anchor nav)
1. **Navbar** — Home, About, Projects, Skills, Achievements, Contact + "Let's Talk" CTA. Mobile: slide-in menu.
2. **Hero** — Name, headline, tagline, announcement pill, two buttons, profile photo in glowing ring, floating crystals.
3. **Events strip** — Text wordmarks only (Meta × PyTorch × HF OpenEnv, Scaler, Vibe-a-Thon, TCS Day, SSN, Tarang '25).
4. **About** — Eyebrow + heading + bio + 3 feature cards (Local AI & Agents, Systems & Embedded, Mobile & AR).
5. **Featured Projects** — Split layout for lead project, then card grid, then "more projects" row.
6. **Stats Band** — 80+ LeetCode, Top 800 Finalist, 3rd / 500+, 94% NPTEL, 1st TCS Day.
7. **Skills** — Interactive terminal-style component with category tabs.
8. **Achievements** — Masonry cards (styled like testimonial cards from reference).
9. **Contact** — CTA card with glowing light streaks + form.
10. **Footer** — Monogram, social icons, section links, copyright.

## Component Map (`src/components/`)
```
layout/
  Navbar.tsx
  Footer.tsx
  SmoothScroll.tsx          # Lenis provider
sections/
  Hero.tsx
  EventsStrip.tsx
  About.tsx
  FeaturedProjects.tsx
  StatsBand.tsx
  Skills.tsx
  Achievements.tsx
  Contact.tsx
ui/
  Button.tsx                 # pill variants: filled, outlined, ghost
  SectionEyebrow.tsx         # small uppercase + letter-spacing
  Card.tsx                   # gradient bg + border
  GlowBackground.tsx         # radial ring + star particles
  FloatingCrystals.tsx       # Three.js or CSS fallback
  ProjectVisual.tsx          # generated gradient+icon or real image
  ArchitectureDiagram.tsx    # inline SVG flow diagrams
  CountUp.tsx                # animated stat numbers
  TerminalSkills.tsx         # tabbed terminal component
```

## Quality
- Mobile-first, test at 1440 / 768 / 390 px.
- Semantic HTML, alt text, focus states.
- `prefers-reduced-motion` respected everywhere.
- Lighthouse target: 90+ (use next/image, lazy-load).
- OG image + favicon metadata.
