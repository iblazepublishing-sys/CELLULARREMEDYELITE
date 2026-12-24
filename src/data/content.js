// All page copy lives here so CellularRemedyElite.jsx stays about layout,
// and copy edits never require touching component logic.

import vslPosterImage from '../assets/vsl-poster.jpg'
import frankLabThumb from '../assets/labs/frank-thumb.jpg'
import frankLabFull from '../assets/labs/frank-full.jpg'
import sueLabThumb from '../assets/labs/sue-thumb.jpg'
import sueLabFull from '../assets/labs/sue-full.jpg'
import stanleyLabThumb from '../assets/labs/stanley-thumb.jpg'
import stanleyLabFull from '../assets/labs/stanley-full.jpg'
import frankStoryPoster from '../assets/videos/frank-story-poster.jpg'
import customerProgressPoster from '../assets/videos/customer-progress-poster.jpg'
import morePatientsPoster from '../assets/videos/more-patients-poster.jpg'
import closerLookPoster from '../assets/videos/closer-look-poster.jpg'
import realResultsPoster from '../assets/videos/real-results-poster.jpg'

// Shared hero copy, used by both the full landing page and the shorter
// call-funnel/VSL page (src/CallFunnelPage.jsx), so the two always match.
export const heroEyebrow = 'Elite Medical-Grade Program'
export const heroHeadlineLine1 = 'You Didn’t Get Here By Accepting Average.'
export const heroHeadlineLine2 = 'Why Accept Below Average Health?'
export const heroSubheadline =
  'Elite medical-grade cellular restoration for serious patients, whatever you’re dealing with. Premium personalization. Measurable results. Guaranteed.'

// The VSL itself, hosted on Shopify's CDN. Used by both the hero VSL slot
// on the main page and the call-funnel page.
export const vslSrc =
  'https://cdn.shopify.com/videos/c/o/v/46fcafe38cfd41d1888772127dab162d.mp4'

// Freeze-frame cover image shown before the video plays/loads.
export const vslPoster = vslPosterImage

// Supporting proof videos shown in the carousel further down the page,
// for people who want more detail before deciding. `posterUrl` is left
// undefined until a freeze frame from each video is supplied —
// VideoCarousel/VslEmbed render a generic placeholder until then rather
// than a broken image.
export const moreProofVideos = [
  {
    title: 'Watch Frank’s Story',
    src: 'https://cdn.shopify.com/videos/c/o/v/a0e825800fe54f7ab75c5ae9f47d045e.mp4',
    posterUrl: closerLookPoster,
  },
  {
    title: 'Customer Reported Progress',
    src: 'https://cdn.shopify.com/videos/c/o/v/67b302f9e89443f9b56b973fd24e8e5b.mov',
    posterUrl: morePatientsPoster,
  },
  {
    title: 'More From Our Patients',
    src: 'https://cdn.shopify.com/videos/c/o/v/64aee025bc3e4ff7954fe1155b019b04.mp4',
    posterUrl: realResultsPoster,
  },
  {
    title: 'A Closer Look',
    src: 'https://cdn.shopify.com/videos/c/o/v/d66a35a345cb454fa68523d62cae1a50.mp4',
    posterUrl: customerProgressPoster,
  },
  {
    title: 'Real Results, Real Talk',
    src: 'https://cdn.shopify.com/videos/c/o/v/1c7737b515e644f9b2945917f9c14614.mov',
    posterUrl: frankStoryPoster,
  },
]

// VSL chapter markers, shown as a clickable table of contents under the
// video. `seconds` is used to actually seek the <video> when clicked.
// These describe the existing video's actual content at each timestamp —
// if the video's own narration still references kidney/dialysis by voice,
// that requires a new recording, not a copy change here.
export const vslChapters = [
  { time: '0:00', seconds: 0, title: 'Intro' },
  { time: '0:30', seconds: 30, title: 'Why the standard options feel limiting' },
  { time: '1:40', seconds: 100, title: 'How the program works' },
  { time: '3:30', seconds: 210, title: 'Why this approach is different' },
  { time: '4:55', seconds: 295, title: 'Pricing and payment options' },
  { time: '6:44', seconds: 404, title: 'Not sure yet? Start here' },
  { time: '7:14', seconds: 434, title: 'Next steps: message us on WhatsApp' },
  { time: '8:22', seconds: 502, title: 'Apply now' },
]

