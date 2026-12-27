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
- **Hero (approved):** `Golden_light_in_a_bottle-green_bistro.png` full-width beneath nav; headline sits on the photo's central cream wall. No subtitle/marketing copy/badges; light overlay only — never a heavy dark overlay or photo replacement.
- **Hero typography (approved refinement):** headline "Worth the trip?" in Montserrat Bold, Bottle Green (#16241E) text (not white). Desktop 100–110px headline / 16–18px subtitle / 14px buttons; mobile 42–46px fluid headline / 13–14px subtitle / 12–13px buttons. Never clip or horizontal-scroll.
- **Hero composition:** content shifted up ~40–60px on desktop into the open cream wall; mobile positioning tuned independently for balance.
- **Hero buttons (updated):** "Explore Reviews" = Bottle Green (#16241E) bg, Cream (#F2EFE6) text, smooth-scrolls to Latest Reviews; "Get Featured" = Cream bg, Bottle Green text, links to featured/business-services page. Both ~48px tall, medium/semibold, square or minimally rounded, subtle hover transitions, accessible contrast/touch targets, balanced gap. Get Featured is no longer Saffron.
- **Nav header:** desktop ~80–90px, mobile ~70–80px, logo/links vertically centered, logo proportions preserved.
- **Latest Reviews spacing:** desktop top gap 56–64px, mobile 40–48px; section heading desktop 36–40px, mobile 26–28px; asymmetrical editorial layout and photography-first presentation preserved.
- **Premium motion (approved direction):** subtle viewport reveal transitions on sections/cards; restrained hero parallax (photo moves slightly slower); gentle depth on selected photography; polished hovers on buttons/cards/nav; smooth app-like page transitions with scroll reset; all respecting `prefers-reduced-motion`.
- Uniform review cards — 4:3 landscape image ratio across homepage "Latest reviews", Reviews archive, and article "More to explore"; badge, headline, business name aligned beneath each image.
- Lazy loading for review images; responsive, accessible, paginated feeds.
- Intentional "something good is on the way" empty state.
- Admin dashboard at /admin: sign-in gate, stats, article editor (drafts, scheduling, featured star control, badges, Experience Report, verdict, weighted assessment, SEO), media library, order manager, settings panel.
- Footer Connect section includes a subtle "Admin Login" link (deliberately low-key).

## Decisions, constraints & rationale

- Homepage work is a refinement, not a redesign — approved visual direction, sections, nav, photography, and backend all preserved; no new dependencies or promotional content.
- Build, typecheck, and lint clean (one pre-existing non-blocking auth fast-refresh lint warning remains; leave unchanged).
- Public-read policy on the admin-check helper resolved prior "permission denied" errors.
- Admin authorization locked to two approved email addresses; credentials live only in Supabase Auth — never in code, chat, or memory.
- Three labeled sample articles seeded ("Sample:" prefix, first-line disclaimer, stock covers, full Experience Report, spaced dates). Delete as real reviews arrive; star ratings permanently refused.
- Orders save as "pending payment"; **Stripe deferred** — connect via https://bolt.new/setup/stripe with server-side price validation, webhooks, idempotency; don't block site work on payments.
- SEO: sitemap, robots.txt, canonical/OG tags, structured data, Netlify redirects from legacy URLs.
- First-review flow: Articles → New article → save & publish; homepage featured slot via star control in Articles list.
- "Get Featured" CTA connects the hero to the paid-coverage services funnel — confirm the destination page adequately explains the $199/$499 packages.

## Open questions & assumptions

- Approved hero typography/positioning/CTA specs came from the user directly; verify satisfaction with the implemented result (especially fluid mobile headline and upward shift) before further hero tweaks.
- FAQ specifics, travel/expense policies, service-area eligibility, turnaround expectations pending admin settings configuration.
- Assumes genuine photography/content supplied by admin for published reviews; stock only in labeled samples.
- Stripe keys to be supplied later; test-mode validation required before launch.
- Official light footer logo and Worth the Trip stamp assets awaited; fallbacks in place.
- Awaiting confirmation that the first real review has been drafted/published and samples replaced.