# Ananthagirihills Amazing Camping

Premium, mobile-first camping and adventure website built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## 1. Project snapshot

- **Business name:** Ananthagirihills Amazing Camping
- **Location:** Ananthagiri Hills, Vikarabad, Telangana, India
- **Phone / WhatsApp:** +91 6305519393 (`916305519393`)
- **Email:** sunriseananthagiriadventure@gmail.com
- **Google Maps:** https://maps.app.goo.gl/G927UC3h7VuKYeAv8?g_st=iwb
- **Normal Camping:** ₹1,600 per adult / ₹900 per child
- **Lake View Camping:** ₹2,000 per adult / ₹1,200 per child
- **New Year Lakeside Camping 2027:** ₹2,499 per person
- **Primary conversion:** direct WhatsApp enquiries. No backend or customer data storage.
- **Designer credit:** Designed & Developed by [Aravind Laishetti](https://www.linkedin.com/in/aravind-laishetti-32491037a)

## 2. Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Production checks:

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## 3. Deployment (Vercel)

1. Import the project into Vercel.
2. Set the environment variable:
   - `NEXT_PUBLIC_SITE_URL` = `https://www.ananthagirihillsamazingcamping.com`
3. Build command: `npm run build`
4. Output: Next.js default.
5. No other environment variables are required.

> The fallback value in `src/data/business.ts` is `https://www.ananthagirihillsamazingcamping.com`. Set `NEXT_PUBLIC_SITE_URL` explicitly in production if the site is served from a different host so canonical URLs, Open Graph images, sitemap and structured data use the correct domain.

## 4. Where to make common updates

All repeatable business information is centralised in `src/data/`.

| Task | File |
| --- | --- |
| Business name, phone, WhatsApp, email, Maps link, prices, announcement, campaign visibility, social links, designer credit | `src/data/business.ts` |
| Package names, prices, descriptions, inclusions, food text and images | `src/data/packages.ts` |
| Included and paid activities | `src/data/activities.ts` |
| Dinner menu options, breakfast items and meal timings | `src/data/meals.ts` |
| Itinerary timings and disclaimer | `src/data/itinerary.ts` |
| Gallery images, captions and categories | `src/data/gallery.ts` |
| Videos and poster images | `src/data/videos.ts` |
| FAQs | `src/data/faqs.ts` |
| Booking, cancellation, privacy and terms content | `src/data/policies.ts` |
| Safety information | `src/data/safety.ts` |
| Navigation links | `src/data/business.ts` |

### Change a price

Update the relevant `prices` fields (`normalAdult`, `normalChild`, `lakeViewAdult`, `lakeViewChild`, `newYear`, `newYearHills`) in `src/data/business.ts`, the matching `price` / `priceOptions` values in `src/data/packages.ts`, and the price answers in `src/data/faqs.ts`. The campaign price is `campaign.price` in `src/data/business.ts`.

### Show or hide the New Year campaign

Set `campaign.enabled` to `true` or `false` in `src/data/business.ts`. Update `campaign.endsOn` to control when the section automatically disappears after the event. The homepage section and its enquiry form are hidden when the campaign is disabled or expired.

### Change the announcement bar

Edit `announcement.text` or set `announcement.enabled: false` in `src/data/business.ts`.

### Add social media links

`social.instagram`, `social.facebook` and `social.youtube` in `src/data/business.ts` are intentionally `null`. Replace each with the verified profile URL when supplied. The UI hides profiles that are still `null`.

### Replace photos

Optimised WebP copies live in `public/images/`. Replace a file with the same filename to keep all references working. Source photographs were extracted from the client-supplied brochure `Lake view Camping details.pdf`; the original PDF on the Desktop was not modified.

### Add videos

1. Place compressed MP4/WebM files in `public/videos/`.
2. Add poster images in `public/images/posters/`.
3. Add an object to `videoItems` in `src/data/videos.ts`:

```ts
{
  id: "campsite-tour",
  title: "A walk through the campsite",
  description: "Short caption",
  poster: "/images/posters/video-poster-campsite.webp",
  posterAlt: "Campsite video thumbnail",
  posterWidth: 1200,
  posterHeight: 800,
  sources: [{ src: "/videos/campsite-tour.mp4", type: "video/mp4" }],
}
```

Videos play muted when at least 60% visible (only one at a time) and pause when scrolled away; sound and manual play controls are available.

## 5. WhatsApp booking flow

- Reusable utility: `src/lib/whatsapp.ts`
- Base URL: `https://wa.me/916305519393`
- Every package CTA, floating button and form generates an appropriate pre-filled message.
- Form fields: name, package, travel date, guest count and optional message.
- Validation runs before opening WhatsApp. Guest count must be a whole number from 1 to 100.
- The site clearly states that booking is confirmed only after availability and payment confirmation.
- No enquiry data is stored by the website.

## 6. Pages

Home, About, Camping Packages, Activities & Experience (activities, menus and itinerary), Gallery, FAQs, Contact, Privacy Policy, Terms & Conditions, Booking & Cancellation Policy and Safety Information. `/food` and `/experience` redirect permanently to `/activities#food` and `/activities#experience`.

## 7. SEO / AEO / GEO implementation

- Unique titles, descriptions and absolute canonical URLs per page, derived from `business.siteUrl`.
- Open Graph and Twitter metadata with absolute URLs and an existing hero image.
- `sitemap.xml` and `robots.txt` pointing to the production domain, with a stable `<lastmod>` updated only when content changes.
- Semantic landmarks, single H1 per page, descriptive alt text, heading hierarchy and breadcrumbs.
- One `@graph` in the root layout for `Organization`, `WebSite` and `Campground` (Schema.org LocalBusiness subtype), a `WebPage` on each route, a `Service`/`Offer` package list on the homepage, `FAQPage` on `/faq` only and `BreadcrumbList` on subpages. No duplicate or fabricated ratings, reviews, awards, coordinates or street address.
- Direct, factual question-based FAQ answers for search and answer engines.
- Consistent business name, Ananthagiri Hills/Vikarabad location, contact details and package pricing across all pages.
- Next.js Image with AVIF/WebP, responsive sizes, priority only for hero imagery, lazy loading below the fold.
- Fonts are self-hosted through `next/font`, with limited weights.
- `prefers-reduced-motion` is respected.

## 8. Asset provenance

- Photographs used on the site are WebP optimisations of images embedded in the client-supplied brochure PDF.
- No copyrighted Pinterest images were copied or hotlinked. Pinterest was used only as a visual-direction reference.
- No stock photographs are presented as campsite photographs.
- No testimonials, ratings, awards, addresses, availability or social URLs were invented.

## 9. Verification already performed

Executed on the production build:

- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm run build` — passed, 17 static routes generated.
- All 11 public routes returned HTTP 200.
- All internal links checked (15 unique links) returned HTTP 200.
- Sitemap and robots.txt verified.
- Titles, descriptions and canonical URLs verified on every page.
- No horizontal overflow at 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px on the homepage.
- All WhatsApp links use `916305519393`; no other number appears.
- Phone and email links verified.
- Prices, activities, meal timings, menu items and designer credit verified in rendered HTML.
- Booking form validation verified.
- Pre-filled WhatsApp message verified: name, package, date and guest count are encoded correctly.
- Mobile menu and gallery lightbox verified.
- Server-rendered JSON-LD scripts parsed successfully (`Organization`, `WebSite`, `Campground`, `WebPage`, `Service`/`Offer`, `FAQPage`, `BreadcrumbList`) with no duplicate `@id` within any page.
- Canonical, Open Graph and Twitter URLs, sitemap and robots.txt all use `https://www.ananthagirihillsamazingcamping.com`.
- 46 unique rendered image URLs checked across all routes: zero broken images.
- No browser console errors.

## 10. Pending client confirmations

These are intentionally configurable and/or marked as pending rather than invented:

1. Confirm DNS and deployment for `https://www.ananthagirihillsamazingcamping.com` and verify the property in Google Search Console.
2. Verified social media profile URLs.
3. Original campsite videos and approved posters.
4. Check-in and check-out times.
5. Final New Year camping date and current availability.
6. Final dinner menu for each date/package.
7. Current booking and cancellation terms (older terms are marked as draft reference).
8. Current safety rules and any health/alcohol guidance.
9. Approved customer reviews, if the client wants a testimonial section.
10. Whether a precise Google Maps embed URL can replace the current directions link.

No deployment or GitHub push was performed without approval.
