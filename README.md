# Modern Portfolio Template

A premium, config-driven portfolio template for developers and creators. Dark/light mode, smooth animations, fully responsive, and ready to customize in minutes.

## Quick Start

```bash
# Serve locally (any static server works)
npx serve .
# or
python3 -m http.server 3000
# or just open index.html in a browser
```

## Customization

**Everything lives in one file: `js/config.js`**

| Section        | Key in config.js              |
|--------------- |-------------------------------|
| Meta / SEO     | `CONFIG.meta`                 |
| Navigation     | `CONFIG.nav`                  |
| Hero           | `CONFIG.hero`                 |
| About          | `CONFIG.about`                |
| Skills         | `CONFIG.skills`               |
| Projects       | `CONFIG.projects`             |
| Experience     | `CONFIG.experience`           |
| Testimonials   | `CONFIG.testimonials`         |
| Contact        | `CONFIG.contact`              |
| Social Links   | `CONFIG.social`               |
| Footer         | `CONFIG.footer`               |
| Default theme  | `CONFIG.theme.default`        |

### Change the accent color

Open `css/variables.css` and edit the three HSL values:

```css
--accent-h: 246;   /* Hue — 0-360 */
--accent-s: 89%;   /* Saturation */
--accent-l: 66%;   /* Lightness */
```

### Connect the contact form

Replace `formEndpoint` in `js/config.js` with your backend URL:

```js
formEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
```

Supports any HTTP endpoint that accepts `{ name, email, subject, message }` as JSON.

### Replace placeholder assets

| File                               | Replace with                  |
|------------------------------------|-------------------------------|
| `assets/avatar-placeholder.svg`    | Your profile photo (JPG/PNG)  |
| `assets/about-placeholder.svg`     | A secondary photo             |
| `assets/project-N-placeholder.svg` | Project screenshots           |
| `assets/avatar-N.svg`              | Client/colleague avatars      |
| `assets/favicon.svg`               | Your logo or monogram         |
| `assets/og-image.png`              | 1200x630 social preview image |
| `assets/resume.pdf`                | Your actual CV                |

## File Structure

```
Modern-Portfolio/
├── index.html              # Entry point (semantic, SEO-ready)
├── css/
│   ├── variables.css       # Design tokens (colors, spacing, fonts)
│   ├── reset.css           # Modern CSS reset
│   ├── base.css            # Global elements + utility classes
│   ├── components.css      # Reusable UI components
│   ├── sections.css        # Section-specific layouts
│   ├── animations.css      # Keyframes + scroll-reveal classes
│   └── responsive.css      # Breakpoints + mobile adjustments
├── js/
│   ├── config.js           # EDIT THIS to customize all content
│   ├── render.js           # Injects config into the DOM
│   ├── theme.js            # Dark/light mode with localStorage
│   ├── animations.js       # IntersectionObserver, parallax, tilt
│   ├── form.js             # Form validation + async submit
│   └── main.js             # Bootstrap orchestrator
└── assets/
    ├── favicon.svg
    ├── og-image.png
    ├── avatar-placeholder.svg
    ├── about-placeholder.svg
    ├── avatar-1..6.svg
    └── project-1..6-placeholder.svg
```

## Features

- Dark and Light mode (persisted via localStorage)
- Typing animation in hero with configurable titles
- Scroll-reveal animations using IntersectionObserver
- Subtle 3D card tilt on hover
- Animated counter for stat highlights
- Project category filter
- Scrollspy active nav links
- Hide-on-scroll / show-on-scroll-up navigation
- Accessible contact form with inline validation
- Zero runtime dependencies — vanilla HTML/CSS/JS
- Semantic HTML + ARIA attributes
- Open Graph + Twitter Card + JSON-LD structured data
- Print stylesheet
- Reduced motion support

## Browser Support

All modern browsers (Chrome, Firefox, Safari, Edge). Graceful degradation for older environments.
