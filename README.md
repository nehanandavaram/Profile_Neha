# Neha Nandavaram — Portfolio

A personal portfolio site for Neha Nandavaram, Full-Stack Developer & UI/UX Designer. Built with plain HTML, CSS, and vanilla JavaScript — no build step or framework required.

**Live sections:** Home · About · Technical Skills · Experience · Projects · Education · Certifications · Achievements · Challenges I Enjoy · Principles

## Features

- **Dark / light theme toggle** — preference is saved to `localStorage` and falls back to the OS `prefers-color-scheme` on first visit.
- **Responsive sidebar navigation** — fixed sidebar on desktop, collapsible hamburger menu on mobile.
- **Scrollspy** — the active sidebar link updates automatically as you scroll through sections.
- **Scroll-reveal animations** — cards and sections fade/slide in with a staggered delay as they enter the viewport.
- **3D tilt + spotlight effect** on cards — desktop only, disabled for touch devices and users with `prefers-reduced-motion` set.
- **Accessible by default** — respects reduced-motion preferences and uses semantic section landmarks with matching nav anchors.

## Project structure

```
neha/
├── index.html      # Page markup and content
├── style.css       # All styling, theming, and animations
├── app.js          # Theme toggle, mobile nav, scrollspy, scroll-reveal, tilt effects
├── neha.jpg        # Hero portrait photo
├── logo.png        # Sidebar profile logo/avatar
├── SIH.jpeg        # Certificate: Smart India Hackathon
├── nptel_cert.png  # Certificate: NPTEL (IIT Madras)
├── cogni.png       # Certificate: Cognizant Technoverse Hackathon
├── git.png         # Certificate: Git & GitHub (Udemy)
└── README.md
```

## Running locally

No build tools or dependencies are needed. Either:

- Double-click `index.html` to open it directly in a browser, or
- Serve it locally for a closer-to-production experience (recommended, since some browsers restrict local file access for certain features):

  ```bash
  npx serve .
  # or
  python -m http.server 8000
  ```

  Then visit `http://localhost:8000` (or the port `serve` prints).

## Customizing

- **Colors & theme:** all design tokens (colors, fonts, radii, shadows) live in the `:root` and `body.light-mode` blocks at the top of [style.css](style.css).
- **Content:** edit the text directly in [index.html](index.html) — each section is clearly commented (`<!-- 1. HOME / HERO SECTION -->`, etc.).
- **Certificates:** replace the linked image/PDF files and update the `href` on each `.cert-link` in the Certifications section.

## Deployment

Being fully static, this site can be deployed as-is to any static host — GitHub Pages, Netlify, Vercel, or Cloudflare Pages all work with zero configuration.

## Contact

- Email: nehanandavaram@gmail.com
- GitHub: [github.com/nehanandavaram](https://github.com/nehanandavaram)
- LinkedIn: [linkedin.com/in/neha-nandavaram-a9138b31b](https://www.linkedin.com/in/neha-nandavaram-a9138b31b/)
