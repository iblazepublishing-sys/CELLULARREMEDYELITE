# Cellular Remedy Elite: Elite Program

A single high-converting landing page for the Elite cellular restoration
program, built with React + Tailwind CSS.

## Stack

- **React 18** + **Vite** (build tooling)
- **Tailwind CSS** for styling
- **lucide-react** for icons

## Structure

```
src/
  CellularRemedyElite.jsx   # the main landing page, assembles all sections
  CallFunnelPage.jsx         # the shorter /apply/ VSL + 3-question quiz page
  data/content.js            # all copy + the ctaLinks/ailmentOptions config (see below)
  components/                # PricingCard, CaseStudyCard, LabResultCard, ApplyQuiz,
                              # FAQItem, VslEmbed, VslChapters,
                              # StickyHeader, Reveal (scroll-in animation wrapper)
  hooks/useReveal.js          # IntersectionObserver hooks (reveal + scroll-depth tracking)
  lib/analytics.js            # GA4 event helpers (safe no-ops if gtag isn't present)
```

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Outputs a static site to `dist/`, deployable to Vercel, Netlify, GitHub Pages,
or any static host.

## Before launch: things to wire up

1. **`ctaLinks` in `src/data/content.js`**: replace the placeholders with
   real URLs:
   - `whatsapp`: your WhatsApp contact/click-to-chat link (no query string —
     `ApplyQuiz` appends its own prefilled message)
   - `youtube`: your channel, shown as a fallback to anyone without $1,000
     who isn't routed to a specific product
2. **`productLinks` in `src/data/content.js`**: replace every
   `YOUR-STORE.com` placeholder with the real product page for Kidney
   Remedy, Iron Power, Mineral General, Chelation, Lymphatic, and Cellular
   Therapy Cleanse.
3. **The apply quiz** (`src/components/ApplyQuiz.jsx`, used on `/apply/`):
   asks which ailment, whether they have at least $1,000 to start, and
   their goal, entirely on-site (no Typeform). Anyone with the budget gets
   a WhatsApp link prefilled with their ailment and goal; everyone else is
   routed to the single product matching their ailment (from
   `ailmentOptions`/`productLinks`), with the YouTube channel offered as a
   fallback.
4. **Lab result images**: `labResults` in `src/data/content.js` points at
   real patient lab photos; confirm you have consent on file before
   publishing.
5. **GA4**: add your GA4 `gtag.js` snippet to `index.html`; the tracking
   calls in `src/lib/analytics.js` are safe no-ops until then.
6. **Footer contact info**: swap the placeholder email in the footer for
   your real support channel.
7. **Case studies**: results shown (Sue Lynn Gross Fisher, Stanley Shepherd,
   Frank Williams) are real testimonials from the kidney-specific version of
   this program; confirm you have consent on file before publishing them on
   a general-ailment site.
