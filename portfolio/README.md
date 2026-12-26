# Nitha Parveen: portfolio

An atlas of ten projects: 48 plates, all drawn in code, laid on a paper globe you can drag.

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
| `src/plates/` | The plates: a small drawing kit, phone screens, templates, and the atlas painter |
| `src/scene/` | The globe: shaders, camera poses, dragging, and the state shared with the page |
| `src/motion/` | Smooth scroll, the intro, and every scroll-driven change |
| `src/components/` | The sections and the project page |

## Adding a project

Add an entry at the top of `PROJECTS` in `src/content/site.ts` with its colours and four plates (any template from `src/plates/templates.ts`). The atlas, the index and the project pages follow. Then update the counts written in `COPY`, such as "(10) projects".

## Changing the accent

`ACCENT` in `src/content/site.ts` colours the page and the plates. It is also the focus ring, so keep it at 3:1 or more against `#E6E0D3`.

## Variants

Visitors who prefer reduced motion get a still globe and a plain grid of projects; browsers without WebGL 2 get a drawn stand-in. Both keep every project one click away.
