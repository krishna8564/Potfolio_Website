# Personal portfolio

A lightweight, responsive portfolio built with plain HTML, CSS, and JavaScript. No build step or package installation is required.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. For example, with Python installed:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize

- Update the `PROFILE` object and project entries near the top of `app.js`.
- Replace bracketed copy with your own details; all unprovided profile information is intentionally marked as a placeholder.
- Add project `demoUrl` and `repositoryUrl` values to show those links on cards.
- Replace the profile visual in `renderHome()` with your own optimized image when ready.
- The contact form validates entries in the browser, but does not send or store submissions. Connect a form service in `initContactForm()` before using it to receive messages.

The site has separate pages for Home, About, Projects, Skills, Experience, Contact, and 404. Serve it from a static host configured to serve `404.html` for missing routes.