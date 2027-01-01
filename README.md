# Umair Naeem, AI engineer

Portfolio site built with React, Vite and Tailwind CSS.

```bash
npm install
npm run dev
```

The contact form posts to the Cloudflare Worker in `worker/`, which sends the message with Resend:

```bash
npx wrangler@4 login
npm run worker:deploy
npx wrangler@4 secret put RESEND_API_KEY -c worker/wrangler.jsonc
```

Addresses and allowed sites are in `worker/wrangler.jsonc`.

Text, projects and testimonials are in `src/content/site.js`.

`npm run deploy` builds the site and publishes it to the `gh-pages` branch.
