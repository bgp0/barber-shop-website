# The Gilded Razor — Barber Shop Website

A polished, single-page website for a fictional barber shop, built as a front-end demo project. Classic barber-pole stripes, a dark-and-brass palette, services with prices, barber profiles, and a working booking form with instant on-screen confirmation — all with zero external dependencies, so it runs perfectly offline.

![Screenshot](screenshot.png)

## Live demo

**https://bgp0.github.io/barber-shop-website/**

## Features

- **Hero section** — bold serif headline, rating/stats strip, and a hand-drawn inline SVG illustration (no image files needed)
- **Services & prices** — six services with duration, price, and "Book this" links that pre-select the service in the booking form
- **Meet the barbers** — four barber profiles with custom inline SVG avatars, specialties, and tags
- **Booking form** — name, phone, email, service, barber, date and time slot, with full client-side validation (including past-date and email checks) and an instant confirmation panel with a generated booking reference
- **Opening hours footer** — weekly hours plus a live "open now / closed" status calculated in JavaScript from the visitor's clock
- **Fully responsive** — collapsible mobile navigation and layouts that adapt from phone to widescreen
- **No external dependencies** — no CDNs, web fonts, or image requests; system font stacks, CSS gradients, and inline SVG only, so the page works completely offline
- **Accessible touches** — semantic landmarks, labelled form fields, focus styles, ARIA attributes on the nav toggle, and `prefers-reduced-motion` support

## Tech

- HTML5
- CSS3 (custom properties, Grid, Flexbox, gradients)
- Vanilla JavaScript (no frameworks or libraries)

## Project structure

```
barber-shop-website/
├── index.html        # Page markup and inline SVG artwork
├── css/
│   └── style.css     # All styling, responsive breakpoints
├── js/
│   └── main.js       # Mobile nav, open-now status, booking form logic
├── screenshot.png    # Homepage screenshot (1400×900)
└── README.md
```

## Run locally

No build step and no dependencies — just open the file:

```bash
# Option 1: open directly
open index.html        # macOS
xdg-open index.html    # Linux

# Option 2: serve it (recommended for a realistic preview)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Note

This is a **fictional demo project** created for portfolio purposes. The Gilded Razor, its barbers, prices, and contact details are invented, and the booking form runs entirely in the browser — no data is sent or stored anywhere.
