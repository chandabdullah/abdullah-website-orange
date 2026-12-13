# Abdullah · personal website

Next.js 15 (App Router) + React 19 + TypeScript. No UI libraries; plain CSS. Fonts are self-hosted.

## Run it locally

You need Node.js 18.18 or newer (20 or 22 recommended).

```bash
npm install
npm run dev        # http://localhost:3000
```

Production check:

```bash
npm run build
npm start
```

## Deploy

**Vercel (easiest):** push this folder to a GitHub repo, then on vercel.com choose *Add New → Project*, import the repo and press Deploy. No settings needed.

When you have a custom domain, change `url` in `content/site.ts`. It is used for SEO, the sitemap and social previews.

## Edit content (no coding needed)

| What | Where |
|---|---|
| Name, email, links, pop-up sound | `content/site.ts` |
| Projects in the four work rows | `content/work.ts` |
| The path, articles, impact numbers, rules, tour stops | `content/pages.ts` |
| Project screens (3 per project) | `public/img/work/<key>-1.jpg`, `-2.jpg`, `-3.jpg` (1 = centre) |
| Project logos | `public/img/logos/<key>.png` (also set `logo: { w, h }` in `content/work.ts`) |
| Pop-up sound | `public/audio/popup.mp3` (loops while the pop-up is open) |
| Social share image | `app/opengraph-image.png` and `app/twitter-image.png` (1200×630) |
| Favicon | `app/icon.svg` |

Search the project for `TODO` to find what still needs real content (the ready-crud description and the article links).

## How it's built

```
app/
  layout.tsx           fonts, SEO metadata
  page.tsx             the page: puts every section together
  globals.css          all styles (Ember theme)
  sitemap.ts, robots.ts, icon.svg, opengraph-image.png
components/
  SiteProvider.tsx     shared state: comfort settings, sounds, pop-ups, toast, tour, grid
  effects/PointerEffects.tsx   eyes that follow the cursor, large pointer ring, venom slime
  layout/              Header, GuidePill (menu + guided tour), ComfortPanel, Icons
  hero/                Hero (colour chip, name swap, dots, timeline), Mascot (Ember)
  work/                Work rows (manual horizontal scroll), ProjectCard, VenomButton
  sections/            Rules (board, scope slider, break-it game), Impact, Path, Writing, Contact, Footer
  dialogs/             NumbersDialog (comic pop-up + spider), EndDialog
content/               all the text and data
lib/
  sound.ts             Web Audio sound effects + looping pop-up clip
  venom.ts             WebGL2 slime shader for the venom button
```

## Accessibility

Comfort settings (top right) are saved per visitor: sound, motion, Ember (mascot and eye tracking), large pointer and stronger contrast. Motion starts off for visitors whose system asks for reduced motion. The page also has keyboard-operable tabs and rows, Escape to close pop-ups, focus kept inside open pop-ups, a skip link and visible focus outlines.

## Credits

- Venom button effect written for this site, inspired by "Venom Button" by Alex Karpov (21st.dev, MIT).
- Fonts: Inter, Instrument Serif and Bangers (all SIL Open Font License).
- The pop-up sound is a file you supplied; make sure you're comfortable publishing it.
