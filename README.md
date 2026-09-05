# resume-builder

A local resume desk: type on the blotter, watch an A4 sheet update, export a PDF. There are no templates, accounts, or theme marketplaces.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5175/` if 5173 is busy). You should see a dark oak desk, a green blotter on the left, and a blank cream page on the right.

- **Load Jonah Hale** fills a millworker’s resume so the sheet is not empty.
- **Download A4 PDF** inks that page. It refuses to print until the letterhead has a name.
- Drafts stay in `localStorage`. **Clear the sheet** wipes them.

```bash
npm run build
npm run preview
```

## Layout of the code

- `src/domain` — resume shape, ids, export rules
- `src/data` — Jonah Hale seed and local draft storage
- `src/ui` — blotter editors, A4 preview, PDF export

## Screenshot

![Desk with blotter and live A4 sheet](docs/desk.png)
