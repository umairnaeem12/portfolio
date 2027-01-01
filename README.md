# Umair Naeem, AI engineer

Portfolio site built with React, Vite and Tailwind CSS.

```bash
npm install
npm run dev
```

The contact form uses EmailJS. Add a `.env` file in the project root:

```env
VITE_APP_EMAILJS_SERVICE_ID=
VITE_APP_EMAILJS_TEMPLATE_ID=
VITE_APP_EMAILJS_PUBLIC_KEY=
```

Text, projects and testimonials are in `src/content/site.js`.

`npm run deploy` builds the site and publishes it to the `gh-pages` branch.
