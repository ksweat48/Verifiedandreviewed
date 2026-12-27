# Verified & Reviewed — Website Brand Specifications

Approved brand system: **Bottle & Saffron**
Website: **verifiedandreviewed.com**
Tagline: **All Experiences Verified & Reviewed to Know If It Was Worth the Trip.**

## Color palette

| Name | Role | Hex | RGB | Usage |
| --- | --- | --- | --- | --- |
| Bottle Green | Base | #16241E | 22, 36, 30 | Dark surfaces; text on cream |
| Saffron Orange | Primary | #C45E16 | 196, 94, 22 | Every ampersand; emphasis; rules on light backgrounds |
| Straw Gold | Accent | #D4B56A | 212, 181, 106 | Dark-background rules and labels; stamp "THE" |
| Cream | Neutral | #F2EFE6 | 242, 239, 230 | Light backgrounds; text on bottle green |
| Cedar | Mid | #2C3F36 | 44, 63, 54 | Secondary surfaces and panels; secondary text on cream |

Use only these five colors for the website identity. Subtle hairlines in the supplied graphics are blends of these colors.

## CSS variables

```css
:root {
  --vr-bottle-green: #16241E;
  --vr-saffron: #C45E16;
  --vr-straw-gold: #D4B56A;
  --vr-cream: #F2EFE6;
  --vr-cedar: #2C3F36;

  --vr-background: var(--vr-cream);
  --vr-background-dark: var(--vr-bottle-green);
  --vr-surface-dark: var(--vr-cedar);
  --vr-text: var(--vr-bottle-green);
  --vr-text-on-dark: var(--vr-cream);
  --vr-ampersand: var(--vr-saffron);

  --vr-font-monogram: "Archivo Black", sans-serif;
  --vr-font-body: "Montserrat", sans-serif;
  --vr-font-display: "Bebas Neue", sans-serif;

  --vr-weight-regular: 400;
  --vr-weight-medium: 500;
  --vr-weight-bold: 700;

  --vr-space-1: 8px;
  --vr-space-2: 16px;
  --vr-space-3: 24px;
  --vr-space-4: 32px;
  --vr-space-5: 48px;
  --vr-space-6: 64px;
  --vr-space-7: 96px;
}

body {
  background: var(--vr-background);
  color: var(--vr-text);
  font-family: var(--vr-font-body);
  font-weight: var(--vr-weight-regular);
  line-height: 1.6;
}

.vr-wordmark {
  font-family: var(--vr-font-body);
  font-weight: var(--vr-weight-bold);
}

.vr-amp {
  color: var(--vr-ampersand);
}

.vr-campaign-heading {
  font-family: var(--vr-font-display);
  font-weight: 400;
  text-transform: uppercase;
  line-height: 0.95;
  letter-spacing: 0.01em;
}

.vr-tagline {
  font-family: var(--vr-font-body);
  font-weight: var(--vr-weight-medium);
}
```

## Google Fonts

HTML:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Bebas+Neue&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
```

CSS alternative (place before other rules):

```css
@import url("https://fonts.googleapis.com/css2?family=Archivo+Black&family=Bebas+Neue&family=Montserrat:wght@400;500;600;700&display=swap");
```

- Archivo Black: https://fonts.google.com/specimen/Archivo+Black
- Montserrat: https://fonts.google.com/specimen/Montserrat
- Bebas Neue: https://fonts.google.com/specimen/Bebas+Neue

| Font | Use |
| --- | --- |
| Archivo Black 400 | V&R monogram only; never body copy |
| Montserrat 700 | Wordmark |
| Montserrat 500 | Taglines and captions |
| Montserrat 400 | Body text |
| Montserrat 600 | Existing stamp ring lettering |
| Bebas Neue 400 | Stamp center and campaign headlines |

## Logo usage

- The **V&R monogram** is the primary logo. The **Worth the Trip** stamp is a supporting mark for campaigns and sections, not the primary profile mark.
- Use header-logo-for-dark-bg on Bottle Green or Cedar: Cream letters with a Saffron ampersand.
- Use header-logo-for-light-bg on Cream: Bottle Green letters with a Saffron ampersand.
- Both header logos are also suitable for footers. Prefer SVG on the website; the PNGs are transparent fallbacks. All supplied SVGs use outlined lettering and do not require installed fonts.
- Every ampersand is **Saffron #C45E16**, on both dark and light backgrounds. Do not recolor it in Straw Gold, white, or blue.
- Straw Gold is a dark-background accent. Do not use it for the ampersand or for small text on cream. On light backgrounds, the supporting stamp uses Saffron for its inner ring and "THE", matching the approved brand kit.
- Keep clear space around the monogram equal to at least one quarter of its height on all sides.
- Preserve proportions. Do not stretch, outline, add a glow, or place the mark on a busy photograph without a solid backing shape.
- Do not add a checkmark, a scalloped seal, or platform-verified blue.
- Use Cream text on Bottle Green or Bottle Green text on Cream for body copy. Cream on Bottle Green has 13.99:1 contrast. Saffron is suitable for the ampersand and large display elements, not for small body text.
- Suggested alt text: Verified & Reviewed. If the logo is the only content of a home link, give that link an accessible name.

```html
<a href="/" aria-label="Verified &amp; Reviewed home">
  <img src="/assets/header-logo-for-dark-bg.svg" alt="" width="1673" height="246"
       style="width: auto; height: 56px;">
