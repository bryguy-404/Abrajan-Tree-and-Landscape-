# Abrajan Website

An Astro homepage for **Abrajan Tree & Complete Landscaping Service**, inspired by the Gardenx reference supplied by Bryan. Built for client design review, with static Cloudflare Pages hosting and a private Cloudflare Worker for Google reviews and the future Resend contact endpoint.

**Indexing (December 10, 2026):** search indexing is on. At Bryan's request the sitewide `noindex, nofollow` was removed from both layouts and `public/robots.txt` now allows crawling, with the site live on abrajantreeandcompletelandscape.com. Older notes below that mention noindex describe the earlier review stage. `@astrojs/sitemap` generates `/sitemap-index.xml`.

## Our Work page — November 15, 2026

Bryan requested a dedicated media-led gallery using the supplied client photos and videos, preserving the approved design. Bryan approved committing and pushing `/our-work/` to `main` for Cloudflare Pages deployment on November 15. The page uses the existing pine, cream, lime, and Manrope palette/type, with a large featured film, a masonry photo gallery, and a dark section of short workday films. No new generated imagery, invented job locations, outcomes, or before/after claims were added.

- **Photos:** seven archived client photographs plus three genuine landscape/lawn photographs from the original client website. The Desktop `Abrajam-Assets` directory is no longer at its earlier path; the selected originals in `src/assets/client-photos/` are intact. All ten open full-size, with previous/next controls, arrow-key navigation, and filters for Tree Work, Landscape & Lawn, and Our People.
- **Videos:** the approved 24-second hero edit is reused as the featured film. Four more supplied clips are optimized to roughly 0.84–4.02 MB each. Portrait clips remain upright and play uncropped in the viewer. All website edits are silent, visibly described as such; original recordings are unchanged. Encoding/source details are in `src/assets/work-posters/sources.json`.
- **Loading and interaction:** responsive WebP thumbnails/posters, lazy loading below the fold, no video source assigned until a visitor opens a film, native playback controls, and source cleanup on close. The shared dialog supports Escape, close button, focus return, and backdrop dismissal. Direct file links remain available without JavaScript; filters stay hidden without enhancement. New below-fold headings/film composition use a 700ms, 28px upward fade (16px on phones), disabled for reduced motion and revealed on keyboard focus.
- **Navigation:** desktop/mobile header and footer Our Work links now open the dedicated page. The homepage photo section and Tree Services page also link to it. The existing homepage gallery and before/after illustrations remain unchanged.
- **Stage:** approved for the existing Pages deployment; no domain, backend, form, or review integration changes. Inherits `noindex, nofollow`; final copy and physical-device checks remain for launch. Scope follows the ADA design standard v1.1 and affected responsive/media/accessibility portions of the launch checklist, preserving Bryan’s approved design and direct review workflow.

Our Work verification: Astro check passes across 52 files with no diagnostics; the production build generates 17 pages. Built HTML checks confirm resolved local links/media, one H1, noindex, no initial video source, and Our Work links on all 15 pages using the shared navigation (the two policy pages retain their separate layout). In-app-browser checks cover 1440px, 768px, 390px, and 320px with no horizontal overflow; all four filter counts; image enlargement and filtered arrow navigation; all five decoded videos with correct portrait orientation; Escape/close, focus return, and video-source cleanup; and the mobile menu link. Mobile scroll reveals were observed moving from opacity 0 / 16px down to opacity 1 / no transform. No-JavaScript fallback links and reduced-motion CSS/guards were inspected in source/build output; physical-device, actual OS preference, and forced network-failure tests were not performed. Preview evidence lives in ignored `output/our-work/`.

## Hero video update — November 15, 2026

Bryan supplied 15 clips in `Abrajam-Videos` for a hero-quality review. The landscape clip `20241116_123955.MP4` was selected for its clear close view of a large tree section being handled by the crew and its relatively steady opening. It is 1280×720 source footage, suitable for this background preview but softer than the client still photos; the approved still image remains as a fallback. Bryan subsequently requested video playback on phones and tablets too. Vertical clips and the three 320×180 exports were not stretched into the wide hero. Other videos remain for a later gallery/video discussion.

