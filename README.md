# noomshot

Static marketing site. No build step, no Webflow runtime. Host the repo root on GitHub Pages, Cloudflare Pages, or any other static host.

## Local

```bash
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

## Layout

| Path | Role |
|---|---|
| `index.html` | Page |
| `assets/css/site.css` | Styles (Visuelt + layout) |
| `assets/fonts/` | Visuelt Pro |
| `assets/images/` | Logos, photos, UI sprites |
| `assets/lottie/` | Logo, hero, benefit icons |
| `assets/js/lottie.min.js` | Lottie player |
| `js/site.js` | Nav, Lottie init, entrance |
| `js/ghl-application-form.js` | Application Form → HighLevel |

PT Sans still loads from Google Fonts. Cookie banner still loads Finsweet from jsDelivr.

## Application form → HighLevel

`js/ghl-application-form.js` intercepts `#wf-form-Application-Form` and POSTs flattened JSON to the HighLevel inbound webhook.

| Form field | JSON key |
|---|---|
| Full Name | `fullName` |
| Email | `email` |
| Phone | `phone` |
| Company Website | `website` |
| Revenue (radio value) | `revenue` |
| Budget (radio value) | `budget` |
| Comments | `comments` |

Also sent: `formName`, `pageId`, `elementId`, `domain`, `sourceUrl`, `test`, `dolphin`.

Browser CORS: `application/json` first; on failure, the same JSON body as `text/plain` (`no-cors`).
