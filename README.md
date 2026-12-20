# Annual review 2026: Raswanth M K

A one-page scroll story of the year: hero, numbers, shipped projects, proofs of concept, conclusion.

## Edit the content

All copy lives in `src/content/`:

| File | What it holds |
|---|---|
| `profile.ts` | Name, role, period, hero tagline, links |
| `projects.ts` | Shipped projects |
| `pocs.ts` | Proofs of concept |
| `stats.ts` | The numbers section |
| `showcases.ts` | Section headings for projects and POCs |
| `closing.ts` | Closing line and the shifts note |

### Add screenshots or recordings

1. Put the files in `public/projects/<project-id>/`. Convert recordings to `.mp4` and add a `.jpg` poster.
2. List them in the project's `shots`, using `projectMedia("<project-id>", "<file>")`.
   - Phone screens are shown in an iPhone by default.
   - `frame: "browser"` shows wide screens in a browser window.
   - `statusBar: "none"` skips the drawn status bar if the screenshot already has one.

A project with no `shots` and no `visual` is shown as text only.

## Project structure

```
src/
  app/                 layout, page, fonts, global styles
  content/             all copy and data, typed in types.ts
  components/
    layout/            smooth scrolling, scroll progress dial
    sections/          hero, stats, showcase, conclusion
    devices/           iPhone, Android and browser frames
    live-activity/     Dynamic Island and Android notification
    visuals/           CodePush, New Architecture and upgrade animations
    ui/                shared pieces: tags, eyebrow labels, links, image
  hooks/               cycle, countdown, sequence, in-view and size hooks
  lib/                 asset paths, motion presets, theme colours, helpers
public/
  brand/foodhub/       Foodhub logo and order status icons
  projects/<id>/       screenshots and recordings per project
```

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Host on GitHub Pages

1. Create a GitHub repo and push this project to its `main` branch.
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` builds and deploys the site using `.github/workflows/deploy.yml`.
   It is served at `https://<user>.github.io/<repo>/`, or at the root if the repo is named `<user>.github.io`.

## Credits

Some components are adapted from [Skiper UI](https://skiper-ui.com) (free tier, attribution required):
skiper30 (hero parallax), skiper37 (counters), skiper28 (3D closing text), skiper40 (links), skiper89 (scroll progress).
The project showcase (in the style of skiper80) and the FH Dynamic Island are written from scratch for this site.
