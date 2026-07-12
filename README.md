# Jebarson Immanuel — Security Researcher Portfolio

A modern, responsive portfolio website built for showcasing cybersecurity research, vulnerability disclosures, and professional achievements.

**Live:** [jebarsonimmanuel.com](https://jebarsonimmanuel.com)

## Overview

Personal portfolio for Jebarson Immanuel, a Web Penetration Tester and Security Researcher with 4+ years of experience in identifying real-world vulnerabilities across 50+ organizations including Google, SAP, Nokia, Bosch, Oracle, and more.

## Features

- Glassmorphic translucent navbar with resume preview modal
- Animated dot grid background with 5 sweep glow effects
- Company name marquee showcasing Hall of Fame recognitions
- Section header slide-in animations on scroll
- Smooth scroll navigation
- Hall of Fame and Acknowledgements gallery with lightbox
- Medium blog integration via RSS feed
- Fully responsive design (mobile, tablet, desktop)
- SEO optimized with sitemap and structured data

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Build | Vite 5 |
| Styling | Tailwind CSS 3.4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Deployment | Netlify |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Glassmorphic navbar with resume button
│   ├── Hero.jsx            # Landing section with company marquee
│   ├── About.jsx           # Bio, experience, and education
│   ├── Certifications.jsx  # Security certifications gallery
│   ├── Achievements.jsx    # Hall of Fame & Acknowledgements
│   ├── Testimonials.jsx    # Professional recommendations
│   ├── Publications.jsx    # Medium blog posts via RSS
│   ├── Contact.jsx         # Contact section with social links
│   └── ResumeModal.jsx     # PDF resume preview overlay
├── App.jsx
├── main.jsx
└── index.css               # Global styles, dot grid, sweep glows
```

## License

All rights reserved. This portfolio and its contents are the intellectual property of Jebarson Immanuel.