export const pillars = [
  {
    icon: 'Salad',
    title: 'Personalized Metabolic Nutrition',
    points: [
      'Algorithm-designed protocol based on your labs, your body, and your specific condition',
      'Macro optimization: carbs, protein, and fat calculated to exact specifications',
      'Weekly personalized meal plans, recipes, and restaurant guidance handled for you',
      'Micronutrient management adjusted for your specific condition and stage',
      'Concierge-level nutrition support',
    ],
  },
  {
    icon: 'Dumbbell',
    title: 'Advanced Body Composition Optimization',
    points: [
      '3x/week elite strength protocol with personalized progression, never a template',
      'Real-time energy modulation: intensity adjusted to your biomarkers',
      'Progressive overload system to get stronger, lose fat, and gain health simultaneously',
      'Performance metrics tracking so you know exactly what’s changing',
    ],
  },
  {
    icon: 'Droplet',
    title: 'Medical-Grade Monitoring',
    points: [
      'Comprehensive blood work tracking the key biomarkers for your specific condition',
      'Monthly lab interpretation calls so you understand exactly what your numbers mean',
      'Protocol adjustments based on your data, not guesswork, not textbooks',
      'Specialist partnership for medical coordination, not conflict',
      'Real-time monitoring that catches trends before they become problems',
    ],
  },
  {
    icon: 'UserRound',
    title: 'Personal Premium Coaching',
    points: [
      'Monthly 1-on-1 calls, not group, not app, not automated: real human accountability',
      'Direct WhatsApp access with fast response times',
      'Weekly check-ins from someone actually tracking your progress',
      'Real-time protocol adjustments based on your results and your feedback',
      'Personalized motivation designed around your goals and values',
    ],
  },
]

export const coreInclusions = [
  'Cellular Remedy Elite Therapy: matched to your specific condition',
  'Personalized nutrition protocol, algorithm-designed for your condition',
  'Macro optimization with customized carb, protein, and fat calculations',
  'Weekly personalized meal plans plus a restaurant ordering guide',
  'Monthly 1-on-1 coaching calls (not group)',
  'Blood work tracking every 60 days',
  'Lab interpretation with real-time protocol adjustments',
  'Elite strength training protocol, condition-safe and progressive',
  'Detailed macro tracking sheets, never generic',
  'Private WhatsApp support with direct access',
  'Progress reports with transparent metrics',
  'Guarantee: 50% refund if no measurable lab improvement by month 3',
]

// This page is the full-info page people land on after they've already
// started an application, so full pricing transparency is the right call.
// The pre-call VSL funnel page intentionally doesn't show these numbers.
export const pricingTiers = [
  {
    tier: 'Pay In Full',
    name: 'Pay In Full',
    price: '$2,000',
    term: '3-Month Program',
    positioning: 'Best Value',
    featured: true,
    features: [
      'Full personalized protocol for your specific condition',
      'Monthly 1-on-1 accountability calls',
      'Blood work tracking every 60 days',
      'Direct WhatsApp support',
      'The complete 3-month program, paid once',
    ],
    whoChooses: 'Anyone ready to commit to the full program today, for less overall.',
  },
  {
    tier: 'Payment Plan',
    name: 'Payment Plan',
    price: '$3,000',
    term: '3-Month Program',
    monthlyNote: '$1,000 to start, then $1,000/month for 2 months',
    positioning: 'Flexible Start',
    features: [
      'Full personalized protocol for your specific condition',
      'Monthly 1-on-1 accountability calls',
      'Blood work tracking every 60 days',
      'Direct WhatsApp support',
      'The complete 3-month program, spread across 3 payments',
    ],
    whoChooses: 'Anyone who wants to start now and spread the investment out.',
  },
]

// Where the site's CTAs actually send someone. Replace every placeholder
// below with your real links before launch, nothing here is wired to a
// real destination yet.
//   - whatsapp: your WhatsApp contact/click-to-chat link (no https://wa.me/
//     query string needed, the apply quiz appends its own prefilled message)
//   - youtube: fallback content for anyone without $1,000 to start who isn't
//     routed to a specific product
export const ctaLinks = {
  whatsapp: 'https://wa.me/13233165771',
  youtube: 'https://www.youtube.com/@cosmiccellfoods',
}

// The apply page's 3-question quiz: which ailment, whether they have at
// least $1,000 to start, and their goal. Anyone with the budget goes to
// WhatsApp; everyone else is routed to the single product that matches
// their ailment instead of the full program. Replace every `YOUR-STORE.com`
// placeholder below with the real product page before launch.
export const ailmentOptions = [
  { id: 'kidney', label: 'Kidney Health', product: 'Kidney Remedy' },
  { id: 'neurological', label: 'Neurological', product: 'Iron Power' },
  { id: 'blood', label: 'Blood Disorder', product: 'Iron Power' },
  { id: 'bones', label: 'Bones / Minerals', product: 'Mineral General' },
  { id: 'gut', label: 'Gut Health', product: 'Chelation' },
  { id: 'lymphatic', label: 'Lymphatic', product: 'Lymphatic' },
  { id: 'cancer', label: 'Cancer / Organ Failure', product: null },
]

