# New site: how it fits together

Run `npm run dev` and open `/?new`. The normal URL still shows the temporary landing page.

    layout.js          where each section starts and how tall it is (Figma px)
    Section.jsx/.css   the three layers and scaling. Shared: change by team agreement
    Home.jsx           lists the sections. Already complete
    Nav/               sticky nav
    sections/<Name>/   one owner each: <Name>.jsx, <Name>.css, bg, fg, other images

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
