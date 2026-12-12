# Savaas · Leadership journey (ENGRG 3900)

A plain HTML/CSS/JS website. No build step and no tools to install: open `index.html` in a browser to preview it.

## What's where

| File / folder | What it holds |
|---|---|
| `index.html` | **All the words on the page.** Every section is a `<section>`. |
| `css/style.css` | Colors, fonts and layout. Colors live at the top in `:root` (light and dark versions). |
| `js/main.js` | Draws the mountain trail at the top and the row of jump links. |
| `images/` | `beauty.jpg` (the collage under your purpose) and `semester/` (photo wall). |
| `videos/` | Looping clips for the photo wall, each with a `.jpg` still. |

## Editing text

1. Open `index.html` in any text editor (or click the file on GitHub, then the pencil icon).
2. Search for **`To add`**. Every red dashed placeholder box starts with `<b>To add:</b>`.
3. Replace the whole placeholder element with your real text. For example, change

   ```html
   <p class="ph"><b>To add:</b> what you discovered</p>
   ```
   to
   ```html
   <p>I realised I lead best when I slow down and listen first.</p>
   ```
   Removing `class="ph"` removes the dashed box.

## Adding or changing photos

1. Put the image in `images/semester/` (JPG, PNG or WebP; iPhone HEIC photos must be converted first).
2. In `index.html`, find the `<div class="gallery">` section and copy one `<figure>` line:

   ```html
   <figure class="t"><img src="images/semester/my-photo.jpg" alt="What the photo shows" loading="lazy"><figcaption>Caption on the photo</figcaption></figure>
   ```
   `class` sets the tile size: `""` normal, `"w"` wide, `"t"` tall, `"w t"` big.
3. For a video, put the `.mp4` in `videos/` and copy one of the existing `<video>` figures.

Keep files small (under about 1 MB each) so the page loads fast.

## Publishing on GitHub Pages

1. Create a new repository on GitHub (for example `portfolio`).
2. Upload everything in this folder (keep the folder structure) with **Add file → Upload files**, then commit.
3. Go to **Settings → Pages**, set **Source** to *Deploy from a branch*, pick `main` and `/ (root)`, and save.
4. After a minute your site is live at `https://<your-username>.github.io/<repo-name>/`.

Every edit you commit afterwards goes live automatically within a minute or two.

## Adding more portfolio tabs later

The tab bar is in `<header>` at the top of `index.html`. The simplest way to add a tab is to make a new page (for example `projects.html`, copying the `<header>` and the `<link>` to `css/style.css`), then change the matching nav link from `<a class="soon" ...>` to `<a href="projects.html">`.
