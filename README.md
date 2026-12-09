# leabayles.com

Static HTML rebuild of Lea Bayles' website.

## Layout
- `index.html` is the home page. `home-name-left.html` is an alternate home layout with Lea's name on the left of the photo.
- `partials/header.html` is the shared top menu. Edit it once and every page updates.
- `partials/footer.html` is the shared footer, which works the same way.
- `assets/js/include.js` loads the header and footer into each page and highlights the current page in the menu.
- `assets/images/` holds all the photos.

## Previewing locally
The shared header and footer load over HTTP, so double-clicking a file won't show them.
From this folder, run `python3 -m http.server` and open http://localhost:8000.
On S3 (or any web host) they work as-is.
