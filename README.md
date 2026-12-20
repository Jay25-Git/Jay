# jai.board — portfolio

An interactive cork-board portfolio for **B. Jai Vishnu Vardhan Rao**, AI/ML engineer.
Visitors pan and zoom an infinite pin board, drag notes around, open project "case files",
take a guided tour, switch the lights off for a flashlight mode and leave sticky notes.

Built with Next.js (App Router, static export) + TypeScript. No UI libraries: the board
engine (camera, gestures, drag, strings, minimap) is in `components/Board.tsx`.

## Run locally (Windows, Command Prompt or Git Bash)

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit content

| What | File |
| --- | --- |
| Name, links, projects, experience, skills, education | `data/content.ts` |
| Where each note sits on the board, red strings, tour text | `components/layout.ts` |
| Sticky note text (Right now, Looking for, etc.) | `components/Items.tsx` → `StickyBody` |
| Polaroid illustrations | `components/Art.tsx` |
| Colours, paper styles, fonts | `app/globals.css` |
| Resume download | `public/resume.pdf` |

## Deploy on Vercel

```bash
git init
git add .
git commit -m "Portfolio board"
git branch -M main
git remote add origin https://github.com/Jay25-Git/portfolio.git
git push -u origin main
```

Then on vercel.com → **Add New → Project** → import the repo → **Deploy** (defaults work).
For a custom domain like `jai.nokto.in`, add it under **Project → Settings → Domains**.

`next build` writes a fully static site to `out/`, so it also works on GitHub Pages or Netlify.

## Controls

- Drag the cork to move, scroll (mouse) or pinch (trackpad/touch) to zoom
- Drag any note; positions are remembered per visitor (🧹 resets)
- Click a polaroid or index card to open it
- Keys: `+` `-` zoom, `0` whole board, arrows pan, `Esc` close
- Phone: swipe to move, pinch to zoom, hold a note to lift it
