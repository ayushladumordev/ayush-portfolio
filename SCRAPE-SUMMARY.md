# Ayush Ladumor — Portfolio

**Live content:** personal portfolio for Ayush Ladumor, full-stack web developer (Bardoli, Gujarat)
**Origin:** structure derived from Themesflat *Isak Personal Portfolio* HTML template
**Contact:** ayushahir434@gmail.com · [github.com/ayushahir434](https://github.com/ayushahir434)

> The underlying layout came from a commercial HTML template. Keep it as a personal site —
> it is not a redistributable product.

---

## Layout

- **Left:** Sticky profile card (avatar, "Available for Work", GitHub/LinkedIn, rotating role text, Let's talk / Download CV)
- **Right:** Scrollable content sections
- **Far right:** Vertical icon nav (Home → Contact) + dark/light toggle
- **Background:** Dark canvas + looping MP4 overlay (`overlay-2.mp4`) + cloud texture
- **Default mode:** `data-default-mode="dark"` (first visit only — the visitor's saved choice wins after that)

## Sections (anchors)

| ID | Section |
|----|---------|
| `#home` | Hero — headline, counters, tech marquee |
| `#about` | About + project/education highlights |
| `#education` | Education & Experience timeline + Featured Product + Published Apps + Certifications |
| `#work` | Work Highlights (2 projects, sticky stack + fullscreen detail modal) |
| `#service` | Services accordion (Web Development, Mobile App Development, Backend/APIs/Deployment) |
| `#tech` | Tech stack by category |
| `#contact` | Contact form + phone / email / LinkedIn |
| `#footer` | Footer |

## Content map

- **Name:** Ayush Ladumor
- **Role:** Full Stack Web & Flutter Developer
- **Location:** Bardoli, Gujarat, India
- **Contact:** +91 99255 74559 · ayushahir434@gmail.com · linkedin.com/in/ayush-ladumor
- **Tagline:** "I'm building web apps & interfaces that people actually use"
- **Stats:** 9+ apps & projects shipped · 10+ technologies
- **Current role:** Full Stack Developer at BrainFleck Solutions (Sep 2025 – present)
- **Education:**
  - BCA — Uka Tarsadia University (Jun 2022 – May 2025), CGPA 7.05
  - High School Diploma — GSEB, Gujarat (2022)
- **Certifications:** Google Analytics for Beginners · Introduction to Search Engine Optimization
- **Featured product:** AutoPubliX — AI social media automation SaaS (autopublix.com + Android & iOS apps)
- **Published apps (Google Play, BrainFleck Solutions):** JapTap · OvaCycle · Habit Tracker · Debt Payoff Planner · ProPushup · ProSquat
- **Projects:**
  - **BENEDICTUS** (2025) — spiritual platform, React.js / Tailwind CSS / jQuery
  - **Threads Online** (2024) — women's apparel e-commerce, PHP / MySQL / JavaScript

## Design tokens

```css
--primary: #00DE51;   /* neon green CTA */
--bg-3: #0F0F0F;      /* dark surface */
--surface: #F5F5F5;   /* light surface */
--white / --black + opacity scales
```

**Fonts:** Inter / Inter Display (local woff2) + EB Garamond (Google Fonts)
**Icons:** Icomoon
**Motion:** GSAP + ScrollTrigger + SplitText, Lenis smooth scroll, countTo counters

## Theme presets (settings panel)

Light: Silver Dawn, Lavender Stone, Ocean Breeze
Dark: Midnight Fade, Charcoal Mist, Forest Shadow

## Stack

Static HTML + Bootstrap 5 + jQuery + GSAP + Lenis. No build step, no framework.

## Contact form

Posts JSON-AJAX to **FormSubmit** (`https://formsubmit.co/ajax/ayushahir434@gmail.com`).
The **first** submission triggers a one-time activation email — click the link in it once and
the form goes live. To switch providers (Formspree, Web3Forms), change only the `action` URL
in [`index.html`](index.html); the handler in [`main.js`](assets/js/main.js) already reads all
three response shapes.

## Known follow-ups

- `assets/images/overlay-2.mp4` is **5.8 MB** and `avatar/ayush.png` is **1.5 MB** — both need
  compressing (no ffmpeg/ImageMagick on this machine, so it has to be done elsewhere).
- Update the `og:url` / `canonical` / `og:image` host in `<head>` once the real domain is known.
- Service section images (`service-1..6.jpg`) are still stock template photos.

## Preview locally

```bash
python3 -m http.server 5173
# open http://localhost:5173/index.html
```
