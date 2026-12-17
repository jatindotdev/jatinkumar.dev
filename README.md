# jatinkumar.dev

My site. By day, software engineer at Headout. By night, small apps of my own.

The top of the page is a day and night dial. It opens at the current time in Bangalore. Drag the sun or the moon to turn the day.

A cursor shows how once, then waits with a "Drag me" tag until you drag. It stays away for the rest of that visit. Open a new tab to see it again.

## Run it

Plain HTML, CSS and two small scripts.

```sh
bun install
bun run dev
```

A push to `main` checks the site and deploys it to Cloudflare (`.github/workflows/ci.yml`).

## Where things are

- `public/`: the site. Everything in it is public.
  - `index.html`, `cv.html`: the home page and the résumé
  - `css/site.css`: shared styles and the dial's layout
  - `js/day.js`: the clock, the sky's colours and dragging
  - `js/move.js`: the motion between the two pages
  - `images/apps/`: real captures of each app, sized to the pixels they are shown at (`-2x`, `-3x`)
  - `images/card.png`: the link preview
  - `_headers`: security headers and caching
- `scripts/build.ts`: copies `public/` to `dist/` and versions the CSS and script links. `dev` and the deploy run it for you
- `resume/`: the résumé's words, look and builder
- `cloudflare.config.ts`: the Cloudflare setup. It serves files only. The `cv.` and `www.` redirects are rules on the domain, in Cloudflare under Rules
- `assets/profile.png`: the full photo the moon is cut from

**Changing a picture?** Browsers keep the old one for about a day. Give it a new file name to show it straight away. A changed font always needs a new name. CSS and scripts take care of themselves.

The older version of this site is on the `old-site` branch.

## Change the résumé

Everything is in `resume/resume.json`. Edit it, then write the page and the PDF:

```sh
bun run resume
```

- Commit `public/cv.html` and `public/files/jatin-resume.pdf` along with your edit. CI fails if they are out of date.
- `**bold**` and `[words](https://link)` work in the text.
- It warns you if the PDF runs past one page.
- `bun run resume --check` fails if the page or the PDF is out of date.
- The PDF's look is in `resume/resume.typ`, made with [Typst](https://typst.app).

## Credits

Type is [Anek Latin](https://github.com/EkType/Anek) by Ek Type, under the SIL Open Font License (`public/fonts/anek-latin-OFL.txt`). The file here keeps only the Western letters, weights 400 to 800 and widths 100 to 125.

The PDF uses [XCharter](https://ctan.org/pkg/xcharter), based on Bitstream Charter (`resume/fonts/LICENSE.txt`).