- Web asset: `public/videos/tree-work-loop.mp4`, 24 seconds, 1280×720, H.264/yuv420p at 24fps, 7,732,827 bytes (7.37 MiB), fast-start MP4. Audio and source metadata were removed. Source files were not modified or uploaded elsewhere.
- Edit: take source seconds 0.25–25.25, join the final and initial one-second portions with a crossfade, and place that transition after the middle portion to soften the repeating cut. Bryan asked to extend the original 8.25-second preview because it repeated too quickly; the longer cut shows nearly the entire action. No reversed action, generated frames, upscaling, or stabilization was applied.
- Encoding: FFmpeg `fps=24`, `libx264`, `preset=slow`, `crf=24`, `maxrate=2500k`, `bufsize=5000k`, `-an -map_metadata -1 -movflags +faststart`.
- `HeroVideo.astro` layers the video over the existing photo on desktop, tablet, and phone viewports. The photo loads first; video is deferred until page load and a visible hero. Reduced-motion preferences, supported data-saving settings, video load/autoplay failures, and JavaScript-free browsing retain the photo. There is no audio track, and the element is also muted. At Bryan’s explicit request, the hero automatically loops without native or custom playback controls. Offscreen/background playback pauses automatically and resumes on return.
- Status: Bryan approved the 24-second loop without controls on November 15, then explicitly requested mobile playback and authorized committing and pushing that update to `main` for the existing Cloudflare Pages deployment.

Verification: Astro check (49 files, no diagnostics) and the 16-page production build pass. Built-in-browser review confirmed the extended desktop autoplay, framing/readability, silent playback, and absence of native/custom controls. The mobile update verified silent, control-free 24-second playback at 390px and 768px with no horizontal overflow in the built-in browser. Physical iOS/Android testing remains unperformed; browser autoplay restrictions still fall back to the photo. The original preview verified automatic offscreen pause; temporary production-HTML fixtures verified simulated reduced-motion changes, data-saving preferences, and missing-video fallback. These are browser simulations, not physical-device/OS-setting tests. Clip metadata confirms a 24-second video stream and no audio. Review contact sheets, inventory, temporary fixtures, and screenshots are in ignored `output/video-review/`. No backend or review API changes were made.

## Client photography update — November 15, 2026

Six of the 15 client-supplied still images in Bryan’s `Abrajam-Assets` folder now appear across the site. A seventh selected image, the two-person company-shirt portrait, is retained for possible later use; Bryan asked to restore the original full-team photo on About. Original copies and the source-filename manifest are in `src/assets/client-photos/`; `src/data/client-photos.ts` creates responsive WebP derivatives through Astro. Originals are unchanged, and generated derivatives omit EXIF metadata. No videos were processed.

- **Homepage:** real log-handling equipment replaces the generated garden hero; a tree climber appears in the service feature; two crew members introduce the business. The Our Work section now leads with three genuine photographs of bucket work, loaded logs, and people at a job, with an accessible enlarged-photo viewer.
- **About:** the original full-team photograph, restored at Bryan’s request, and the new bucket-work photograph.
- **Tree Services:** a close banner crop of the bucket operator. **Tree Removal:** a separate truck-and-logs photograph. **Tree Trimming:** the supplied climber photograph.
- Existing client landscaping photographs remain. The remaining generated stump, land-clearing, winter, and before/after illustrations retain their disclosures. This batch does not contain verified before/after pairs; the comparisons remain separate from the genuine gallery and do not represent completed Abrajan projects.
- Gallery images are lazy-loaded; hero images use matching responsive preloads. The photo viewer supports keyboard activation, Escape, close-button/backdrop dismissal, focus return, and a direct-image fallback without JavaScript. Phone layouts stack the photographs.

This is a local design-review update; publishing requires Bryan’s approval. Retain the approved design, Granger focus, removed contact phone numbers, preview-only form, private review integration, and noindex settings. Videos, final copy, and launch requirements remain for later work.

Verification and image-placement notes below are scoped to this update, using the ADA AI Design and Build Standard v1.1 (October 2026) content/asset rules and the image, accessibility, and responsive portions of the ADA Web Launch Checklist (reviewed October 19, 2026). Prefer the Codex built-in browser for website preview checks. This is not a whole-site launch audit.

Photo-update checks: `npm run check` passes across 48 files with no diagnostics; `npm run build` produces all 16 pages. The built-in browser checked the five affected pages at 1440px and 390px, with 768px/320px overflow and hero-load checks. The gallery was visually reviewed on desktop, tablet, and phone. All three enlarged photographs load; keyboard activation, Escape, close button, backdrop dismissal, body-scroll restoration, and focus return were verified. Existing comparison keyboard controls still reach their endpoints. Built output contains 26 responsive client-photo WebP variants with no EXIF/XMP/IPTC metadata; image paths and matching hero preloads were checked. Desktop/phone screenshots are in the ignored `output/client-photos-*` files. Physical-device checks and final client photo/alt-text approval remain for launch; no backend, review API, form delivery, or deployment changes were made.

## Service pages and location

