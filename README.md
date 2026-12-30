# Ayush Ladumor — Portfolio

**Live:** <https://ayushladumordev.github.io/ayush-portfolio/>

Personal portfolio of **Ayush Ladumor**, a Full Stack Web and Flutter developer based in Bardoli, Gujarat, India.

A single-page static site: no build step, no framework, no `node_modules`. Open `index.html` and it runs.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap%205-7952B3?logo=bootstrap&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=greensock&logoColor=black)

---

## Highlights

- **Dark / light mode** with six colour presets, remembered in `localStorage`
- **Scroll-driven motion** — GSAP + ScrollTrigger + SplitText, with Lenis smooth scrolling
- **Fullscreen project detail view** with its own nested smooth-scroll instance, keyboard navigation and focus handling
- **Working contact form** over JSON-AJAX, no backend required
- **Fully responsive**, down to 360px
- Complete SEO and Open Graph / Twitter Card metadata

## Sections

| Anchor | Contents |
|---|---|
| `#home` | Hero, counters, rotating tech marquee |
| `#about` | Bio and highlight list |
| `#education` | Experience timeline, featured product, published apps, certifications |
| `#work` | Project highlights with a fullscreen detail modal |
| `#service` | Services accordion |
| `#tech` | Tech stack by category |
| `#contact` | Contact form, phone, email, LinkedIn |

## Featured in this portfolio

**[AutoPubliX](https://autopublix.com)** — an AI social media automation SaaS built at BrainFleck Solutions. Schedules posts, auto-replies to comments and DMs, and generates content across Instagram, Facebook, Threads, LinkedIn and X. Available on [Google Play](https://play.google.com/store/apps/details?id=com.bfs.autopublix) and the [App Store](https://apps.apple.com/us/app/autopublix-ai-social-manager/id6760115546).

Six more Flutter apps shipped to Google Play: JapTap, OvaCycle, Habit Tracker, Debt Payoff Planner, ProPushup and ProSquat.

## Tech stack

**Markup & styling** — HTML5, CSS3, Bootstrap 5, Inter / Inter Display (self-hosted woff2), Icomoon
**Scripting** — Vanilla JavaScript, jQuery
**Motion** — GSAP, ScrollTrigger, SplitText, ScrollToPlugin, Lenis
**Forms** — jQuery Validate + [Web3Forms](https://web3forms.com)

## Structure

```
.
├── index.html              # the entire page
├── assets/
│   ├── css/                # bootstrap, animate, lenis, styles.css (site styles)
│   ├── js/                 # main.js + gsapAnimation.js are the site's own code
│   ├── fonts/              # Inter + Inter Display, self-hosted
│   ├── icon/icomoon/       # icon font
│   ├── images/             # avatar, app icons, section imagery, background video
│   └── ayush_ladumor.pdf   # downloadable CV
├── README.md
└── SCRAPE-SUMMARY.md       # content map and design tokens
```

Only `assets/js/main.js`, `assets/js/gsapAnimation.js`, `assets/js/smooth.js` and the custom blocks at the end of `assets/css/styles.css` are hand-written. Everything else in `js/` and `css/` is a vendored library.

## Running locally

No dependencies to install. Serve the folder over HTTP — opening `index.html` with `file://` will break the font and video loading.

```bash
git clone https://github.com/ayushladumordev/ayush-portfolio.git
cd ayush-portfolio

python -m http.server 5173     # or: npx serve .
```

Then open <http://localhost:5173>.

## Contact form

The form posts JSON-AJAX to [Web3Forms](https://web3forms.com), so there is no server to run.

> **Setup step:** grab a free access key at <https://web3forms.com> — you enter an email, the key arrives instantly — then paste it into the `access_key` hidden input in `index.html`, replacing `PASTE-YOUR-WEB3FORMS-KEY-HERE`.
>
> Until that key is set the form degrades gracefully: submitting opens the visitor's email client with the message pre-filled, so it is never a dead end.

To switch providers, change only the `action` URL on the `#contactform` element — the handler in [`assets/js/main.js`](assets/js/main.js) accepts the `{ "success": true }` response shape used by Web3Forms, Formspree and getform alike.

## Deployment

Any static host works — Vercel, Netlify, GitHub Pages, Cloudflare Pages. There is nothing to build; point the host at the repository root.

Currently deployed on **GitHub Pages** from `main` / root — <https://ayushladumordev.github.io/ayush-portfolio/>.

> Moving to a custom domain? Update `og:url`, `og:image`, `twitter:image` and the `canonical` link in the `<head>` of `index.html` to match, or the social preview will keep pointing at the old host.

## Credits

The layout and base styling derive from the **Isak — Personal Portfolio** HTML template by [Themesflat](https://themesflat.co/). All content, copy, the custom sections (featured product, published apps, certifications) and the site-specific CSS and JavaScript are my own.

Third-party libraries retain their respective licences: [Bootstrap](https://getbootstrap.com/) (MIT), [jQuery](https://jquery.com/) (MIT), [GSAP](https://gsap.com/) (standard "no charge" licence), [Lenis](https://github.com/darkroomengineering/lenis) (MIT), [Inter](https://rsms.me/inter/) (SIL OFL 1.1).

## Contact

- **Email** — [ayushahir434@gmail.com](mailto:ayushahir434@gmail.com)
- **Phone** — [+91 99255 74559](tel:+919925574559)
- **LinkedIn** — [in/ayush-ladumor](https://www.linkedin.com/in/ayush-ladumor)
- **GitHub** — [@ayushahir434](https://github.com/ayushahir434)
