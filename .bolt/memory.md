# Project memory

## Product intent & audience

- "Verified & Reviewed" — editorial blog + business services platform for founder Davida Bostic; legacy features (AI search, directory, public reviews, accounts) removed by design.
- Revenue: editorial blog plus paid coverage — $199 "Get Reviewed" (remote), $499 "Get Verified & Reviewed" (on-site, eligibility confirmed pre-payment).
- Audiences: general readers, business owners buying coverage, authorized admins.
- "Worth the Trip" verdict + six-part weighted assessment replaced ratings; verdicts/assessments are admin-controlled and hidden until all six categories are complete — no fabricated scores.

## Brand personality & voice

- Trustworthy, premium editorial **visual journal**; transparent paid-coverage disclosure; founder-led without being promotional.
- No fake ratings/testimonials; placeholders only when clearly labeled as sample/demo.
- Official brand assets: light footer logo and "Worth the Trip" stamp were not supplied — restrained fallbacks (editorial label, simple text mark) in use until assets are provided. Never recreate the official logo.

## Visual design & UX direction

- Vite + React (JSX), Tailwind, Lucide React icons, React Router, Supabase backend.
- Bottle Green, Saffron, Straw, Cream palette; supplied logo assets; photography-led layouts, generous whitespace, minimal navigation, responsive editorial spacing.
- Homepage: full-width hero image `Golden_light_in_a_bottle-green_bistro.png` beneath the nav (approved plan; not yet implemented) — immersive, clean crop, no stretching, balanced hero height on mobile, no horizontal scroll; hero is eager-loaded. Dynamic featured review remains as editorial content below the hero, not replaced by the hero image.
- Review previews: owner prefers **uniform card shapes** — identical aspect ratio for all review images, even 3-column desktop / 2-column tablet / 1-column mobile grid, equal spacing, no staggered vertical offsets, no mixed portrait/landscape proportions; badge, headline, business name aligned beneath each image. Apply the same treatment on homepage review section, Reviews archive, and related-review sections.
- Keep lazy loading for review images; responsive, accessible, paginated feeds.
- Intentional "something good is on the way" empty state.
- Admin dashboard at /admin: sign-in gate, stats, article editor (drafts, scheduling, featured star control, badges, Experience Report, verdict, weighted assessment, SEO), media library, order manager, settings panel (bio, stats, socials, packages, FAQs, categories, attributes).
- Footer Connect section includes a subtle "Admin Login" link (deliberately low-key).

## Decisions, constraints & rationale

- Build, typecheck, and lint clean (one pre-existing non-blocking auth fast-refresh lint warning remains; leave unchanged).
- Fixed during redesign: footer icon compatibility, missing separator in social-links list, unused icon import in article page.
- Public-read policy on the admin-check helper resolved earlier "permission denied" errors on category lists and Get Featured.
- Admin authorization locked to ksweat48@gmail.com and Davidab30@gmail.com; both accounts created and sign-in tested. Credentials live only in Supabase Auth — never in code, chat, or memory.
- Three clearly-labeled sample articles seeded ("Sample:" prefix, first-line disclaimer, no ratings/badges, stock covers, full Experience Report, spaced dates): Daily Grind Coffeehouse, Maple & Main Kitchen, Luna Beauty Studio. Delete as real reviews arrive; star ratings permanently refused.
- Orders save as "pending payment"; **Stripe deferred** — connect via https://bolt.new/setup/stripe with server-side price validation, webhooks, idempotency; don't block site work on payments.
- SEO: sitemap, robots.txt, canonical/OG tags, structured data, Netlify redirects from legacy URLs.
- First-review flow: Articles → New article → save & publish; homepage featured slot via star control in Articles list.

## Open questions & assumptions

- FAQ specifics, travel/expense policies, service-area eligibility, turnaround expectations pending admin settings configuration.
- Assumes genuine photography/content supplied by admin for published reviews; stock only in labeled samples.
- Rotation of the previously disclosed admin password (via Supabase Auth) advised but not yet confirmed.
- Stripe keys to be supplied later; test-mode validation required before launch.
- Official light footer logo and Worth the Trip stamp assets awaited; fallbacks in place.
- Awaiting confirmation that the first real review has been drafted/published and samples replaced.
- Hero plan approved with stated assumption (hero image + dynamic featured article kept separate); awaiting "Implement this plan" — confirm user doesn't want the bistro image to fully replace the featured-review image.