# resume-builder

A local resume desk: type on the drafting rail, watch an A4 plot update, export a PDF. There are no templates, accounts, or theme marketplaces.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173/`). You should see a blueprint-blue CAD table: cyan grid, a drafting sidebar on the left, and a white A4 plot on the right.

- **Load Jonah Hale** fills a millworker’s resume so the sheet is not empty.
- **Plot A4 PDF** plots that page. It refuses to print until the title block has a name.
- Drafts stay in `localStorage`. **New sheet** wipes them.

```bash
npm run build
npm run preview
```

## Look

The UI is a CAD plot on vellum: Overpass labels, Inconsolata fields, blueprint `#0b3d91`, white plot, cyan construction grid. The A4 preview is plotter output, not a cream letter on oak.

## Layout of the code

- `src/domain` — resume shape, ids, export rules
- `src/data` — Jonah Hale seed and local draft storage
- `src/ui` — drafting-rail editors, A4 plot preview, PDF export

## Screenshot

![Drafting rail and live A4 plot](docs/desk.png)
