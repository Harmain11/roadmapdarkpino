# RoadmapDarkPino

A modern, visually engaging landing page for Dark Pino, combining luxury dining with meme coin branding through smooth animations and a sleek dark theme.

## Overview

RoadmapDarkPino is a responsive single-page web project designed to showcase the Dark Pino menu and related features. It uses modern CSS animations and TailwindCSS for styling, providing an elegant user experience with interactive sections including a program overview, menu, benefits, location map, token swap, and partnership information. The project integrates wallet connection UI elements linked to a Solana swap URL.

## Features

- Fixed transparent navigation bar with smooth scroll navigation.
- Responsive mobile-friendly menu with hamburger toggle.
- Hero section highlighting the Dark Pino menu with gradient text and call-to-action buttons.
- Animated section titles and content cards appearing on scroll using IntersectionObserver.
- Thematic color palette aligned with luxurious dark and gold tones.
- Integration of Google Fonts for a refined typography style.
- Wallet connect call-to-action linked to a Solana token swap.
- Background images with gradient overlays for visual depth.

## Tech Stack

- HTML5 for markup.
- CSS3 including custom animations and TailwindCSS for utility-first styling.
- JavaScript (Vanilla) for interactivity and scroll-based animations.
- Google Fonts (Playfair Display and Inter) for typography.
- Tailwind CSS CDN for styling configuration.

## Folder Structure

```
/
├── index.html           # Main HTML landing page
├── css/
│   └── style.css        # Custom styles and animations
├── js/
│   └── script.js        # JavaScript for menu toggling and scroll animations
├── tailwind.config.js   # Tailwind CSS configuration file
└── assets/              # Contains images and favicon referenced in HTML (not shown in files)
```

- `index.html`: Core structure and content of the webpage.
- `css/style.css`: Defines custom animations, scroll-behavior, and other styles complementing TailwindCSS.
- `js/script.js`: Handles navigation menu toggling and animations triggered on scroll using IntersectionObserver.
- `tailwind.config.js`: Tailwind CSS theme extensions (font family, colors, background images).
- `assets/`: Contains images used for backgrounds, favicon, and other visual elements.

## Setup

1. Clone or download this repository.
2. Ensure an HTTP server is available to properly load assets and scripts (e.g., use VSCode Live Server or `python -m http.server`).
3. No additional package installation is required as TailwindCSS is loaded via CDN.

## Usage

- Open `index.html` in a modern web browser.
- Navigate through sections using the top menu bar.
- On mobile devices, use the hamburger menu for navigation.
- Click "Connect Wallet" button to be redirected to the Solana token swap interface.
- Observe smooth fade and slide animations as you scroll through the page.

## Status

This project is under active development and may receive further enhancements and refinements.