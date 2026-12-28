# Verified & Reviewed

Verified & Reviewed is a photography-first editorial journal and business coverage platform built with React, Vite, Tailwind CSS, and Supabase.

## Local development

Install dependencies and start the local app with:

```bash
npm install
npm run dev
```

## Checks and production build

```bash
npm run typecheck
npm run lint
npm run build
```

The production build also refreshes `public/sitemap.xml` with the currently published review pages.

## Hosting

The project is published through Bolt's built-in hosting and custom-domain service. Use Bolt's **Publish** menu to update the live site and **Domains & Hosting** to manage `verifiedandreviewed.com`.

Set `VITE_SITE_URL` to the public domain so canonical links, social metadata, and the sitemap use the correct address.

## Environment

The browser requires these public Supabase settings:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Keep service-role keys and other private credentials outside browser-exposed variables.

## Editorial workflow

Published reviews are managed from the admin area. The public site displays published articles, category pages, article details, media, business coverage packages, and the order flow while keeping administrative tools behind the sign-in gate.