export const productLinks = {
  'Kidney Remedy': 'https://cwbotanicshealth.org/products/kidney-remedy-herbal-therapy-kidney-cleanse-best-for-dialysis',
  'Iron Power': 'https://cwbotanicshealth.org/products/iron-power-herbal-tablets-one-of-the-body-most-important-minerals-seamoss-sarsaparilla-burdock-nettle-dandelion',
  'Mineral General': 'https://cwbotanicshealth.org/products/mineral-general-herbal-tablets-104-minerals-of-the-body-seamoss-bladderwrack-burdock-dandelion-damiana',
  Chelation: 'https://cwbotanicshealth.org/products/dr-sebi-chelation-1-cellular-detox-repair-mucus-heavy-metal-removal',
  Lymphatic: 'https://cwbotanicshealth.org/products/lymphatic-herbal-tablets-one-of-the-bodys-most-important-systems',
}

export const caseStudies = [
  {
    name: 'Sue Lynn Gross Fisher',
    role: 'RN · Advanced-Stage Condition → Improving',
    timeline: '4 months',
    result: 'Key lab markers improved measurably, decline trajectory reversed',
    quote:
      'As a nurse, I know what standard care looks like. This reversed my decline. I’m not on the same decline track anymore. I have my life back.',
  },
  {
    name: 'Stanley Shepherd',
    role: 'Entrepreneur · Advanced-Stage Condition, Diabetic',
    timeline: '5 months',
    result: 'Key Biomarker 19% → 29% (↑10), Secondary Marker 3.8 → 2.6, worst-case outcome avoided',
    quote:
      'I was terrified I’d end up unable to work and lose my business. My labs prove something is actually working. For the first time in years, I have hope. I got my productivity back.',
  },
  {
    name: 'Frank Williams',
    role: 'Executive · Advanced-Stage Condition',
    timeline: '9 months',
    result: 'Key Biomarker 11% → 46% (↑35), SYMPTOM-FREE, back running his company',
    quote:
      'I didn’t have time for guessing. I needed certainty and premium results. This program delivered. Fully recovered, back to running my company full-time. Energy I hadn’t felt in 5 years.',
  },
]

// Verified lab result images. `image` is the cropped thumbnail (the
// biomarker table, the dramatic part); `fullImage` is the complete report
// for the "View Full Report" link.
export const labResults = [
  {
    name: 'Frank Williams',
    metric: 'Key Biomarker',
    change: '11% → 46%',
    note: 'Severe symptoms to symptom-free, 9 months',
    image: frankLabThumb,
    fullImage: frankLabFull,
  },
  {
    name: 'Sue Lynn Gross Fisher',
    metric: 'Key Biomarker',
    change: '8.8% → 6.2%',
    note: 'Measurable improvement within 3 weeks',
    image: sueLabThumb,
    fullImage: sueLabFull,
  },
  {
    name: 'Stanley Shepherd',
    metric: 'Key Biomarkers',
    change: '19%→29% · 3.8→2.6',
    note: 'Worst-case outcome avoided, 5 months',
    image: stanleyLabThumb,
    fullImage: stanleyLabFull,
  },
]

export const fitYes = [
  'Ready to invest in your health as seriously as you invest in everything else',
  'Early-stage through advanced-stage conditions: timeline varies, but results apply across every stage',
  'Ready to commit 100% to the protocol, no half-measures',
  'Want measurable lab improvement backed by data, not hope',
  'Willing to invest in personalized nutrition, training, and accountability',
  'Believe your body can improve: you refuse to accept "manage and decline"',
  'Demand premium medical partnership, not a fight with your doctor',
  'Results-driven: you want metrics, not platitudes',
]

export const fitNo = [
  'Price-shopping for the "cheapest" option out there',
  'Want a generic, template-based program (we specialize in bespoke)',
  'Not ready for a lifestyle commitment: diet, exercise, tracking, accountability',
  'Looking for a quick fix: this is real, consistent work, even over a focused 3-month program',
  'Believe supplements alone are enough: they aren’t, the system is',
  'Prefer minimal accountability, but we require it',
]

