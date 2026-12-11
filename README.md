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
- Original procedural 3D character built with Three.js: sculpted hair, glasses, a hoodie, laptop, floating seat, flowing instanced bead streams, cursor tracking and a wave interaction. The 3D engine loads separately; a drawn workbench is the fallback if WebGL is unavailable. Reduced motion starts the scene paused, with an explicit Play animation control. Rendering stops when offscreen or the browser tab is hidden.
- Experience is one numbered list of concise contributions. Every point combines the build, the problem or purpose, and the relevant tools; no repeated subheadings or unverified metrics.
- Project notebook with screenshots, overview, tools and source/demo links.
- Live component playground with color, corner radius, layout, save/reset controls and CSS preview.
- “Ask Rishav” portfolio guide with suggested questions, project lookup and grounded answers. This is a local, rule-based guide, not a generative AI service. It needs no API key and sends no chat data to a server. Unknown questions direct visitors to contact Rishav.
- Copy-email action, downloadable existing resume, and the existing EmailJS contact form.

## Content

The active layout and experience copy live in `src/App.jsx`. Personal projects and course information live in `src/components/data/projects.json` and `certifications.json`. Interactive features are in `DeveloperScene.jsx`, `PortfolioChat.jsx`, `ProjectExplorer.jsx` and `Playground.jsx`; answer matching is in `src/components/data/portfolioAnswers.js`. Styles are in `src/index.css` and `src/interactive.css`. The existing resume is under `src/pdf/`.

The previous section components remain in the repository for reference but are not mounted by the refreshed app.

## Verification

The production build and browser checks cover desktop/mobile layout, light-only appearance, project filters, search empty states, quick navigation, project shortcuts, image loading, and empty contact-form validation. No real email was sent during testing; delivery still depends on the existing EmailJS service configuration.

Run `node --test tests/portfolioAnswers.test.js` for portfolio guide regression tests. The interactive refresh also checks project notebook tabs, chat known/unknown responses, mobile menu dismissal, keyboard slider input, playground reset, and horizontal overflow at 375px.

## Design references

Inspiration: Josh Comeau (https://www.joshwcomeau.com/) for playful interaction, Emil Kowalski (https://emilkowal.ski/) for interface craft, and askJun (https://askjun.org/) for conversational portfolio discovery. The workbench illustration, layout and code are original; no reference artwork was copied.

## Motion and technical experience

The labeled header motion button and hero Play/Pause share one setting, saved in local storage when available. Reduced motion is respected by default; explicit playback enables section transitions as well as the 3D scene. The character uses a separate shoulder, elbow and wrist pose with raise, wave and return phases. A paused greeting shows a static open palm and then returns to rest.

Experience points slide into view, project cards reveal when reached rather than at page load, and skill cards and tool names enter in sequence. Reveals replay on returning to a section. Original animated circuit, browser-window and orbit drawings run only while visible and stop when motion is paused or the tab is hidden. Playground, learning and contact sections also reveal on scroll. The illustrative React → Node.js → Redis/BullMQ → worker → Prisma/SQL job flow runs automatically when reached, with a replay button; it performs no network action. Notebook tabs and playground controls retain their interaction animations.

Browser checks cover saved motion after refresh, pause/resume, viewport-triggered project cards, project filtering, automatic job completion, contact validation, and narrow-screen navigation without horizontal overflow.

Experience includes RBAC, bulk email delivery, Redis/BullMQ queues, retries, engagement tracking, Prisma-backed state, campaign credit workflows, AWS S3 uploads and OpenAI-powered assessment generation. No employer product names or unverified performance metrics are included.

Run `node --test tests/*.test.js` for answer-routing and wave-pose regression tests.
