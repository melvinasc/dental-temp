# Sydney Dental Temp — Dental Staffing Agency Website

A static, two-page marketing site for a dental staffing agency, built with plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no backend — deploys straight to GitHub Pages.

## Structure

```
index.html      Homepage — hero, about, why choose us, how it works, Request Staff form
apply.html      Job seeker page — roles, requirements, benefits, Application form
css/style.css   All styling (CSS variables, layout, components, responsive rules)
js/script.js    Mobile nav, scroll fade-ins, form handling, conditional AHPRA field
images/         Placeholder folder for logo, favicon, OG image, etc.
```

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository (e.g. `melvinasc/dentstaff`).
2. In the repo, go to **Settings → Pages**.
3. Under **Source**, select the branch (usually `main`) and root folder `/`.
4. Save — GitHub will publish the site at `https://<username>.github.io/<repo-name>/`.

No build tools, npm install, or local software required — this is a pure static site.

## Connecting the forms (Google Apps Script)

Both forms (`#request-staff-form` in `index.html` and `#application-form` in `apply.html`) currently run entirely client-side with no backend. To make them actually deliver submissions to a Google Sheet:

1. Create a Google Sheet to receive submissions.
2. In the Sheet, go to **Extensions → Apps Script** and write a `doPost(e)` function that appends `e.parameter` values as a new row.
3. Deploy the script as a **Web App** (Execute as: Me, Who has access: Anyone).
4. Copy the deployed Web App URL.
5. Open `js/script.js` and find the commented `GOOGLE_SCRIPT_URL` blocks inside the Request Staff and Application form submit handlers.
6. Paste your URL in, uncomment the `fetch()` block, and remove/replace the local-only `showSuccess()` fallback call if you prefer to wait for the network response before showing success.

Until this step is done, both forms validate and show a success message locally, but do not send data anywhere.

## Customisation notes

- Colours, fonts and spacing are all defined as CSS variables at the top of `css/style.css` (`:root`) — change palette or radius in one place.
- Replace the placeholder gradient hero visuals and `images/` folder contents with real photography/logo assets when available.
- Update `<meta property="og:url">` and `og:image` tags once the site has a real domain.
- Footer email/phone and social links are placeholders — update in both `index.html` and `apply.html`.

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari). Uses `IntersectionObserver` for fade-in animations with a graceful fallback (content shows immediately) if unsupported.
