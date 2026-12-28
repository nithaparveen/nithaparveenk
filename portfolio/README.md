# Nitha Parveen: portfolio

An atlas of projects, four plates each, all drawn in code and laid on a paper globe you can drag.

Next.js (static export), React, TypeScript, Tailwind CSS, three.js with React Three Fiber, GSAP and Lenis.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the finished site to out/
```

Every push to `master` publishes the site: https://nithaparveen.github.io/nithaparveenk/ (see `.github/workflows/deploy.yml`).

On GitHub Pages it lives under `/<repository>/`. To make that same build yourself:

```bash
NEXT_PUBLIC_BASE_PATH=/nithaparveenk npm run build
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content/site.ts` | All the content: projects, skills, experience, contact, wording |
| `src/plates/` | The plates: a small drawing kit, phone screens, browser pages (`desks.ts`), templates, and the atlas painter |
| `src/scene/` | The globe: shaders, camera poses, dragging, and the state shared with the page |
| `src/motion/` | Smooth scroll, the intro, and every scroll-driven change |
| `src/components/` | The sections and the project page |

## Adding a project

Add an entry to `PROJECTS` in `src/content/site.ts`, in the place where it should appear, with its colours and four plates (any template from `src/plates/templates.ts`). The atlas, the index, the project pages and every count in the text follow.

- `made` says what you built for it (`Mobile`, `Web`, `Back end`, `Cloud`). It decides the number beside each row of the skills section.
- `text`, `tech`, `scale`, `link` and `highlights` are optional. The project page shows the ones that are filled in.
- The figures and names on the plates are placeholders. Keep real ones out of them.

## Changing the colours

`src/content/theme.ts` holds every colour of the page: the light half, the dark half, and the paper of the globe. The plates keep their own colours, listed with each project; `ACCENT` in `src/content/site.ts` is the red they share.

Two files carry the colours as well and are changed by hand: `src/app/icon.svg` and the share image, `src/app/opengraph-image.jpg`.

## Variants

Visitors who prefer reduced motion get a still globe and a plain grid of projects; browsers without WebGL 2 get a drawn stand-in. Both keep every project one click away.
