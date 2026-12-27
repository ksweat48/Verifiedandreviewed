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
- **Nav header (updated):** compact heights per user request — 64px minimum mobile, 80px minimum desktop (previously ~80–90px desktop / ~70–80px mobile); logo scaled proportionally, links vertically centered, logo proportions preserved. User found prior heights too tall — avoid re-expanding without approval.
- **Hero (approved):** `Golden_light_in_a_bottle-green_bistro.png` full-width beneath nav; headline sits on the photo's central cream wall. No subtitle/marketing copy/badges; light overlay only — never a heavy dark overlay or photo replacement.
- **Hero typography (approved):** headline "Worth the trip?" in Montserrat Bold, Bottle Green (#16241E) text. Desktop 100–110px headline / 16–18px subtitle / 14px buttons; mobile 42–46px fluid headline / 13–14px subtitle / 12–13px buttons. Never clip or horizontal-scroll.
- **Hero composition:** content shifted up ~40–60px on desktop into the open cream wall; mobile positioned independently.
- **Hero buttons:** "Explore Reviews" = Bottle Green bg, Cream text, smooth-scrolls to Latest Reviews; "Get Featured" = Cream bg, Bottle Green text, links to featured/business-services page. ~48px tall, square/minimally rounded, subtle hovers, accessible contrast.
- **Latest Reviews spacing:** desktop top gap 56–64px, mobile 40–48px; heading desktop 36–40px, mobile 26–28px; asymmetrical editorial layout, photography-first.
- **Premium motion (approved):** subtle viewport reveals; restrained hero parallax; gentle depth on photography; polished hovers; smooth page transitions with scroll reset; respect `prefers-reduced-motion`.
- Uniform review cards — 4:3 landscape image ratio across homepage, Reviews archive, and article "More to explore"; badge, headline, business name beneath each image.
- Lazy loading for review images; responsive, accessible, paginated feeds.
- Intentional "something good is on the way" empty state.
- Admin dashboard at /admin: sign-in gate, stats, article editor (drafts, scheduling, featured star, badges, Experience Report, verdict, weighted assessment, SEO), media library, order manager, settings panel.
- Footer Connect section includes a subtle "Admin Login" link (deliberately low-key).

## Decisions, constraints & rationale

- Homepage work is refinement, not redesign — approved direction, sections, photography, and backend preserved; no new dependencies or promotional content.
- Build, typecheck, and lint clean (one pre-existing non-blocking auth fast-refresh lint warning remains; leave unchanged).
- Public-read policy on the admin-check helper resolved prior "permission denied" errors.
- Admin authorization locked to two approved email addresses; credentials live only in Supabase Auth — never in code, chat, or memory.
- Three labeled sample articles seeded ("Sample:" prefix, first-line disclaimer, stock covers, full Experience Report, spaced dates). Delete as real reviews arrive; star ratings permanently refused.
- Orders save as "pending payment"; **Stripe deferred** — connect via https://bolt.new/setup/stripe with server-side price validation, webhooks, idempotency; don't block site work on payments.
- SEO: sitemap, robots.txt, canonical/OG tags, structured data, Netlify redirects from legacy URLs.
- First-review flow: Articles → New article → save & publish; homepage featured slot via star control in Articles list.
- "Get Featured" CTA connects hero to the paid-coverage funnel — confirm destination page explains $199/$499 packages adequately.

## Open questions & assumptions

- Verify user satisfaction with the compacted header heights and the implemented hero (fluid mobile headline, upward shift) before further tweaks.
- FAQ specifics, travel/expense policies, service-area eligibility, turnaround expectations pending admin settings configuration.
- Assumes genuine photography/content supplied by admin for published reviews; stock only in labeled samples.
- Stripe keys to be supplied later; test-mode validation required before launch.
- Official light footer logo and Worth the Trip stamp assets awaited; fallbacks in place.
- Awaiting confirmation that the first real review has been published and samples replaced.