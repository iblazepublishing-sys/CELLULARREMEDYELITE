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
  CallFunnelPage.jsx         # the shorter /apply/ VSL + Apply Now page
  data/content.js            # all copy + the ctaLinks config (see below)
  components/                # PricingCard, CaseStudyCard, LabResultCard,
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
   - `whatsapp`: your WhatsApp contact/click-to-chat link
   - `typeform`: the application form linked from the `/apply/` page's
     Apply Now button
2. **Typeform branching**: the budget gate ("do you have $1,000 to
   start?"), the goal/condition question, and all post-submit routing
   (straight to WhatsApp for qualified applicants; to a lower-cost product,
   YouTube, or a book for everyone else) are configured inside Typeform
   itself, not in this codebase.
3. **Lab result images**: `labResults` in `src/data/content.js` points at
   real patient lab photos; confirm you have consent on file before
   publishing.
4. **GA4**: add your GA4 `gtag.js` snippet to `index.html`; the tracking
   calls in `src/lib/analytics.js` are safe no-ops until then.
5. **Footer contact info**: swap the placeholder email in the footer for
   your real support channel.
6. **Case studies**: results shown (Sue Lynn Gross Fisher, Stanley Shepherd,
   Frank Williams) are real testimonials from the kidney-specific version of
   this program; confirm you have consent on file before publishing them on
   a general-ailment site.
