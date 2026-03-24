# Hair By Yo

Production-ready marketing site for **Hair By Yo**, a modern hair salon focused on custom wigs, lace installations, sew-ins, styling, and color. Built with Next.js (App Router), TypeScript, and CSS Modules, exported as a fully static site for simple hosting.

## Prerequisites

- Node.js 20.x or newer (LTS recommended)
- npm (bundled with Node)

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production build (static export)

This project sets `output: "export"` in `next.config.ts`. The build writes static files to the `out/` directory, suitable for Netlify, GitHub Pages, S3, or any static file host.

```bash
npm run build
```

After a successful build, deploy the contents of the `out/` folder.

## Lint

```bash
npm run lint
```

## Project structure

- `app/` — App Router pages, global styles, layout, metadata, and `not-found` UI
- `components/` — UI sections (Hero, services preview, testimonials, booking modal, navigation, footer, and so on)
- `contexts/` — Client context for the booking modal
- `hooks/` — Scroll reveal helpers, reduced-motion detection, and animated counters
- `lib/` — Shared copy, service catalog data, and site constants
- `public/` — Static assets such as `favicon.ico` and `public/images/`

## Configuration notes

- Remote images use `next/image` with domains configured in `next.config.ts` (for example `picsum.photos`). Static export uses `images.unoptimized: true` as required by Next.js for fully static output.
- Update `metadataBase` and social URLs in `lib/site.ts` when you connect a real domain and handles.

## Credits

- Typography: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) and [DM Sans](https://fonts.google.com/specimen/DM+Sans) via `next/font/google`
- Placeholder photography: [Picsum Photos](https://picsum.photos) (`https://picsum.photos/...`)