</a>

<span class="vr-wordmark">Verified <span class="vr-amp">&amp;</span> Reviewed</span>
```

## Website implementation

Copy the icon and social-share files to the website root, or adjust these paths to match their location.

```html
<meta name="theme-color" content="#16241E">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon-180x180.png">

<meta property="og:type" content="website">
<meta property="og:site_name" content="Verified &amp; Reviewed">
<meta property="og:title" content="Verified &amp; Reviewed">
<meta property="og:description" content="All Experiences Verified &amp; Reviewed to Know If It Was Worth the Trip.">
<meta property="og:url" content="https://verifiedandreviewed.com/">
<meta property="og:image" content="https://verifiedandreviewed.com/og-social-share-1200x630.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Verified &amp; Reviewed — All Experiences Verified &amp; Reviewed to Know If It Was Worth the Trip.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://verifiedandreviewed.com/og-social-share-1200x630.png">
```

### Hero overlay area

Both hero banners are 1920 × 800 px. The lower-left area is reserved for a live HTML button:
- Left: 120 px (6.25%)
- Top: 625 px (78.125%)
- Width: 600 px (31.25%)
- Height: 105 px (13.125%)

Display the banners at their original aspect ratio, or use a separate live-text hero on mobile. Avoid aggressive object-fit: cover cropping, which can cut off the embedded text. The 512 × 512 favicon can also serve as a web app icon.

### Weighted Verified Rating

| Category | Weight |
| --- | ---: |
| Cleanliness & Hygiene | 25% |
| Customer Service | 20% |
| Health-Conscious Options | 20% |
| Ambiance & Environment | 15% |
| Bonus Factors | 10% |
| Safety & Accessibility | 10% |
| **Total** | **100%** |

The overall rating scale is 1.00–5.00. The bars in the rating graphic are proportional to the largest category weight (25%).

## File inventory

### 01-Brand-Guide/

| File | Dimensions | Description |
| --- | --- | --- |
| BRAND-SPECS.md | — | Developer brand specifications |
| brand-sheet.png | 2400 × 2242 | Approved one-page brand guide |

### 02-Logos-and-Favicons/

| File | Dimensions | Description |
| --- | --- | --- |
| header-logo-for-dark-bg.png | 1673 × 246 | Transparent header/footer logo for dark backgrounds |
| header-logo-for-dark-bg.svg | 1673 × 246 vector | Transparent header/footer logo for dark backgrounds |
| header-logo-for-light-bg.png | 1673 × 246 | Transparent header/footer logo for light backgrounds |
| header-logo-for-light-bg.svg | 1673 × 246 vector | Transparent header/footer logo for light backgrounds |
| favicon-32x32.png | 32 × 32 | Browser favicon |
| favicon-192x192.png | 192 × 192 | Web app icon |
| apple-touch-icon-180x180.png | 180 × 180 | Apple touch icon |
| favicon-512x512.png | 512 × 512 | Large web app icon |
| favicon.svg | 512 × 512 vector | Scalable browser favicon |
| logos/lockup-bottle-2400x800.png | 2400 × 800 | Original approved logo |
| logos/lockup-cream-2400x800.png | 2400 × 800 | Original approved logo |
| logos/monogram-cream-800.png | 800 × 800 | Original approved logo |
| logos/profile-stamp-800.png | 800 × 800 | Original approved logo |
| logos/stamp-bottle-800.png | 800 × 800 | Original approved logo |
| logos/stamp-cream-800.png | 800 × 800 | Original approved logo |
| svg/lockup-bottle.svg | 2400 × 800 vector | Original approved outlined SVG logo |
| svg/lockup-cream.svg | 2400 × 800 vector | Original approved outlined SVG logo |
| svg/monogram-bottle.svg | 800 × 800 vector | Original approved outlined SVG logo |
| svg/monogram-cream.svg | 800 × 800 vector | Original approved outlined SVG logo |
| svg/stamp-bottle.svg | 800 × 800 vector | Original approved outlined SVG logo |
| svg/stamp-cream.svg | 800 × 800 vector | Original approved outlined SVG logo |
| profile-monogram-800.png | 800 × 800 | Primary profile picture |

### 03-Website-Graphics/

| File | Dimensions | Description |
| --- | --- | --- |
| hero-banner-dark-1920x800.png | 1920 × 800 | Dark website hero with space for a live CTA |
| hero-banner-light-1920x800.png | 1920 × 800 | Light website hero with space for a live CTA |
| og-social-share-1200x630.png | 1200 × 630 | Open Graph link preview |
| business-cta-banner-1600x600.png | 1600 × 600 | Business call-to-action section |
| about-editorial-banner-1600x900.png | 1600 × 900 | About section |
| rating-pillars-1600x900.png | 1600 × 900 | Six weighted rating categories |
| worth-the-trip-badge-transparent-800x800.png | 800 × 800 | Supporting stamp; transparent outside the circular badge |

### 04-Social-and-Templates/

| File | Dimensions | Description |
| --- | --- | --- |
| youtube-banner-2560x1440.png | 2560 × 1440 | YouTube channel banner |
| templates/title-card-1080x1920-template.png | 1080 × 1920 | Existing social template (marked TEMPLATE) |
| templates/youtube-thumbnail-1920x1080-template.png | 1920 × 1080 | Existing social template (marked TEMPLATE) |

A separate website-graphics-preview.png contact sheet is provided for review.
