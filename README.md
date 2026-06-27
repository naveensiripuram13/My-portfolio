# Naveen Siripuram — Portfolio Website

A modern, animated personal portfolio website showcasing skills, projects, education, and certifications.

## Features

- **Hero Section** — Short intro with profile photo, typing animation, and social links
- **Voice Introduction** — Click "Voice Intro" to hear an automated self-introduction (Web Speech API)
- **Animated Sections** — Scroll reveal animations, particle background, skill bars, counters
- **Responsive Design** — Works on desktop, tablet, and mobile

## Sections

1. Home (Hero + Voice Intro)
2. About (Professional Summary)
3. Skills (Technical Skills with progress bars)
4. Projects (CinemaGO, NextGen Junior College, eCommerce)
5. Education (Timeline)
6. Certifications
7. Contact (Form + details)

## Getting Started

1. **Add your profile photo** — Place your photo at `assets/profile.jpg` (recommended: 500×500px, square)
2. **Update social links** — Edit GitHub and LinkedIn URLs in `index.html` if needed
3. **Open the site** — Double-click `index.html` or use a local server:

```bash
# Using Python
python -m http.server 8080

# Using Node.js (npx)
npx serve .
```

Then open `http://localhost:8080` in your browser.

## Customization

| What | Where |
|------|-------|
| Profile photo | `assets/profile.jpg` |
| GitHub / LinkedIn URLs | `index.html` (hero & contact sections) |
| Voice intro text | `js/main.js` → `introText` variable |
| Colors & theme | `css/style.css` → `:root` variables |

## Tech Stack

- HTML5, CSS3, Vanilla JavaScript
- Font Awesome icons
- Google Fonts (Inter, Space Grotesk)
- Web Speech API for voice introduction

## Browser Support

Works best in Chrome, Edge, and Firefox. Voice intro requires a browser with Speech Synthesis support.

---

Built for **Naveen Siripuram** | naveensiripuram39@gmail.com
