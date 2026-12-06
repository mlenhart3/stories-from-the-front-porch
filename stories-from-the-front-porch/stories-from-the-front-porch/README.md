# Stories Shared from the Porch

A memorial website for Clifford "Butch" Tuck Jr., collecting his short stories,
a family bio, and links to his favorite songs.

## What's in this repo

```
index.html              Home page (bio, playlists, story index)
stories/                27 individual story pages
css/style.css           Site styles
js/nav.js               Mobile sidebar menu behavior
```

## Publishing with GitHub Pages

1. Copy all files in this folder into the root of your
   `stories-from-the-front-porch` repo (so `index.html` sits at the repo root,
   not inside a subfolder).
2. Commit and push:
   ```
   git add .
   git commit -m "Add Stories Shared from the Porch site"
   git push
   ```
3. On GitHub: go to the repo's **Settings tab -> Pages**.
4. Under "Build and deployment", set **Source** to "Deploy from a branch",
   pick the **main** branch and the **/ (root)** folder, then **Save**.
5. After a minute or two, the site will be live at:
   `https://mlenhart3.github.io/stories-from-the-front-porch/`

## Making changes later

- To edit a story, open the matching file in `stories/` (named after the
  story title, e.g. `stories/porch-buddies.html`) and edit the text inside
  the `<div class="story-body">` section.
- To edit the home page bio or playlist links, edit `index.html`.
- To change colors or fonts, edit `css/style.css` — the color values are
  defined once at the top of the file under `:root`.
- After any edit, just commit and push again; GitHub Pages redeploys
  automatically.
