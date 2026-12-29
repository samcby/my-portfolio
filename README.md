# Sam Chen's Portfolio

Personal portfolio for Sam Chen, an IC design and computer architecture
engineer pursuing an M.S. in Electrical and Computer Engineering at UCLA.

Live site: [samchen.vercel.app](https://samchen.vercel.app/)

## Highlights

- Responsive portfolio pages for projects, experience, education, hobbies, and contact
- Searchable and filterable project collection
- Accessible light and dark themes
- On-demand interactive 3D model
- Server-side contact endpoint using Formspree
- SEO metadata, sitemap, and robots configuration

## Technology

- Next.js App Router
- React
- Tailwind CSS
- Framer Motion
- React Three Fiber
- Formspree

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Contact Form

The contact route uses the portfolio's public [Formspree](https://formspree.io/)
form ID by default. The notification recipient is managed in Formspree, not
in Vercel. Direct email links use `CONTACT_EMAIL` in `src/data/contact.js`.

For a fork or different inbox, create your own form, verify its target email
and set `FORMSPREE_FORM_ID` in `.env.local` and Vercel before submitting.
Use only the ID after `https://formspree.io/f/` from the Integration tab.
Restart the local server or redeploy after changing it.

The server validates and rate-limits submissions before forwarding the four
contact fields. No mail API key is needed. Formspree accepting a submission
does not guarantee inbox delivery. Direct email remains available as a fallback.

## Quality Checks

```bash
npm run lint
npm run build
```

## Deployment

The production site is deployed through Vercel from the `main` branch.
