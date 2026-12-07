# Vaapi Comfort Inn: frontend audit and redesign notes (December 2026)

## 1. Project structure
Not a Next.js project. Plain HTML, CSS and JavaScript in `public/`, served by Express (`api/index.js`) on Vercel.
The database code in `backend/` is not imported by `api/index.js`.
The folder layout is described in `README.md`; every moved file is listed in `docs/file-moves.csv`.

## 2. Pages
- `/` (`index.html`): hero and booking bar, the house, rooms, amenities, gallery, enquiry, location
- `/rooms.html`: three rooms, rates, filter (`?type=Deluxe|Premium|Family`)

## 3. Components
Header and mobile menu, booking bar, room spreads, amenity index, gallery and lightbox, enquiry form,
footer, WhatsApp button (desktop), Call / WhatsApp / Book bar (mobile), toast.

## 4. Design system
Fonts: Playfair Display and Inter (unchanged). Breakpoints: 1100, 900, 560px.
Motion: GSAP and ScrollTrigger from cdnjs; off for reduced-motion users; the page works without them.

## 5. Colour reference (unchanged palette)
| Token | Hex | Use |
|---|---|---|
| gold | `#c9a96e` | primary accent, buttons |
| gold-light | `#e8c98a` | hover, accent text on dark |
| gold-dark | `#a07840` | large accent text on ivory |
| ink | `#0d0d1a` | background, text on ivory |
| ink-2 | `#161628` | raised dark surface |
| line | `#2a2a45` | borders |
| ivory | `#f0ece4` | text on dark; now also light section background |
| stone | `#a09880` | secondary text on dark |
| slate | `#5a5672` | secondary text on ivory |

## 6. Functionality preserved
- Enquiry: `POST /api/inquiry` with the same fields
- `/?room=...#contact` preselects the room
- Phone, email, WhatsApp, social and map links; Vercel Analytics

## 7. Images
Existing property photographs only. Captions were corrected to match what each photo shows.
Photos were assigned to room types by visual match.

## 8. Issues found
Fixed:
- Unverified counters, placeholder reviews, fixed Instagram like counts and a 5-star rating in search data
- Dead links (Twitter, four policy pages)
- "Complimentary breakfast" contradicted the with-breakfast rates
- Canonical, Open Graph, sitemap and robots pointed to `vaapi-comfort-in.vercel.app`
- Default check-in date used UTC; check-out could equal check-in

Open (server side, outside this frontend-only scope):
- `/api/inquiry` reports success when sending throws, so an enquiry can be lost without anyone knowing
- A Web3Forms access key is written into `api/index.js` as a fallback
- `/api/rooms` returns sample rooms with stock photos (no page uses it)

## 9. Files
Changed: `public/index.html`, `public/rooms.html`, `public/js/main.js`, `public/sitemap.xml`, `public/robots.txt`
Added: `public/css/site.css`
No longer loaded: the old `style.css`, Font Awesome, flatpickr (native date inputs instead)
Originals: `archive/original-project/`

## To confirm with the hotel
1. Deluxe Room: the old text mentioned a private balcony and wood interiors. Removed, because the photos show neither.
2. "Most Popular" and "Luxury" room labels were removed.
3. Two different reception desks appear in the photos (marble and dark wood). Which is current?
4. Family rate is described as "double sharing" for a four-bedded room.
5. Conference capacity (80), "360-degree" rooftop view, and lake/mountain views were carried over unverified
   ("360-degree" was dropped from the wording).
6. Policy pages (privacy, terms, cancellation, refund) need real text before linking.