export const timeline = [
  {
    range: 'Month 1',
    title: 'Assessment, Protocol Design & Foundation',
    points: [
      'Week 1: Premium consultation and biometric assessment for your specific condition',
      'Week 2: Personalized protocol design, never a template',
      'Week 3: Blood work baseline ordered',
      'Week 4: Energy begins returning as the protocol is fine-tuned',
    ],
  },
  {
    range: 'Month 2',
    title: 'Acceleration & Proof',
    points: [
      'Monthly coaching call refines the protocol based on your feedback',
      'Blood work tracked at the midpoint, watching the trend, not one number',
      'Strength and energy noticeably improving',
      'Early lab movement becomes visible for most',
    ],
  },
  {
    range: 'Month 3',
    title: 'Results & Decision Point',
    points: [
      'Final comprehensive labs confirm the trend is real, not a fluke',
      'Cumulative improvements become undeniable for most patients',
      'The lifestyle is now just how you live',
      'Decision point: continue to full therapy, or transition to the maintenance product for your condition',
    ],
  },
]

export const faqs = [
  {
    question: 'Which payment option should I choose?',
    answer:
      'Pay in full for $2,000 if you can, it’s the better value. If you need to spread it out, the payment plan is $3,000 total: $1,000 to start, then $1,000/month for 2 months. Either way, you get the full 3-month program.',
  },
  {
    question: 'Will this actually work for my specific condition?',
    answer:
      'Yes. We’ve optimized this for a wide range of conditions, from early-stage prevention to advanced cases. Frank went from an 11% to a 46% key biomarker in 9 months. Your protocol is 100% customized to your condition and stage, and the guarantee backs it either way.',
  },
  {
    question: 'Can I finance this?',
    answer:
      'Yes. Pay $2,000 in full, or spread it out: $1,000 to start, then $1,000/month for 2 months, for $3,000 total. Message us on WhatsApp if you want to walk through the numbers together before you decide.',
  },
  {
    question: 'What if my condition is already advanced? Will this actually work?',
    answer:
      'Yes. Whatever you’re dealing with and however advanced it is, your protocol is tailored to where you’re starting from. Frank went from an 11% to 46% key biomarker in 9 months from an advanced starting point. Measurable improvement is guaranteed, or you get 50% refunded.',
  },
  {
    question: 'How much time per week does this actually require?',
    answer:
      'Nutrition: about 30 minutes for meal planning and shopping. Training: 90 minutes across three 30-minute sessions. Tracking: 10 minutes a day. Calls: one hour a month. Total: roughly 3 hours a week, far less than most people spend dealing with an unmanaged health complication.',
  },
  {
    question: 'Does this conflict with my current medications?',
    answer:
      'No. Our medical partner reviews everything and there are no conflicts with your current medications. We coordinate with your doctor or specialist. We’re not fighting your doctor, we’re enhancing their care. This is a partnership model.',
  },
  {
    question: 'How do I know the results are real?',
    answer:
      'Blood work every 60 days that you can show your own doctor. Lab data doesn’t lie, and we publish real, verified lab results from our own patients. Our 50% money-back guarantee by month 3 is us putting our money behind measurable results.',
  },
  {
    question: 'Is this just premium supplements?',
    answer:
      'No. Supplements are roughly 10% of the system. The rest is personalized nutrition (70%), training (15%), medical monitoring (20%), and accountability coaching (25%). It’s the system that works, not the supplement alone. Most people try the supplement without the system and quit.',
  },
  {
    question: 'What happens after my 3 months are up?',
    answer:
      'You keep the habits, the knowledge, and the results. Most patients continue because the results are real and the lifestyle is sustainable. We offer month-to-month continuation at a lower cost for maintenance once the real transformation work is done.',
  },
  {
    question: 'How is this different from hiring a trainer and nutritionist?',
    answer:
      'Most trainers and nutritionists don’t understand chronic conditions at all. We integrate condition-specific nutrition, metabolic optimization, medical monitoring, protocol adjustments based on your labs, and accountability purpose-built for cellular restoration, which is why it works where generic fitness doesn’t.',
  },
  {
    question: 'What if I can’t do the full program right now?',
    answer:
      'No problem. Start with the single product built for your specific issue instead, and step up to the full program whenever you’re ready. Message us on WhatsApp and tell us what you’re dealing with, and we’ll point you to the right one.',
  },
  {
    question: 'I already applied. Do I need to do anything else?',
    answer:
      'Not necessarily. If you’re a good fit, message us on WhatsApp and we’ll get you started right away, whichever payment option you choose. We review every application personally, so if we reach out first, it’s to make sure the program actually fits what you’re dealing with.',
  },
]
