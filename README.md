# Ashutosh Decorations

A React and Vite website for wedding décor enquiries. The site includes mobile navigation, a design gallery, a full-size photo viewer, enquiry drafts and frequently asked questions.

## Run locally

Use Node.js 22.12 or newer with npm. In the folder containing package.json, run the following commands.

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite.

## Build and test

- `npm test` checks the React rendering, section links, photos, phone validation and WhatsApp and email drafts.
- `npm run build` produces the static website in `dist/`. Serve that folder through a web server.
- `npm run preview` starts a local server for the production build.
- `npm run build:portable` creates `portable/Ashutosh-Decorations-React.html`. Open it directly in a browser. It includes React, the styles and the sample images. It uses locally available fonts.

## Editing

- Edit the phone, email, services, events and gallery in `src/content.js`. If you change the contact details, update the fallback links in `index.html` and the expected recipients in the tests.
- Replace the sample photos in `public/assets/` with photos you have permission to use. Update their alternative text in `src/content.js` and `src/Sections.jsx`.
- Edit the page styles in `src/styles.css` and the draft wording in `src/enquiry.js`.

## Enquiries

Visitors can call +91 91400 85637 or prepare a message for WhatsApp or ashutoshdecorations@gmail.com. They review and send it in their own app. The website does not store form submissions or automatically reserve an event date.

## Décor catalogue

The catalogue section links to one 15-page PDF. Vite assembles it from the two binary files in `catalogue/` before serving the site or building `dist/`. No extra setup is needed. The original PDF is only fetched when a visitor opens or downloads it. The standalone HTML export embeds it for offline use.

To replace the catalogue, split the new PDF into two consecutive binary parts, update the expected SHA-256 in `scripts/catalogue.mjs`, and refresh the three preview images in `public/assets/`. Update the page count and file size in `src/Catalogue.jsx`.