- `/services/tree-services/` covers removal, emergency/storm work, trimming, and stump grinding.
- `/services/tree-removal/` focuses on removal situations, planning, scope, stump grinding, and common questions.
- The shared header has a Services dropdown and a matching mobile accordion. Other property services still link to the homepage section while their individual pages are developed.
- `src/data/business.ts` contains `primaryLocation` (currently Granger, Indiana), service navigation, and the separately maintained confirmed coverage list. Changing the primary city/state updates the homepage, service-page titles, metadata, local calls to action, and navigation location text. Verify coverage if choosing a city outside the existing area.
- Copy is a working draft based on the client's existing website and supplied feedback. The original two tree service pages have distinct layouts and imagery: a light canopy-led overview and a full-width removal worksite hero, with a separate removal timeline and stump section. Three AI-generated concepts are visibly identified as illustrations; originals live in `src/assets/service-concepts/` and exact built-in image-generation prompts in `source-assets/generated/service-image-prompts.json`. Astro builds responsive WebP versions. Replace these illustrations with approved client photography when available. Our Work now has a dedicated photo/video page; the original homepage preview remains linked to it.
- Service-specific estimate links preselect the matching Contact page form option. Preview requests remain disabled, and every new page retains `noindex, nofollow` until launch is approved.

## About, Reviews, and Contact

- `/about/` introduces the existing Abrajan crew, the client-confirmed history since 2000, and their approach to tree and property care. It uses existing client photography.
- `/reviews/` reuses the private Google integration, displaying the same selected five-star written reviews in a responsive grid with author attribution, dates, individual source links, and the separate overall rating/count. The complete review history remains linked on Google; no reviews are invented or stored.
- `/contact/` provides the estimate form, confirmed service-area information, and emergency-service context without adding a business phone number. `EstimateForm.astro` and `estimate-form.ts` are shared with the homepage. URL service preselection and preview-mode refusal to send are preserved; Resend still needs configuration before submissions can be enabled.
- Desktop, mobile, and footer navigation link to the new pages. The desktop Services dropdown opens for a fine hover pointer and allows a 350ms exit delay, with overlapping trigger/panel boundaries. Click, keyboard, Escape, and mobile tap controls remain available.
- Secondary-page styling lives in `src/styles/interior.css`. Their copy and photography can be refined independently of the homepage and service pages.

## Run locally

Requires Node.js 22.22 or later. `.node-version` pins 22.22.2 for Cloudflare's build environment; its default 22.16 cannot build this Astro version.

```sh
npm install
npm run dev
```

Use the Local URL printed by Astro; its current daemon selects an available port. The initial preview was served at `http://127.0.0.1:4328`.

```sh
npm run check
npm test
npm run build
npm run preview
```

The website is generated into `dist/`. Fonts and images are served locally. No React runtime or external font requests are needed. Format edits with `npx prettier --write src workers tests`.

## What's included

- Responsive homepage, supplied logo, full-width hero, real team photo, services, seasonal care, interactive before-and-after comparisons, process, FAQs, and estimate form.
- Mobile navigation with Escape and outside-click dismissal.
- Service links preselect the matching estimate option.
- Accessible before-and-after sliders with service tabs, mouse/touch dragging, keyboard controls, and native FAQ disclosures.
- Reduced-motion support, descriptive image text, keyboard focus styles, and form validation.
- Preview mode clearly explains that form entries are not sent or saved.

## Cloudflare hosting

The root `wrangler.jsonc` configures the existing **abrajan-tree-and-landscape** Pages project, with build command `npm run build`, output directory `dist`, and production branch `main`. Astro produces static HTML. `functions/api/[[path]].js` forwards API requests through the private `SITE_API` service binding to **abrajan-site-api**.

`wrangler.api.jsonc` configures that private API Worker, including its Google request rate-limit binding. It has no public workers.dev or preview URL. Pages does not support the same native rate-limit binding, so the API remains in a Worker rather than dropping the protection during migration. Both resources must be in the same Cloudflare account. Deploy the API service before the first Pages deployment:

```sh
npm run deploy:api
npx wrangler secret put GOOGLE_PLACES_API_KEY -c wrangler.api.jsonc
```

The verified public Place ID is configured in `wrangler.api.jsonc`. Keep the actual Google key in Cloudflare secrets. Use the authorized Cloudflare account/profile; do not rely on a global CLI login from another agency. Subsequent API code changes require `npm run deploy:api`; the Pages Git integration deploys frontend changes from `main` automatically.

```sh
npm run preview:cloudflare
```

For an explicitly authorized manual Pages deployment:

```sh
npm run deploy
```

`npm run preview:cloudflare` runs Pages and the private API together locally. The original all-in-one Workers deployment remains available through `wrangler.workers.jsonc` and `npm run deploy:workers`. Do not deploy that alternate target when updating the Pages project.

## Connect Resend when ready

Keep `PUBLIC_CONTACT_FORM_ENABLED=false` during design review. The server endpoint also refuses delivery without all three required bindings.

Configure secrets through Cloudflare's encrypted secret settings or these interactive commands (never place the key in source or a `PUBLIC_` variable):

```sh
npx wrangler secret put RESEND_API_KEY -c wrangler.api.jsonc
npx wrangler secret put CONTACT_FROM_EMAIL -c wrangler.api.jsonc
npx wrangler secret put CONTACT_TO_EMAIL -c wrangler.api.jsonc
```

