# Typing Practice

A browser-based typing practice app featuring adjustable paragraph lengths, a
typewriter-sound effect, an on-screen keyboard, and light/dark themes.

## Tech stack

Pure static front-end — no build step or dependencies:

- `index.html` — markup
- `style.css` — styling
- `script.js` — app logic
- `sound.mp3`, `fool.mp3` — audio effects

## Running locally

Open `index.html` directly in a browser, or serve the folder with any static
server:

```bash
npx serve .
```

## Deployment

Deployed as a static site on [Vercel](https://vercel.com) — zero configuration
required, since `index.html` sits at the project root.
