# Project memory

## Product intent & audience

- "Verified & Reviewed" — editorial blog + business services platform for founder Davida Bostic; legacy features (AI search, directory, public reviews, accounts) removed by design.
- Revenue: editorial blog plus paid coverage — $199 "Get Reviewed" (remote), $499 "Get Verified & Reviewed" (on-site, eligibility confirmed pre-payment).
- Audiences: general readers, business owners buying coverage, authorized admins.
- "Worth the Trip" verdict + six-part weighted assessment replaced ratings; verdicts/assessments are admin-controlled and hidden until all six categories are complete — no fabricated scores.

## Brand personality & voice

- Trustworthy, premium editorial **visual journal**; transparent paid-coverage disclosure; founder-led without being promotional.
- No fake ratings/testimonials; placeholders only when clearly labeled as sample/demo.
- Official light footer logo and "Worth the Trip" stamp not supplied — restrained fallbacks (editorial label, simple text mark) in use; never recreate the official logo.

## Visual design & UX direction

- Vite + React (JSX), Tailwind, Lucide React icons, React Router, Supabase backend.
- Bottle Green, Saffron, Straw, Cream palette; supplied logo assets; photography-led layouts, generous whitespace, minimal navigation, responsive editorial spacing.
- **Hero (approved composition):** `Golden_light_in_a_bottle-green_bistro.png` full-width beneath nav; the photo has a central cream wall designed to host the headline. Headline "Worth the trip?" + "With Davida Bostic" centered horizontally on that wall in Bottle Green type (sufficient contrast); only a minimal "Explore reviews ↓" scroll link to Latest Reviews — no subtitle, marketing copy, badges, or decorative elements. "A Visual Journal by Davida Bostic" removed as redundant. Dark overlay deliberately light to keep the restaurant's natural warmth/colors visible.
- **Hero sizing:** desktop height ~500–570px; nav header ~80–88px tall; layout aims to let the top of Latest Reviews peek into the initial desktop viewport where screen height permits. Mobile hero positioning is tuned independently to preserve restaurant details and keep the headline centered — no stretching or horizontal scroll; eager-loaded.
- Uniform review cards — consistent 4:3 landscape image ratio across homepage "Latest reviews", Reviews archive, and article "More to explore"; even grid/spacing; badge, headline, business name aligned beneath each image.
- Lazy loading for review images; responsive, accessible, paginated feeds.
- Intentional "something good is on the way" empty state.
- Admin dashboard at /admin: sign-in gate, stats, article editor (drafts, scheduling, featured star control, badges, Experience Report, verdict, weighted assessment, SEO), media library, order manager, settings panel (bio, stats, socials, packages, FAQs, categories, attributes).
- Footer Connect section includes a subtle "Admin Login" link (deliberately low-key).

## Decisions, constraints & rationale

- Build, typecheck, and lint clean (one pre-existing non-blocking auth fast-refresh lint warning remains; leave unchanged).
- Public-read policy on the admin-check helper resolved prior "permission denied" errors.
- Admin authorization locked to ksweat48@gmail.com and Davidab30@gmail.com; both tested. Credentials live only in Supabase Auth — never in code, chat, or memory.
- Three labeled sample articles seeded ("Sample:" prefix, first-line disclaimer, stock covers, full Experience Report, spaced dates): Daily Grind Coffeehouse, Maple & Main Kitchen, Luna Beauty Studio. Delete as real reviews arrive; star ratings permanently refused.
- Orders save as "pending payment"; **Stripe deferred** — connect via https://bolt.new/setup/stripe with server-side price validation, webhooks, idempotency; don't block site work on payments.
- SEO: sitemap, robots.txt, canonical/OG tags, structured data, Netlify redirects from legacy URLs.
- First-review flow: Articles → New article → save & publish; homepage featured slot via star control in Articles list.

## Open questions & assumptions

- User hasn't yet confirmed the new centered-on-cream-wall hero composition and lighter overlay on desktop and mobile; verify satisfaction before further hero tweaks.
- FAQ specifics, travel/expense policies, service-area eligibility, turnaround expectations pending admin settings configuration.
- Assumes genuine photography/content supplied by admin for published reviews; stock only in labeled samples.
- Rotation of the previously disclosed admin password (via Supabase Auth) advised but not yet confirmed.
- Stripe keys to be supplied later; test-mode validation required before launch.
- Official light footer logo and Worth the Trip stamp assets awaited; fallbacks in place.
- Awaiting confirmation that the first real review has been drafted/published and samples replaced.