`CONTACT_FROM_EMAIL` must use a sender/domain verified with Resend. `CONTACT_TO_EMAIL` is the client's chosen recipient. The visitor's email is used only for Reply-To; the recipient is never taken from the form. Messages are sent as plain text.

Then set `PUBLIC_CONTACT_FORM_ENABLED=true` in the build environment, rebuild, and verify a real delivery with authorization. `npm run dev` previews the static page and does not run the Worker; use `npm run preview:cloudflare` for the API. Before enabling public submissions, configure Cloudflare rate limiting or Turnstile for spam protection; the initial handler already checks method, origin, content type, input lengths, allowed services, and a honeypot.

## Content and asset sources

- Visual direction: [Gardenx template preview](https://preview.themeforest.net/item/gardenx-gardening-landscaping-html-template/full_screen_preview/62494630). The implementation is original Astro/CSS; no template source or licensed template assets were copied.
- Services and business claims: [client homepage](https://abrajantreeandcompletelandscape.com/) and [About Us](https://abrajantreeandcompletelandscape.com/about-us/).
- Phone numbers, free estimates, and licensed/insured wording: supplied client logo and current website.
- Service area: Michiana, as stated in the client's About Us copy. No unverified hours, founding year, ratings, certifications, or testimonials were added.
- Logo: user-supplied original preserved at `public/images/abrajan-original-logo.png`; the optimized complete image is `public/images/abrajan-logo.webp`. The header uses a CSS window to show its branding portion without repeating the phone-number block.
- Team: `https://abrajantreeandcompletelandscape.com/wp-content/uploads/2024/05/Diego-Crew_2024-LR.jpg` → `public/images/abrajan-crew.webp`.
- Tree work: `https://abrajantreeandcompletelandscape.com/wp-content/uploads/2023/05/AbrajanLandscape-TreeWork02.png` → `public/images/tree-care.webp`.
- Landscaping: `AbrajanLandscape-05b.jpg`, `AbrajanLandscape-04.jpg`, `AbrajanLandscape-03.jpg`, and `AbrajanLandscape-01.jpg` in the same `/wp-content/uploads/2023/05/` directory → garden-beds, lawn-care, property-care, and yard-work WebP assets.
- Original downloaded photos are retained in `source-assets/`. Optimization only resizes and compresses; the photos' contents were not altered.
- The decorative leaf favicon is a simple original UI asset, not a replacement company logo.

## Archived generated hero

`public/images/hero-landscape.webp` and `source-assets/hero-generated.png` preserve the earlier generated concept. It is no longer used by the homepage; the supplied tree-work photograph replaced it on November 15, 2026.

The exact generation prompt is saved in `source-assets/hero-prompt.txt`.

## Before the approved site launches

- Review the newly supplied photography and confirm the selected placements; add approved videos and genuine before/after pairs when available.
- Confirm both phone numbers, business name, recipient email, and desired service coverage with the client.
- Connect Resend and verify delivery.
- Remove the `noindex, nofollow` meta tag from `src/pages/index.astro` and replace the review-only `Disallow: /` in `public/robots.txt` when this becomes the approved public website.
- Add the remaining pages and any approved privacy information as the scope expands.

## Verification

Astro check, production build, and nine email-handler tests pass. Tests mock Resend and do not send messages. The Worker passes a Wrangler deployment dry run. Browser review covers desktop, phone, and tablet layouts, navigation, service preselection, form preview feedback, FAQ disclosures, and the original photo viewer. The new comparison feature has separate browser verification below. Email delivery remains unconfigured; these checks do not send real messages.

Technical references: [Astro + Cloudflare](https://docs.astro.build/en/guides/deploy/cloudflare/), [Cloudflare asset routing](https://developers.cloudflare.com/workers/static-assets/routing/worker-script/), [Resend send-email API](https://resend.com/docs/api-reference/emails/send-email).

## Interactive before-and-after comparisons

The “Good work. Right in your backyard.” section presents three full-width, side-by-side comparison cards for tree care, lawn care, and landscaping, following the user's supplied layout reference. Each card has overlaid category/title text, Before/After labels, its own drag handle, an expand button, and a dark instruction strip. Cards stack vertically on screens up to 800px so slider gestures do not compete with horizontal scrolling. The existing green/lime branding is retained.

Each pair uses the same generated property and camera angle; the before state was made by editing its matching after image. These are visibly labeled AI-generated examples, not claims about actual Abrajan jobs. The client’s genuine photographs now appear first in the Our Work section, separately from these examples.

- Gallery component: `src/components/BeforeAfterGallery.astro` (service data, card layout, expanded dialogs, and JavaScript controller).
- Shared comparison component: `src/components/ComparisonStage.astro` (responsive images, clipping, labels, native range input, and handle).
- Web assets: `public/images/comparisons/{tree,lawn,landscape}-{before,after}.webp`, with matching `-768.webp` responsive versions. Images load lazily.
- Original generated images and exact built-in ImageGen prompts: `source-assets/comparisons/` and `source-assets/comparisons/prompts.json`.
- Interaction: drag anywhere across each photo or use the focused slider's arrow/Home/End keys. Sliders work independently and keep their positions when expanded. Native modal dialogs contain keyboard focus, close with Escape or the close button, and return focus to the opener. Clicking the backdrop also closes the viewer. Each expanded view's estimate link closes the dialog and selects the matching service in the existing form.
- Image display uses clipping rather than changing image width, keeping matched photo geometry consistent while dragging. No external slider dependency or framework runtime.

Replace both files for a service with real, aligned before/after photos when supplied, then update that entry's image descriptions and the disclosure text. Keep original project photos separate from generated examples. To change crops, adjust the shared component's responsive aspect ratios and photo object positioning consistently for both images.

Comparison verification: Astro check and production build pass. Browser review confirmed three visible desktop cards, independent dragging, full before/after endpoints with Home/End, synchronized expanded slider values, image loading, Escape dismissal and focus return, and estimate service preselection. Phone cards stack without horizontal overflow, and the expanded slider works at phone width. No backend or Resend behavior was changed.

## Decorative section artwork

`src/components/SectionContours.astro` adds original SVG contour lines to the seasonal and process sections. Pale green lines frame the dark seasonal panel; sage lines and a soft edge tint frame the cream process panel. Artwork sits behind the content, fades toward the center, and is reduced on smaller screens. It is decorative (`aria-hidden`), ignores pointer input, and uses no downloaded images, JavaScript, or animation. Opacity and placement are controlled in the component's scoped CSS.

## Navigation and local trust details

- The hero header stays transparent at the top and becomes a compact fixed header after scrolling. Desktop links and the mobile drawer highlight the current section. Anchor offsets account for the compact header.
- `src/components/MobileNavigation.astro` supplies a floating, rounded mobile drawer with a blurred backdrop, subtle contour artwork, large numbered links, contact details, and a full-width estimate button. The header uses a compact Menu pill with an animated two-line icon. Opening links appear in a short stagger; closing fades the panel out, with reduced-motion preferences respected. The native dialog preserves keyboard focus wrapping, Escape/backdrop dismissal, scroll locking, focus return, and automatic dismissal when resizing to desktop. Navigation links move focus to their target sections. Verified at 320px, 390px, tablet, and desktop widths; shorter screens scroll within the drawer without horizontal overflow.
- The mobile Call now / Free estimate bar appears after the hero, hides when the contact section enters view, and stays hidden behind open dialogs. It accounts for phone safe areas and keyboard scroll padding.
- `src/scripts/navigation.ts` handles scrolling and navigation state with a single scheduled animation frame per update. No framework or navigation dependency was added.
- `src/components/CustomerReviews.astro` presents live five-star written review cards when the Google connection is configured. The overall rating and count remain separately labeled; the review cards are a selected subset, not the complete review history.
- Verified Google Place ID: `ChIJtdYJBB8V5gwR7LrA79dhelc`. Public profile link: https://www.google.com/maps/search/?api=1&query=Abrajan%20Tree%20%26%20Complete%20Landscape%20Service&query_place_id=ChIJtdYJBB8V5gwR7LrA79dhelc
- Places API (New) is enabled for the separate `abrajan-website-reviews` project in bryandevelops.com. Google automatically linked it to Bryan Develops Billing, which also contains Flores. The private key is restricted to Places API (New) and saved only in ignored `.dev.vars` with owner-only permissions. Google GetPlaceRequest quotas are temporarily capped at 20 per day and 10 per minute for preview use.
- `src/components/ServiceArea.astro` uses the primary location and the separately confirmed Michiana service-area list from `src/data/business.ts`. Granger is the current primary focus; South Bend, Mishawaka, Elkhart, Osceola, and Notre Dame remain included. The regional graphic is original illustrative SVG, labeled as such, without a street address or exact coverage boundary.

Navigation verification: browser checks passed for transparent/compact header states, current-section highlighting, anchors clearing the header, drawer focus wrapping and Escape/backdrop closing, focus return, drawer close on desktop resize, 320px and 390px phone widths, tablet/desktop layout, and the mobile action bar appearing after the hero and hiding at contact. No horizontal overflow in tested widths. Astro check and production build pass. The real Google review connection is verified in the local preview; the profile link remains available if Google is unavailable or its request quota is reached.


## Google review connection

`workers/google-reviews.js` uses Places API (New) for the fixed configured Place ID, requesting only reviews, provider attribution, overall rating, and total rating count. It retains original text, filters written five-star reviews, and sorts newest first within Google's at-most-five relevance-selected reviews. Fewer than five cards may appear. No review content is cached or stored. The key stays in the Worker runtime.

The browser lazily requests `/api/google-reviews` once per page visit as the section approaches view. Cards include author attribution, dates, direct Google Maps links, an expand control for long reviews, and horizontal scrolling with accessible previous/next buttons. Google's official unmodified attribution logo is served from `public/images/google-maps-attribution.svg`. Its source is the [official attribution asset bundle](https://developers.google.com/static/maps/documentation/images/Google_Maps_Attribution_Assets.zip). Terms and privacy pages describe the reviews feature and current contact-form preview behavior; review these with the client before launch.

Local credentials are already configured in ignored `.dev.vars`. On another machine, copy `.dev.vars.example` to `.dev.vars`, add the private key and verified Place ID securely, and run `npm run dev:api` alongside `npm run dev`. Restart the Worker after adding or changing local credentials. The Astro development proxy forwards only the review route to the local Worker at port 8787. `npm run preview:cloudflare` builds and checks the complete Pages/service-binding setup. Never put the key in a `PUBLIC_` variable. The live key belongs to the **abrajan-site-api** Worker, not the Pages build environment.

The Worker requires its rate-limit binding and fails closed without it. The binding allows approximately 10 requests per minute **per Cloudflare location**, not globally. It is an abuse control, not a spending cap. Confirm the namespace ID is unique in the chosen Cloudflare account before launch. Google currently enforces 20 GetPlaceRequest calls per day and 10 per minute for this preview project; this is a daily limit, not a monthly budget or a promise that all usage is free. Choose an ongoing usage allowance before publishing. Free usage is shared across projects under the same billing account; budget alerts alone are not spending caps.

Verification on October 21, 2026: Astro check and build pass; 19 handler tests pass (9 email tests, 8 review tests, and 2 Pages/service routing tests). Tests cover filtering/order, original text, unsafe links, provider attribution, missing configuration, fixed upstream, timeout/redirect options, rate limiting, empty data, errors, and Worker routing. Three successful real Google test requests verified five eligible five-star written reviews and an overall 4.6 rating from 22 reviews. Desktop and 390px phone browser checks confirmed avatars, author/source links, chronological ordering, horizontal controls, long-review expansion, and no page overflow. The live Worker test also caught and fixed an unsupported redirect mode: Workers uses `manual`, and the handler rejects redirect responses without following them. Synthetic fixtures remain excluded from the production build. The Pages setup also passed a local end-to-end check through its private service binding, returning the homepage and all five eligible reviews. No real email was sent.


## Granger focus and expanded services — October 22, 2026

Granger is the primary marketing location; URLs remain city-independent so another confirmed location can be selected centrally later. No Granger office or address is claimed. Broader Michiana coverage stays visible.

The client's job experience supports this focus. [Census QuickFacts for Granger](https://www.census.gov/quickfacts/grangercdpindiana) reports a 2020–2024 median household income of $123,318, owner occupancy of 95.3%, and median owner-occupied home value of $331,100. [South Bend](https://www.census.gov/quickfacts/southbendcityindiana) reports $55,786, 60.2%, and $140,400 for the same measures. These are indicators of homeowner purchasing capacity, not proof of job margins, service demand, or guaranteed search rankings. Granger is also a smaller market (10,560 households versus 41,282). Track qualified leads, booked work, and profitability by city after launch. [Google explains](https://support.google.com/business/answer/7091?hl=en) that relevance, distance, and popularity influence local rankings; site wording does not relocate the business.

Eight additional static routes are generated by `src/pages/services/[service].astro` from `src/data/service-pages.ts`:

- `/services/tree-trimming/`
- `/services/stump-grinding/`
- `/services/emergency-tree-service/`
- `/services/landscaping/`
- `/services/lawn-care/`
- `/services/land-clearing/`
- `/services/cleanups/`
- `/services/snow-ice-management/`

Each has service-specific draft copy, metadata, FAQs, related-service links, and a preselected estimate CTA. The shared layout has distinct service treatments rather than identical photo replacements: a climbing portrait, circular stump study, typographic emergency hero, garden split, centered lawn layout, woodland clearing scene, reversed cleanup layout with spring/fall panels, and a cool winter treatment. `src/styles/service-detail.css` controls these layouts. New generated clearing and winter illustrations are visibly disclosed; originals are in `src/assets/service-concepts/`, and the exact built-in ImageGen prompts are saved in `source-assets/generated/property-service-prompts.json`. Astro generates responsive WebP versions. Existing client gallery images are reused for landscaping, lawn care, cleanups, and trimming; confirm final project details when the client provides new media.

Desktop Services navigation groups Tree Care and Landscape & Property in a single two-column dropdown. Mobile keeps the same groups inside its existing accordion. The original hover delay, click/keyboard behavior, and drawer focus handling remain. Homepage service links and the tree-services overview connect to the dedicated routes.

The emergency page provides information, not online dispatch; no arrival-time promises or replacement phone number were invented. Its safety resource links to [Indiana DHS](https://www.in.gov/dhs/get-prepared/emergencies/power-outages/). Forms remain in preview mode, and all pages remain noindex until launch approval. No API contract, credential, or backend deployment changes are required for these pages.

Verification for this update: Astro check reports zero errors, warnings, or hints; the production build generates 16 pages with 11 optimized image variants; all 20 existing handler tests pass. An HTML audit checked 777 internal links and anchors, unique page titles, one H1 per page, image assets/alt text, noindex directives, and allowed estimate selections with no issues. Browser checks covered all eight new service pages at 1440px and 390px, narrow 320px overflow and estimate preselection for all eight, a 768px tablet layout, and the expanded menu at the 1101px desktop breakpoint. Mobile navigation, native FAQ keyboard/exclusive opening, and desktop Escape/focus return work. No live review requests or email delivery were needed for these service-page checks. Preview screenshots are in ignored `output/`.

## DNS audit — November 23, 2026

Bryan prioritized comparing the imported Cloudflare DNS with the existing Bluehost records before changing nameservers. The domain transfer to GoDaddy is complete; no nameservers or website targets were changed in this audit. The project is not registered in the shared ADA library (`ada-context resolve --folder` returned no match).

Direct queries to `ns1.bluehost.com` and Cloudflare's assigned `felicity.ns.cloudflare.com` found matching names, types, and values for all 25 imported application records (excluding delegation NS and TTL differences): 9 A, 4 CNAME, 1 MX, 5 SRV, and 6 TXT records. This includes the complete default DKIM key, SPF, mail target, and calendar/contact service records. No DMARC record or parent DS record was found in the earlier public checks. This is not proof that uncommon names or custom DKIM selectors do not exist; the old provider has not supplied a complete zone export. Raw public-query results and comparison are in ignored `output/launch/`.

Cloudflare changes completed and verified in its dashboard: `mail` and `autoconfig` changed from Proxied to DNS only, keeping their original `50.116.65.218` address. Other proxy settings were not changed. Before activation, review remaining legacy service proxy settings; before changing the apex to Pages, preserve `webmail`, `cpanel`, and `ftp`, which currently alias the apex. The apex still targets Bluehost, so changing nameservers alone will not launch the new Pages website. Cloudflare zone remains pending. Assigned nameservers are `felicity.ns.cloudflare.com` and `sierra.ns.cloudflare.com`. Email mailbox availability and delivery have not been tested.

Bryan authorized `bryan@bryandevelops.com` as the temporary contact-form recipient, pending confirmation with the owner. This is recorded only: Resend configuration and form activation remain unfinished. A crawled copy of the old `/contact-us/` page confirms a form but exposes no recipient address.

### Domain connection preparation — November 23, 2026

Completed DNS preservation: `autodiscover`, `cpcalendars`, `cpcontacts`, `webdisk`, and `whm` are now DNS only at their original Bluehost address. `webmail`, `cpanel`, and `ftp` are DNS-only CNAMEs to `mail.abrajantreeandcompletelandscape.com`, keeping their original server independent of the website target. MX, SPF, full DKIM, and all SRV/calendar TXT records remain unchanged. Direct authoritative queries verified that only the intended five original records changed their values: apex, www, and those three legacy aliases.

Both apex and www were attached to Pages project `abrajan-tree-and-landscape` through the official Cloudflare API, using the existing refreshed `abrajan` Wrangler profile. Both Cloudflare DNS CNAME targets are `abrajan-tree-and-landscape.pages.dev` (proxied). The dashboard's apex wizard required an active zone, but the documented API accepted pending associations. Domain verification and HTTPS remain pending the nameserver switch. Pages homepage was verified in the browser, including title, hero, loaded images, and video source. No form, indexing, or website code changes were made.

Bryan subsequently explicitly authorized changing nameservers in the open GoDaddy account after verification. The change to `felicity.ns.cloudflare.com` and `sierra.ns.cloudflare.com` is saved in GoDaddy and independently confirmed at the `.com` registry. Google DNS has picked up the new delegation; some resolvers still cache Bluehost. Post-switch queries confirm the original MX and mail IP, and webmail resolves through mail to the original Bluehost IP. Cloudflare zone activation and Pages domain/HTTPS validation are still pending as of this checkpoint; validation retries were requested. No claim of successful mailbox delivery or globally live HTTPS is made. GoDaddy confirmation screenshot is in `output/launch/godaddy-cloudflare-nameservers.jpg`.


## Contact form activation — November 23, 2026

Bryan authorized live Resend setup and DNS changes for form delivery to `miguelabrajan94@gmail.com`, superseding the temporary Bryan recipient. Preserve the approved page design and existing mailbox DNS. Configure a dedicated `forms.abrajantreeandcompletelandscape.com` sending domain, private Worker secrets, and a contact rate-limit binding before enabling the shared homepage/Contact form. Delivery, public success/error states, and provider delivery status must be verified before claiming completion. Shared ADA resolution still has no registered project, so this existing repository remains the continuation record.

Resend domain `forms.abrajantreeandcompletelandscape.com` verified on November 23. Added its DKIM TXT plus DNS-only `send.forms` / `rsend.forms` CNAMEs exactly as supplied by Resend Forge; existing mail DNS was retained. Bryan approved creation of a domain-restricted sending key, private Cloudflare storage, and labeled test delivery to Miguel. Worker secrets now contain the key, `Abrajan Website <estimates@forms.abrajantreeandcompletelandscape.com>` sender, and Miguel recipient. Temporary plaintext transfer file was deleted after upload. The production form-enable flag is defined in `wrangler.jsonc` under `env.production.vars`; default/preview builds remain disabled. The first deployment overwrote the dashboard-only flag, so the repository configuration is now the source of truth. The corrected production deployment succeeded and both public forms were verified enabled.

The contact handler retains validation and honeypot checks and adds a fail-closed native rate limit of 3 valid requests per client IP per 60 seconds per Cloudflare location (`CONTACT_LIMITER`, namespace `202611231701`). This is abuse mitigation, not a global spending cap. Redirects to the email provider are refused. Privacy/terms and no-script text now describe the live form. Astro check passed with no diagnostics, the enabled production build passed, and all 22 handler/routing tests passed. Backend version `5378fca0-744c-45d8-b03d-c228996170a4` is deployed. Pages deployment `1f2a051c-75f6-4b5c-9dc2-2cd043bdf039` from commit `f13e428` succeeded.


Live verification completed November 23, 2026: the desktop Contact form and homepage form at 390px both submitted successfully, reset their inputs, and displayed the success message. Empty required fields were blocked by native validation; the mobile page had no horizontal overflow. Resend reports both labeled setup tests **delivered** to `miguelabrajan94@gmail.com`: Contact `01a20a81-9e0f-775b-984b-025ede375eb3`, homepage `01a20a82-527e-793f-9c48-3f5f92a2f1f2`. The Contact email detail confirms the verified sender and visitor email as Reply-to. Provider delivery confirms recipient-server acceptance, not inbox placement or human reading. Screenshots are in ignored `output/launch/contact-form-success.jpg`, `mobile-form-success.jpg`, and `resend-delivered.jpg`. Live invalid JSON/input, disallowed origin, and honeypot checks returned expected 400/403/200 responses without sending mail. Secret values are absent from tracked source and frontend assets. Existing mailbox service remains outside this form-delivery verification.

## Homepage YouTube feature — November 23, 2026

Current request: add the client-supplied video `https://www.youtube.com/watch?v=hBSjE6t1Ch0` to the approved homepage, preserving the existing hero loop. YouTube shows the title “Abrajan Tree & Complete Landscaping | Serving Michiana Since 2000” and duration 2:20. The feature sits between About and property care, with the video's actual thumbnail (downloaded from `https://i.ytimg.com/vi/hBSjE6t1Ch0/maxresdefault.jpg`) optimized locally by Astro. A native dialog loads the privacy-enhanced YouTube iframe only on click, removes it on close to stop playback, and restores focus. A normal YouTube link remains without enhancement, and a direct watch link remains in the dialog. No player/API script or YouTube thumbnail request is made on initial page load. Privacy text describes the optional embed. ADA design standard v1.1 and relevant UX/performance/privacy items of the October 19 launch checklist apply to this scoped addition; no unrelated redesign or whole-site compliance claim. Shared ADA resolve still returns no registered project; this repository remains the continuation record. Bryan approved the preview and explicitly requested committing and pushing everything to main for deployment on November 23. Publication is now authorized; deployment verification follows the push. The original hero component and video asset are unchanged.


Verification: Astro check passed across 53 files with zero diagnostics; production build passed with 17 pages and three optimized poster variants (approximately 10/19/35 KB). Built-site checks in the in-app browser covered 1440px desktop, 768px tablet, 390px phone, and 320px narrow phone with no horizontal overflow. Actual embedded playback was observed on desktop and phone. Verified click/Enter opening, close button, Escape, backdrop close, iframe removal (stops playback), focus restoration, keyboard wrapping between popup boundaries, and body scroll lock. Initial DOM contains zero iframes; the poster is a local lazy-loaded WebP. No-JavaScript fallback and reduced-motion styling were inspected in source; physical-device checks were not performed. Screenshots are in ignored `output/home-film/`. Local built preview: `http://127.0.0.1:8778/#meet-abrajan`. The Astro daemon on 4341 served stale CSS after a file edit, so final verification used freshly built `dist` served on 8778 instead. No form submissions, Worker changes, or DNS changes were performed for this video task.
