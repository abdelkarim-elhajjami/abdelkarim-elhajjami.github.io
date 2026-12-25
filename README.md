# abdelkarim-elhajjami.github.io

My personal website: a static page in plain HTML, CSS and JavaScript, with no build step.

## Run it locally

```sh
python3 -m http.server
```

Then open <http://localhost:8000>. Opening `index.html` directly is not enough: browsers block the script outside a web server.

## Structure

- `index.html`: the page
- `assets/css/style.css`: the styles
- `assets/js/main.js`: the two Synthline views and the copy button
- `assets/images/`: the portrait, illustrations and icons
