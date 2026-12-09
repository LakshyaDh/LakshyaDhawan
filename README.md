# Lakshya Dhawan | Portfolio

Personal portfolio site. Plain HTML, CSS and JavaScript. No build step, no frameworks.

## Files

```
index.html   page structure
style.css    all styling
script.js    ALL the content (edit the DATA object at the top)
assets/      put your resume PDF and project images here
```

## Editing content

Open `script.js` and edit the `DATA` object. Search for `TODO` to find everything that still needs your real info (dates, LinkedIn, GitHub, etc.).

## Project popups

Clicking a project card opens a popup with a photo gallery, a longer write-up, highlights, and links. To fill one in, find the project in `script.js` and edit:

```js
images: [
  { src: "assets/glider-fuselage.png", caption: "Fuselage CAD" },
  { src: "assets/glider-build.jpg",    caption: "Layup in the lab" },
],
details: ["Paragraph one...", "Paragraph two..."],
highlights: ["Bullet one", "Bullet two"],
```

The first image also becomes the card's cover photo. Keep images under ~500 KB each so the site loads fast (export JPGs at ~1600px wide).

Each project has an `id`, so you can link straight to one: `yoursite.com/#glider` opens the glider popup.

To add a link to a project (GitHub repo, report PDF, video):

```js
links: [{ label: "Report", url: "assets/aer520-lab1.pdf" }]
```

## Publish on GitHub Pages

1. Create a repo named `<your-username>.github.io` (so the site lives at that URL), or any name you want.
2. Upload these files to the repo root.
3. Go to **Settings → Pages**, set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Wait a minute, then visit `https://<your-username>.github.io`.

## Preview locally

Just open `index.html` in a browser. Or run `python -m http.server` in this folder and go to `localhost:8000`.
