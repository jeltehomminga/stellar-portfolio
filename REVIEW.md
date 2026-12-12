# Review rules

The design system is in `DESIGN.md`. Flag any change that breaks these rules.

- Contrast: check each text colour against every surface it sits on (`--paper`, `--paper-raised`, `--accent-soft`), in light and dark. Below 4.5:1 fails. Never round up.
- Focus: every interactive element keeps the global `:focus-visible` outline. Flag `focus-visible:outline-none`, and `.group:focus-visible` on an element that cannot take focus.
- Motion: scroll reveals animate `transform` only, never opacity. All motion is off under `prefers-reduced-motion`.
- Scroll-driven animations use longhand properties, never the `animation` shorthand.
- Phones: nothing except code blocks scrolls sideways at 320px.
- MDX posts: JSX props are strings (`width="1200"`), because `next-mdx-remote` removes `{…}`.
- Images: a replaced image gets a new filename. Share images are opaque JPEGs.

Do not flag the 404s for `/_vercel/*` scripts outside Vercel.
