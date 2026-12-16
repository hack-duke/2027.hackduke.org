# How the site fits together

Run `npm run dev` and open the URL it prints.

Right now every section is a placeholder: a solid color (set in `<Name>.css`) with its
name in the middle (`.section-placeholder`). When you build your section, replace both
with the real content, and pass the exported art to `<Section bg={...}>`.

    App.jsx/.css       lists the sections and holds page-wide styles. Already complete
    layout.js          where each section starts and how tall it is (Figma px)
    Section.jsx/.css   the three layers and scaling. Shared: change by team agreement
    Nav/               sticky nav
    sections/<Name>/   one owner each: <Name>.jsx, <Name>.css, bg, fg, other images

## Who owns what

| Folder | Owner |
|---|---|
| `Nav/` | Bryan |
| `sections/Hero/` | Cody |
| `sections/About/` | Vikhram |
| `sections/Tracks/` | James |
| `sections/Schedule/` | Ryan |
| `sections/Speakers/` | Sophia |
| `sections/Sponsors/` | Rally |
| `sections/Faq/` | Sarah |
| Shared files (`App.*`, `Section.*`, `layout.js`, `index.css`, `config/`) and PR review | Shaine |

Branch off `dev`, open your PR into `dev`, and touch only your own folder. Never open a PR
into `main`: `main` is the live site. If you need a shared file changed, ask Shaine.

Each owner exports their own section's art from Figma (steps below) and makes their
section work on phones (700px wide and under).

## Art that crosses a section line

1. **It sits behind the text** (almost everything): do nothing. Export the section slice.
   Each slice holds its half and the halves meet at the line.
2. **It sits in front of text or a button**: put it in that section's `fg`.
3. **It moves, or is clickable, and crosses a line**: export it whole. The section where
   it starts owns it and places it in its own `children`. It may hang past the bottom edge.
   Remove it from both backgrounds first.

## Rules

- Only edit your own section folder. Prefix your class names (`.tracks-...`).
- Never let content make a section taller; the art would stop lining up. FAQ is last, so
  it is the one that may grow.
- Don't add z-index, transform, opacity, filter or overflow to `.section` itself.
- A moved guide means updating `layout.js` and re-exporting both sections that touch it.

## Exporting from Figma

- Backgrounds: hide BOTH "UI (build as HTML)" and "Foreground art (above UI)", then export
  the `export / bg-...` slice. Show only the pieces of foreground that cover no text
  (hero pole and wires), so they get baked in.
- Sponsors: the truck art lives inside the UI group, so hide only the title and logo slots.
- Foregrounds: show only the foreground pieces, export the same slice as a transparent PNG.
- Convert to WebP before committing, and name files `bg.webp` / `fg.webp`.
