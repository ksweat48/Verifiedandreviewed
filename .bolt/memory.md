# Project memory

## Product intent & audience

- "Verified & Reviewed" — editorial blog + business services platform for founder Davida Bostic; legacy features (AI search, directory, public reviews, accounts) removed by design.
- Revenue: editorial blog plus paid coverage — $199 "Get Reviewed" (remote), $499 "Get Verified & Reviewed" (on-site, eligibility confirmed pre-payment).
- Audiences: general readers, business owners buying coverage, authorized admins.
- "Worth the Trip" verdict + six-part weighted assessment replaced ratings; verdicts/assessments are admin-controlled and hidden until all six categories are complete — no fabricated scores.

## Brand personality & voice

## Visual design & UX direction

- Vite + React (JSX), Tailwind, Lucide React icons, React Router, Supabase backend.
- Bottle Green, Saffron, Straw, Cream palette; supplied logo assets; photography-led layouts, generous whitespace, minimal navigation, responsive editorial spacing.
- **Hero image (updated):** `Vibrant_Sunlit_Spring_Restaurant.png`, full-width beneath nav; drop-in swap, all other sections preserved; alt text matches scene. Typecheck and production build pass.
- **Nav header:** compact heights — 64px min mobile, 80px min desktop; logo scaled proportionally. Avoid re-expanding without approval.
- **Hero typography (approved):** headline "Worth the trip?" in Montserrat Bold, Bottle Green (#16241E). Desktop 100–110px headline / 16–18px subtitle / 14px buttons; mobile 42–46px / 13–14px / 12–13px. Never clip or horizontal-scroll.
- **Hero composition:** content shifted up ~40–60px on desktop into open wall area; mobile independent; light overlay only — never heavy dark overlay.
- **Hero buttons:** "Explore Reviews" (Bottle Green bg, Cream text, smooth-scroll to Latest Reviews); "Get Featured" (Cream bg, Bottle Green text → featured/business-services page). ~48px tall, square/minimally rounded, subtle hovers, accessible contrast.
- **Latest Reviews spacing:** desktop top gap 56–64px, mobile 40–48px; heading desktop 36–40px, mobile 26–28px; asymmetrical editorial layout, photography-first.
- **Motion (approved):** subtle viewport reveals; restrained hero parallax; gentle depth on photography; smooth page transitions with scroll reset; respect `prefers-reduced-motion`.
- Uniform review cards — 4:3 landscape image ratio across homepage, Reviews archive, and article "More to explore"; badge, headline, business name beneath image.
- Lazy loading for review images; responsive, accessible, paginated feeds; intentional "something good is on the way" empty state.
- Admin dashboard at /admin: sign-in gate, stats, article editor (drafts, scheduling, featured star, badges, Experience Report, verdict, weighted assessment, SEO), media library, order manager, settings panel.
- Footer Connect section includes a subtle "Admin Login" link (deliberately low-key).

## Decisions, constraints & rationale

- **Hosting migrated to Bolt custom-domain service; Netlify fully removed.** Delete Netlify config file, scripts, docs, env vars (site ID, deploy token, function URL), and the exposed Netlify token from the example env file — token should be rotated if ever active. No Netlify package was installed. Site address settings (sitemap, canonicals, OG) must point to Bolt domain `verifiedandreviewed.com`. Legacy redirects (`/blog`, `/post/...`, `/add-business`) preserved pending user confirmation. Bolt route handling must support direct visits to review pages.
- Homepage work is refinement, not redesign — approved direction, sections, photography, and backend preserved; no new dependencies or promotional content.
- Build, typecheck, and lint clean (one pre-existing non-blocking auth fast-refresh lint warning; leave unchanged).
- Public-read policy on the admin-check helper resolved prior "permission denied" errors.
- Admin authorization locked to two approved email addresses; credentials live only in Supabase Auth — never in code, chat, or memory.
- Three labeled sample articles seeded ("Sample:" prefix, first-line disclaimer, stock covers, full Experience Report, spaced dates). Delete as real reviews arrive; star ratings permanently refused.
- Orders save as "pending payment"; **Stripe deferred** — connect via https://bolt.new/setup/stripe with server-side price validation, webhooks, idempotency; don't block site work on payments.
- SEO: sitemap, robots.txt, canonical/OG tags, structured data; legacy redirects now must be handled by Bolt hosting rather than Netlify.
- First-review flow: Articles → New article → save & publish; homepage featured slot via star control in Articles list.

## Open questions & assumptions

- Assumed preserving legacy URL redirects after Netlify removal — awaiting user confirmation.
- Post-migration verification pending: DNS/SSL for `verifiedandreviewed.com` via Bolt, direct route loads (review pages, admin), sitemap behavior.
- Confirm user is happy with hero photo positioning and compacted header heights before further tweaks.
- FAQ specifics, travel/expense policies, service-area eligibility, turnaround expectations pending admin settings configuration.
- Assumes genuine photography/content supplied by admin for published reviews; stock only in labeled samples.
- Stripe keys to be supplied later; test-mode validation required before launch.
- Official light footer logo and Worth the Trip stamp assets awaited; fallbacks in place.
- Awaiting confirmation that the first real review has been published and samples replaced.