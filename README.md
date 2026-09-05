# resume-builder

A local resume editor: fill in sections on the left, watch an A4 page in the center, export a PDF. There are no templates, accounts, or theme marketplaces.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173/`). You should see a light gray canvas, a white section list on the left, a quiet toolbar, and a centered A4 page.

- **Load sample** fills Jonah Hale’s resume so the page is not empty.
- **Download PDF** exports that page. It refuses until the resume has a name.
- Drafts stay in `localStorage`. **New resume** wipes them.

```bash
npm run build
npm run preview
```

## Look

The UI follows a FlowCV-style editor: IBM Plex Sans for chrome, Source Serif 4 for the name on the page, navy type on a white sheet, light gray canvas. No CAD grid.

## Layout of the code

- `src/domain` — resume shape, ids, export rules
- `src/data` — Jonah Hale seed and local draft storage
- `src/ui` — section editors, A4 preview, PDF export

## Screenshot

![Sections on the left and a live A4 page](docs/desk.png)
