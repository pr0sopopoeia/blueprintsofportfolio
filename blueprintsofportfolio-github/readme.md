# blueprintsofportrait

A minimal personal tattoo flash page.

## Edit your details
Open `data.js` and update:
- `name`: page title
- `instagram`: Instagram username without `@`
- `email`: contact email
- `slots`: every Sunday until the end date (`YYYY-MM-DD`), all at the given time
- `flash`: design title, image, size note, and sold status

Place flash artwork in the `images` folder and reference its filename in `data.js`.

The loading screen cycles through `images/loading-1.png`, `images/loading-2.png`, and `images/loading-3.png`, fading each one in and out. Replace those files to change the icons.

## Publish with Netlify
1. Open https://app.netlify.com/drop
2. Drag and drop the `site` folder.
3. Use the generated URL to view your page.
