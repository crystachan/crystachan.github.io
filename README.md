# crystalchan.co.uk

A static copy of the Crystal Chan portfolio, rebuilt from the original Squarespace site so it can be hosted for free on GitHub Pages.

- Every page is plain HTML in its own folder (`about/index.html`, `crystalchan/apple/index.html`, …), so the web addresses match the old site.
- Shared styles: `assets/site.css`. Small scripts (mobile menu, scroll-in animations, background videos): `assets/site.js`.
- Images: `assets/img/`. Fonts: `assets/fonts/` (EB Garamond, a free stand-in for Adobe Garamond).
- Videos: `assets/video/`. See **VIDEOS.md** for the files to add.

## Editing text
Open the page's `index.html`, find the sentence and change it. Keep the surrounding tags as they are.

## Preview on your computer
From this folder run `python3 -m http.server 8080`, then open http://localhost:8080.
