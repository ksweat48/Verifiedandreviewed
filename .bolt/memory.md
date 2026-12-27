# Project memory

## Product intent & audience

- "Verified & Reviewed" — a complete rebuild replacing a legacy app (AI/Vibe search, business directory, public reviews, user accounts, credits) with an editorial blog + business services platform for founder Davida Bostic.
- Two revenue engines: editorial blog content (audience/trust) and paid business coverage packages — $199 "Get Reviewed" (remote, with photos/brand materials) and $499 "Get Verified & Reviewed" (on-site visit, service-area eligibility confirmed before payment).
- Audiences: general readers of local business reviews; business owners purchasing coverage; a single authorized admin (Davida).
- No public user accounts; no AI features; no directory/review-submission features — these were explicitly removed by design.
- FAQ answers (turnaround times, eligible locations, expense coverage, badge usage, criticism handling) must be admin-configurable — no invented policies.

## Brand personality & voice

- Trustworthy, authentic, premium editorial magazine feel; honest assessments with transparent paid-coverage disclosure.
- Warm and personal (founder-led credibility) without being promotional; no fake ratings, testimonials, or misleading structured review data.
- Placeholder content allowed only in clearly labeled dev previews, never as published coverage.

## Visual design & UX direction

- Framework: Vite + React (JSX), Tailwind CSS, Lucide React icons; no extra UI libraries/themes unless approved.
- Palette direction: warm whites, charcoal text, coral accents; elegant serif headlines paired with clean sans body.
- Layout: large photography, generous whitespace, magazine-style article layouts with photo galleries, video support, badges, author info, business contact/directions, related articles.
- Homepage sections: Featured Review, Latest Reviews grid, Explore by Category filters, "Get Your Business Verified & Reviewed" promo, Meet Davida (with editable stats), Stay Connected.
- Minimal nav (Home, Reviews, About, Get Featured) + footer with social, contact, privacy, terms.
- Intentional empty state for homepage before real content exists.
- Fully responsive (mobile/tablet/desktop); accessible navigation and controls; lazy-loaded, optimized images; paginated feeds.

## Decisions, constraints & rationale

- Tech: Bolt cloud database (not yet connected at planning time — project starts empty); minimal schema: admin profiles, articles, categories, article media, experience attributes, article-attribute join, service packages, orders, order payments, website settings, optional newsletter subscribers.
- Security: row-level/database access policies plus backend authorization (not just hidden routes); public reads limited to published content and public settings; drafts, orders, payments, customer data private; server-side input validation; sanitized rich text; secure file uploads; spam protection on public forms.
- Payments: Stripe Checkout; server-side price validation; verified webhooks; idempotent processing; never mark paid from client redirect; secret keys server-only; test-mode validation before launch.
- Order statuses: Pending Payment → Payment Received → Awaiting Scheduling → Scheduled → Content in Progress → Ready for Publication → Published → Completed; plus Cancelled, Refunded.
- Checkout collects business details (name, category, contact, email, phone, address/service area, website, socials, description, package, notes); $499 requires eligibility/appointment confirmation pre-payment; post-payment: order record, buyer confirmation, admin notification, next-steps page.
- Admin dashboard: overview stats; article CRUD with drafts, preview, scheduling, featured-article selection, categories, badges, Experience Report attributes, media, disclosures, SEO fields; media library (captions, alt text, cover, galleries); order management with payment refs, scheduling, internal notes; website settings panel — no hardcoded editorial/business content in frontend.
- Content model: two badges (Reviewed; Verified & Reviewed — admin-assigned only), flexible icon-based Experience Report attributes shown only when selected.
- SEO: readable URLs, custom meta, canonicals, Open Graph/social metadata, structured article data (honest), XML sitemap, robots.txt, category archives, related articles, redirects for obsolete URLs; SEO-friendly rendering so search engines can index articles.
- Performance: lightweight, reusable components, efficient queries, minimal third-party dependencies; scale to thousands of articles/orders without rebuild.
- Legacy removal: audit and delete all obsolete routes, services, dependencies, and simulated functionality before completion.

## Open questions & assumptions

- Stripe account availability/setup status — payment build may be sequenced last.
- Admin login email identity not yet provided.
- Newsletter signup: launch-day feature or deferred?
- FAQ specifics, travel/expense policies, service-area eligibility rules, and turnaround expectations are pending administrator configuration.
- Assumes genuine photography/content will be supplied by the admin for published reviews.