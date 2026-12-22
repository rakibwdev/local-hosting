# Seller Website Template

A responsive, single-page business website starter built with plain HTML, CSS and JavaScript.

## Files

- `index.html` — page structure and editable content markers.
- `style.css` — layout, colors, typography and responsive styles.
- `script.js` — mobile navigation and a local editing demonstration.

## Run locally

Open `index.html` in your browser, or use VS Code Live Server.

## Try the editing demo

Open the page with `?edit=1`:

```text
http://localhost:5500/index.html?edit=1
```

In edit mode:
- Click text to edit it.
- Click an image to choose a replacement.
- Text and image changes are saved in browser `localStorage`.

## Important production note

This is a frontend prototype, not a production multi-user CMS. The demo saves changes only in the current browser. For your CRM, replace the `localStorage` calls in `script.js` with authenticated Django REST API requests. Upload images to your chosen storage, save their URLs and content by `site_id`, and validate that the logged-in seller owns that site.

The `data-editable` attributes are stable content keys. Keep them unique and use them to map page content to your database.
