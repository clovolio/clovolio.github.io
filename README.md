# clovolio.github.io

The landing page and docs for [Clovolio](https://github.com/clovolio/clovolio), served by GitHub Pages at
https://clovolio.github.io.

Plain HTML and CSS that GitHub Pages serves as is. It uses the app's "Emas Terang" colours and self-hosts
Plus Jakarta Sans (SIL Open Font License, `assets/fonts/OFL.txt`), so the page makes no
third-party requests.

Preview locally:

```sh
python -m http.server 4321
```

The screenshots in `assets/goals.png` and `assets/docs/` are taken from the app with made-up demo
data only.

## Docs

The docs live in `docs-src/` as Markdown. After editing, rebuild the HTML in `docs/` and commit both:

```sh
node tools/build-docs.mjs
```
