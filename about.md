# Editing EigenLore

Run `npm install` once, then `npm run dev` and open [the local site](http://localhost:3000/eigenLore/). Run `npm run build` to check the production static export in `out/`.

## Where things live

| I want to edit… | Open |
| --- | --- |
| A blog post, project, or story | `src/content/blog/<slug>/content.ts`, `src/content/projects/<slug>/content.ts`, or `src/content/stories/<slug>/content.ts` |
| The order of cards | The `index.ts` in that collection. The home page uses the first three listed entries from each collection. |
| The home page, About page, or a section listing | The corresponding `page.tsx` in `src/app/` |
| The navigation, footer, or theme | `src/components/site/` and `src/app/globals.css` |
| Article layouts, cards, or Markdown rendering | `src/components/content/` |
| An image, PDF, or other downloadable file | `public/` |

## Add a regular entry

1. Copy an existing `content.ts` into a new folder in the same collection. A short entry like [Disc Golf](src/content/blog/disc-golf/content.ts) is a good starting point.
2. Update the title, description, date, and slug. Use the same slug for the folder name and the `slug` field. The slug is the last part of the URL.
3. Write the body in the `content` Markdown string. It supports math and images. For example, place an image at `public/experiments/orbit.png` and write `![Orbit diagram](/experiments/orbit.png)`.
4. Import the entry in the collection's `index.ts` and place it in the array where you want its card to appear. Use `unlisted: true` for entries you want to share by direct link.

Use `image` for the card thumbnail, `heroImage` for a cover on the article, and `pdf` for a PDF preview and download links.

## Build a custom entry

Keep the card information in `content.ts` and put the custom React component beside it. Leave out the Markdown string and register the component under the entry's slug in [custom-views.ts](src/content/custom-views.ts).

- **Custom article body.** Add a default-exported `Body.tsx` and register it as `Body`. This keeps the standard title, date, tags, and optional PDF preview. [Zuko V1](src/content/projects/zuko-v1/Body.tsx) uses this for section cards with galleries, video, and schematics.
- **Custom page.** Add a default-exported `Page.tsx` and register it as `Page`. Your component controls the full layout and can use the shared navbar and footer. [ECE1100](src/content/blog/ece1100/Page.tsx) uses this for its table of contents, custom links, and embedded posts.

Import the component in [custom-views.ts](src/content/custom-views.ts) and add it under its collection and slug. For example, Zuko is registered under `project` as `['zuko-v1', { Body: ZukoBody }]`.

A custom component can render Markdown with `MarkdownRenderer` and mix it with JSX. To group Markdown images in the existing viewer, wrap their HTML images in `<div data-image-gallery>`. Use Next.js `Link` for site routes and `publicFile('/path/to/file')` for asset URLs in JSX so the GitHub Pages subdirectory is handled.

For page-specific styling or CSS animations, put a `styles.module.css` alongside your component and import it there. For a widget with click handlers, React state, or browser APIs, add `'use client'` at the top of the widget's own file and import it in `Body.tsx` or `Page.tsx`.

For a standalone page outside the three collections, add `src/app/<slug>/page.tsx` and link to it from an entry or the navigation.
