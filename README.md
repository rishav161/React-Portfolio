# Rishav Jaiswal — Portfolio

Personal portfolio built with React 18, Vite, and Framer Motion.

## Local development

```sh
npm ci
npm run dev
```

Run `npm run build` for the production output in `dist/`. Vercel can use the existing Vite deployment configuration.

## Features

- Animated hero, section reveals, hover effects, and scroll progress, with reduced-motion support.
- Searchable personal projects and animated category filtering.
- Quick navigation: Ctrl/Cmd+K, or the command button in the header.
- Light-only cobalt/ink visual identity, responsive mobile navigation, and keyboard focus styles.
- Experience covering IRMA Engine, Hiremitra, and Campaign Pulse, separate from personal projects.
- Copy-email action, downloadable existing resume, and the existing EmailJS contact form.

## Content

The active layout and experience copy live in `src/App.jsx`. Personal projects and course information live in `src/components/data/projects.json` and `certifications.json`. The contact form is in `src/components/Contact.jsx`; styles are in `src/index.css`. The existing resume is under `src/pdf/`.

The previous section components remain in the repository for reference but are not mounted by the refreshed app.

## Verification

The production build and browser checks cover desktop/mobile layout, light-only appearance, project filters, search empty states, quick navigation, project shortcuts, image loading, and empty contact-form validation. No real email was sent during testing; delivery still depends on the existing EmailJS service configuration.

## Design references

Typography and motion references: Dennis Snellenberg (https://www.dennissnellenberg.com/), Rauno Freiberg (https://rauno.me/), and Brittany Chiang (https://brittanychiang.com/). Layout and code are original to this portfolio update.
