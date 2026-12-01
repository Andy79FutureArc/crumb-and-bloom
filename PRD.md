Crumb & Bloom — Product Requirements Document (PRD)
Version: 1.0 — initial development baseline
Project directory: bakery_cinematic
Platform: Responsive web application
Delivery approach: Quality first; no fixed deadline; flexible budget for production-ready infrastructure.
Document purpose: Primary requirements reference for the AI coding agent. No implementation code is included.
Reading and change-control rules
- Confirmed: Explicit user decisions or requirements established in the conversation.
- Design baseline: Latest discussed visual direction and generated mockups to follow; not proof of implemented behavior.
- Recommended: Proposed implementation or scope decision, not an independently approved business fact.
- [TBD]: Decision or verified information required. [PLACEHOLDER]: Temporary non-production content.
- Do not invent product prices, stock, business contact details, testimonials, operating policies or credentials. Mockup copy is illustrative unless verified. Do not enable real commerce with fictional catalogue data.
- Preserve the existing project and assets. Inspect current files, package versions and routes before modifying them. Do not replace working code or overwrite originals unnecessarily.
- Implement in small stages, validate each stage, report blockers and update PROGRESS.md (recommended). Record every subsequent requirements change in section 14 with a date, change and reason. Do not silently expand scope.
- Where a mockup conflicts with a functional requirement, prioritize accessibility, accurate content, usable commerce and this specification. Report visual deviations for review.
1. Project Overview
1.1 Website name and purpose
Working brand: Crumb & Bloom — Bakery.
Proposed tagline: Freshly baked. Happily shared.

The user delegated brand creation based on a reference bakery website; Crumb & Bloom is the working identity used across subsequent mockups. Final legal name, trademark and domain availability remain [TBD]. Do not substitute the reference brand Pantry or an unrelated bakery brand.

Build a modern cinematic bakery storefront combined with a practical e-commerce experience and an authenticated bakery management dashboard. Each homepage section has a distinct signature animation while retaining a consistent brand and visual system.
1.2 Business objectives
- Attract everyday bakery customers and encourage physical store visits.
- Enable product discovery, online orders, self-pickup, local delivery by the bakery's own staff and scheduled pre-orders.
- Generate enquiries for customized baking and enable advance payments after agreement.
- Provide the bakery owner with control over products, prices, availability, orders, delivery status, customers, offers and coupons.
- Establish a reusable, maintainable foundation without sacrificing mobile usability or transactional reliability.
1.3 Target audience and primary actions
Confirmed primary audience: everyday bakery customers. Confirmed product categories: cookies, brownies, bread and additional bakery products [TBD]. Cakes, pastries, gift boxes and specific seasonal products shown in mockups are illustrative and need catalogue confirmation.

Primary actions: browse products/menu/prices; order online; choose pickup or local delivery; schedule a pre-order; find the bakery; contact via WhatsApp. Custom baking enquiries are supported by the confirmed pre-order/customized baking business model.
1.4 Success criteria
Outcome	Acceptance measure
Visual experience	Eight homepage sections follow their distinct animation and layout specifications; brand is consistent.
Shopping	A customer can find a product, add it to cart and complete an eligible checkout without watching the full animation.
Fulfilment	Orders respect confirmed availability, delivery areas, capacity, preparation lead times and slots.
Payments	Online payments are verified server-side; offline payments remain correctly marked unpaid until collected.
Operations	Authorized admin can maintain catalogue, availability, orders, delivery status, customers, offers and coupons.
Reliability	Critical journeys pass desktop/mobile, accessibility, failure-path and security tests before launch.
Business measurement	Recommended metrics: order conversion, successful payment rate, custom enquiry completion, fulfilment accuracy and mobile performance. Baselines and numerical business targets [TBD].


2. Functional Requirements
2.1 Scope and priorities
The initial commercial release is the cinematic storefront plus essential commerce and operations. A visual-only foundation may be deployed for private review, but is not a commercial-ready release. Advanced automation and optimization belong in Later. Priority labels: Must = launch requirement; Should = useful, implement after core path is stable; Nice = optional. Confirmed admin coupon/offer/customer requirements are retained even though advanced CRM and marketing were previously proposed for a later release.
ID	Feature	Priority	Requirement / acceptance
F01	Homepage	Must	Eight sections, distinct effects, responsive navigation, direct Shop and Order Now paths.
F02	Catalogue	Must	Browse confirmed categories and active products with images, accurate prices and availability. Empty states and unavailable items are clear.
F03	Search/filter	Should	Search by product name and filter by available categories; no-result recovery.
F04	Product details	Must	Name, images, description, price, unit/weight, variants where supplied, ingredients/allergens, availability and quantity selection. Unknown claims are not published as facts.
F05	Cart	Must	Add, remove, update quantities; show subtotal and relevant charges; validate current price/stock on checkout. Recommended persistence across reloads.
F06	Guest checkout	Must (recommended baseline)	Customer may order without creating an account; collect only necessary contact and fulfilment details.
F07	Customer accounts	Should	Secure sign-in, profile, saved addresses and order history; must not block guest checkout. Authentication methods [TBD].
F08	Pickup and local delivery	Must	Customer selects fulfilment method; verify serviceability, charges and timing using admin-configured rules.
F09	Scheduled pre-orders	Must	Select an available date/time for pickup or delivery as supported by business rules; reserve capacity without overselling.
F10	Razorpay	Must	UPI, cards and net banking as supported by merchant account; verified orders, payment status and failure recovery.
F11	Offline payment	Must	Cash on delivery for eligible delivery orders; pay at bakery for pickup; eligibility rules [TBD].
F12	Custom baking	Must	Enquiry form and WhatsApp route; quote, customer approval and advance payment process. Quote automation is not required initially.
F13	Confirmation/status	Must	Confirm order reference, fulfilment details and payment state. Recommended transactional email; order status lookup/account history.
F14	Store contact	Must	Verified address, opening hours, directions, phone and WhatsApp; no fabricated location details.
F15	Featured/seasonal collections	Should	Admin-controlled products; do not label items bestsellers unless supported by data or explicitly marked editorial picks.
F16	Promotions/coupons	Must (confirmed admin scope)	Basic offer and coupon management with server-side eligibility and calculation. Advanced campaigns Later.
F17	Reviews	Should, conditional	Genuine reviews only, with moderation where needed. Hide section if none supplied. No invented testimonials.
F18	Wishlist	Nice	Defer until account and shopping flow are stable.
F19	Policy pages	Must	Verified privacy, terms, delivery, cancellation/refunds and food-related information; legal review [TBD].


2.2 Customer journeys and recovery paths
Standard order: Home/Shop → category or search → product detail or quick add → cart → checkout → select pickup/local delivery → select available time if required → contact/address details → review totals and applicable coupon → choose payment → confirmation/status. Customer can go back and edit before submission. Scheduled fulfilment is a timing option, not necessarily a third independent delivery method.

Online payment: Server validates products, quantities, price, charges and eligibility → creates pending order/payment reference → opens Razorpay checkout → verifies returned payment and authenticated webhook server-side → reconciles payment/order state → displays confirmation. If callback is missing or delayed, show pending verification rather than success. Failed/cancelled payments can be retried without duplicate order or charge records. Duplicate webhook events must be idempotent. Do not trust client-submitted totals or payment flags.

Offline payment: Same order validation; record accepted order with outstanding payment, distinguish payment due from order confirmation. Admin records collection only when it actually occurs.

Custom order: Custom Orders → customer supplies contact, request, desired date, quantity and relevant details → admin reviews feasibility → quotation → customer acceptance → advance payment via approved payment workflow → booking/production confirmation. Advance percentage, quote expiry, attachment requirements and lead times [TBD]. If unavailable, offer alternatives or reject with clear explanation; do not promise a slot before confirmation.

Visit/contact: Visit Us → verified address, hours and directions or WhatsApp enquiry. A direct WhatsApp link is the initial approach; automated messaging/API is not assumed approved.

Failure handling: Out-of-stock or repriced products prompt cart refresh; invalid PIN code prompts pickup or address correction; full slot prompts another time; expired reservation prompts revalidation; network failure preserves safe state and permits retry; authentication expiry returns user to intended screen after sign-in. Never expose another customer's orders through a predictable identifier.
2.3 Business rules and data integrity
- Fresh bakery inventory must account for current availability and future production commitments; use an admin-configured daily/slot capacity approach initially rather than assuming unlimited inventory.
- Track units, variants and production lead times only where supplied. Stock policy, reservation expiry, cutoff times, cancellation windows, tax and delivery fees [TBD].
- Validate all prices, coupon eligibility, stock and capacity server-side at final submission; use atomic reservations/updates or equivalent transactional safeguards against concurrent overselling.
- Save order-line snapshots (product name, unit, price, quantity) so later catalogue edits do not change past orders.
- Recommended order lifecycle: pending verification/confirmation → confirmed → preparing → ready for pickup or out for delivery → fulfilled; cancellation and refund paths where applicable. Final labels and allowed transitions [TBD]. Payment lifecycle separately tracks unpaid, pending, verified/paid, failed and refunded as applicable.
- Refunds and cancellations must follow verified policies; reconcile gateway records and release reservations when appropriate. Never promise automated refunds without configuration and testing.
- Customer-facing currency proposed INR given the Razorpay/UPI context; tax treatment and final currency configuration [TBD]. Prices seen in mockups (including ₹149) are not approved.
2.4 Authentication and permissions
Recommended baseline: guest, authenticated customer, bakery owner/admin and optional staff role. Only owner/admin can change critical settings and permissions. Staff accounts are optional until confirmed; role-based access and protected admin routes are mandatory. Customers can access only their own records. Guest status lookup must use a secure verification mechanism [TBD]. Passwordless/email or other sign-in methods [TBD]. No credentials in client bundles or repository.
2.5 Admin and content management
Module	Initial requirement
Overview	Recommended operational summary of orders, revenue/payment status and low/unavailable items; calculate from real records.
Products/categories	Create/edit/archive, manage descriptions, prices, variants, images and availability; preserve historical order references.
Inventory/capacity	Manage stock/availability, schedule cutoffs and slot capacity; basic production calendar for pre-orders.
Orders	Search/filter, view details, update allowed statuses, record offline payment, manage cancellations and refunds.
Delivery	View pickup/delivery details, update delivery status; optional manual staff assignment.
Custom enquiries	Review requests, record quotations, approval and advance-payment state.
Customers	View authorized customer/contact/order data; no unnecessary personal data exposure.
Offers/coupons	Create, activate/deactivate and validate basic discounts, dates and eligibility; exact rules [TBD].
Media/content	Manage product media, featured/seasonal selections and promotional copy; broader page CMS is not assumed.
Settings	Store details, delivery zones/charges, opening hours, timing and policy configuration.
Permissions	Restrict sensitive operations, log critical changes and protect admin data.


Admin UX is functional, responsive and readable: tables or mobile cards, forms, filters, confirmation dialogs, loading/error/empty states. No cinematic sequences in admin or checkout. Advanced analytics, automated campaigns and full staff workflows Later.
3. Brand Identity and Visual Design
3.1 Design baseline
Warm cinematic bakery aesthetic: terracotta/coral and blush gradients, creamy typography, chocolate tones, realistic food photography, warm studio highlights, glass ribbons, editorial layouts and translucent floating surfaces. Premium but approachable for everyday shoppers. Avoid copying the original Pantry reference logo, content or exact layout.
Token	HEX	Intended use
Warm Terracotta	#B96550	Primary brand/accent/background
Soft Blush	#E8B6AD	Secondary background, gradients
Vanilla Cream	#FFF5E8	Light surfaces, text on dark
Chocolate Brown	#43271E	Primary dark text, footer
Golden Crust	#D5A15D	Warm highlights
Warm White	#FFFDF9	Neutral surfaces


Typography baseline: Recoleta-style expressive serif for display headings and brand; Manrope for body/UI. Recoleta font licensing and availability [TBD]; use a licensed fallback only with approval. Mockups include italic editorial headlines; match visual hierarchy rather than baking lettering into assets. Recommended wordmark: diamond motif + Crumb & Bloom with spaced BAKERY subtext; final SVG logo [TBD].
3.2 UI system
- Shared tokens for colors, typography, spacing, radius, borders, shadows and motion; exact values beyond palette [TBD] during design-system implementation.
- Floating pill-shaped liquid-glass header, rounded primary cream CTAs with dark text, secondary outlined/glass buttons, readable focus/hover/disabled/loading states.
- Product cards use real HTML text, images, links and buttons. Glass surfaces use translucent fills, borders, soft blur and specular highlights. True optical refraction is not required; use CSS approximation.
- Icons: consistent Lucide-style line icons; label icon-only controls for assistive technologies. Cart badge reflects actual item count.
- Keep commerce surfaces sufficiently opaque and legible. Avoid repetitive tilted glass cards across every section. Preserve visual variation and lighter cream sections where useful.
3.3 Reference inventory and precedence
The original Pantry screenshot is inspiration only. The generated Crumb & Bloom hero is the master style reference. Latest corrected mockups supersede earlier variants. Suggested destination names below are organizational recommendations, not verified existing local paths.
Ref	Latest reference / identifying content	Destination
M01	Flourish Everyday; cookie/milk splash; glass header	design/references/01-hero.png
M02	From Our Oven to Your Table; corrected asymmetric floating products	design/references/02-kitchen.png
M03	Customer Favourites; centered coverflow product	design/references/03-bestsellers.png
M04	From Flour to Flavour; corrected four-stage horizontal journey	design/references/04-journey.png
M05	Bakes for Every Occasion; cake centerpiece and glass panels	design/references/05-custom.png
M06	Limited Time Delights; corrected large + wide + two small bento cards	design/references/06-seasonal.png
M07	Visit Our Bakery; two generated variants; final choice [TBD]	design/references/07-visit.png
M08	Sweet Updates Just for You; oversized footer wordmark	design/references/08-footer.png


Static mockups establish composition, not proof of motion. M04 must behave as horizontal storytelling, M02 as independent depth layers, M06 as true grid, M07 as mask reveal. Mockup address, phone, hours, price, coffee/café claims, workshops, product recipes and promotional claims are not verified. Newsletter in M08 is a visual suggestion, not a confirmed initial feature; omit or defer unless approved. Keep a single persistent header, not eight duplicate navbars. Final visual approval of individual variants and local asset placement [TBD].
4. Website Structure and Navigation
4.1 Sitemap (recommended route names)
Route	Purpose	Access
/	Eight-section homepage	Public
/shop	Catalogue, category/search filters	Public
/shop/[slug]	Product detail	Public
/custom-orders	Custom baking request	Public
/our-story	Verified brand/baking story, if sufficient content	Public
/visit	Verified store/contact information	Public
/cart	Cart review (drawer may supplement page)	Public
/checkout	Fulfilment/payment	Guest or customer
/order/confirmation	Authorized confirmation/status	Verified customer/guest
/account, /account/orders, /account/orders/[id]	Profile, addresses, order history/details	Authenticated customer, if accounts enabled
/login	Sign-in/recovery as appropriate	Public
/policies/privacy, /policies/terms, /policies/delivery, /policies/refunds	Verified policies	Public
/admin	Operational dashboard	Authorized admin
/admin/products, /admin/categories, /admin/inventory, /admin/orders, /admin/delivery, /admin/pre-orders, /admin/custom-orders, /admin/customers, /admin/promotions, /admin/media, /admin/settings	Management modules	Authorized admin


Exact URLs are recommendations; avoid dead routes or placeholder links in production. Our Story and Visit may initially be homepage anchors if separate pages would duplicate content; maintain a clear navigation destination. Existing build output showed / and internal /_not-found only; no claim other routes are implemented.
4.2 Header and navigation
Desktop: diamond/wordmark, Home, Shop, Custom Orders, Our Story, Visit Us, search, account (if enabled), bag/cart. Order Now remains a prominent hero CTA; header CTA may be added only if space permits without drifting from master reference. Current active destination is accurate. Use one floating glass navigation header with accessible contrast over all sections.

Mobile: compact logo, cart and menu; accessible drawer with focus management, Escape/back behavior, close on selection. Search remains reachable. Sticky header must not obscure section anchors, content or checkout controls. Browser back/forward and deep links must work. Do not intercept navigation or force animation completion before shopping.
4.3 Footer and responsive layout
Footer includes verified brand description, useful links, support/contact, policies, social links if supplied, copyright and oversized wordmark. Newsletter pending approval. No fake contact details or links.

Desktop 16:9 mockups guide composition; tablet adapts columns; mobile prioritizes content, touch targets and clear shopping path. Use responsive layouts instead of scaling an entire desktop screenshot. Recommended testing at 390 px mobile plus narrower phones, tablet and wide desktop. No unintended horizontal overflow (except intentional contained tracks).
5. Section-by-Section Specifications
All sections share the master palette, typography and navigation. Each has one primary effect. Copy below is a design baseline; verify factual claims before publication. For all sections, keyboard and touch users must be able to reach every action, independently of animation progress.
S01 — Hero: Flourish Everyday
- Purpose: Establish brand and direct customers to shopping immediately.
- Layout/content: Full-viewport cinematic composition; left-aligned Freshly Baked label, oversized Flourish Everyday heading and supporting description about cookies, bread and brownies. Right-side chocolate-chip cookie above milk glass, stacked cookies, flour jar and glass ribbons. Desktop negative space on left. Use actual HTML overlay.
- Assets: M01, clean hero poster, corrected K01–K07 keyframes, combined cinematic video, desktop/mobile WebP sequences and manifests.
- UI/CTA: Floating header, Order Now, Explore Menu, scroll indicator and optional progress indicator. Both shopping CTAs lead to catalogue or meaningful category destination; no decorative play icon implying nonexistent video playback.
- Animation/trigger: Canvas frame sequence scrubbed by vertical scrolling via ScrollTrigger; proposed total section height 400vh, subject to usability testing. Header remains visible. Headline and supporting copy may fade/translate as scene progresses; primary shopping path remains available.
- Interaction: Scroll forward/backward reversibly; no mandatory viewing, automatic replay or scroll lock. Release pin smoothly into S02.
- Responsive: Dedicated mobile composition or tested crop preserving subject, readable copy and CTA. Shorter pin or poster fallback on constrained devices. Reduced-motion uses static poster and normal section flow.
- Acceptance: First poster appears promptly; no blank frames, layout jump, visible camera discontinuity or inaccessible CTA; glass and background remain stable through playback.
S02 — Explore Our Kitchen: From Our Oven to Your Table
- Purpose: Discover product categories quickly.
- Layout/content: Corrected M02 asymmetric composition with cards at different heights, scales and depths. Main cookie card, secondary bread and brownie cards; additional categories such as cakes/pastries only if confirmed. Do not arrange as another coverflow carousel.
- Assets: Clean terracotta/blush background; isolated transparent cookie, brownie, bread and other approved product images; separate crumbs, wheat/flour and optional glass ribbons.
- UI/CTA: Real glass category cards with title, short verified description, icon and arrow; each links to corresponding shop category.
- Animation/trigger: Multi-layer parallax tied to section scroll progress; background slow, middle objects moderate, foreground faster. Each layer moves independently; positions and speed values [TBD] after testing.
- Responsive: Convert to readable stacked or grid layout on phones, reduce depth displacement and decorative particles; avoid overlap with interactive areas. Reduced-motion shows static cards.
- Acceptance: Distinct visual depth without perspective carousel behavior; all cards remain clickable and readable throughout scroll.
S03 — Bestsellers: Customer Favourites
- Purpose: Provide quick product discovery and Add to Cart.
- Layout/content: M03 centered foreground product card, smaller angled side cards, warm glass material and navigation controls. Use real product records; select editorial featured products if bestseller data is absent. Mockup ₹149/pack is not approved pricing.
- Assets: Individually rendered product photos/cutouts with consistent light, angle and scale; clean background. Reuse catalogue assets where suitable.
- UI/CTA: Previous/next arrows, active index/dots, product name, price, relevant unit and Add to Cart; product detail link. No false bestseller badge.
- Animation/trigger: Interactive 3D-style coverflow using CSS perspective/transforms and GSAP Draggable; active index controls depth, rotation, scale and z-order. Mouse drag, touch swipe and accessible buttons/keyboard controls. No forced autoplay.
- Responsive: One main card and optional adjacent preview on mobile; allow vertical page scroll when gestures are not horizontal. Reduced-motion swaps active card without complex movement.
- Acceptance: Accurate active product and price, no accidental purchase on drag, accessible navigation and actual cart update; no duplicated commerce data.
S04 — Baking Journey: From Flour to Flavour
- Purpose: Communicate the baking process and brand story without unverified claims.
- Layout/content: M04 four scenes: ingredients, kneading/preparation, baking and freshly baked. Large cinematic image panels in a horizontal track, not another static row of equally sized cards. Consistent editorial heading and concise step labels.
- Assets: Four separate photographs/scenes, coherent warm lighting, clean surrounding background if needed. Optional connecting line rendered in CSS/SVG, not embedded as interactive UI.
- UI/CTA: Numbered step badge on each card (01–04), visible Pause/Play control, optional Our Story link to verified content. (Revised 2026-12-01: scroll-progress step markers and progress bar removed with the pin.)
- Animation/trigger (revised 2026-12-01): Seamless infinite horizontal marquee. The four cards move continuously right to left at a slow linear speed (~36 px/s), looping without visible jumps, gaps or resets. No pinning: normal vertical page scrolling continues through the section. Pauses on mouse hover, keyboard focus, and when the section is off-screen; Pause/Play control persists the user's choice. Replaces the earlier ScrollTrigger-pinned scroll-scrubbed track.
- Responsive: Same marquee on all widths. On touch devices a horizontal drag scrubs the loop (pauses while held, resumes on release) while vertical swipes scroll the page. Reduced-motion shows all four steps in a static grid with no movement and no control. Actual baking methods and ingredient claims [TBD].
- Acceptance: Every stage visible within one loop, seamless loop at all widths, natural section entry/exit with no pin or scroll trap, hover/focus/control pause works, no document-wide horizontal overflow.
S05 — Custom Orders: Bakes for Every Occasion
- Purpose: Generate enquiries and pre-orders for customized baking.
- Layout/content: M05 celebration cake centerpiece, surrounding layered glass interaction panels, left heading/copy and occasion/category options. Specific cake designs, party desserts, birthdays, gifting and corporate services are examples pending verification.
- Assets: Clean warm bakery background, isolated celebration cake, gift/flower or decorative elements only where needed. Use illustrative assets for design; actual product representation before launch.
- UI/CTA: Place a Custom Order / Enquire Now, WhatsApp, category cards and enquiry link. Selection can prefill relevant category; actual form lives on dedicated page or accessible panel.
- Animation/trigger: Liquid-glass cards with cursor-reactive tilt and moving highlights using Pointer Events, CSS transforms and GSAP smoothing; return to rest on pointer leave. Gentle depth, not excessive movement.
- Responsive: No cursor dependency on touch; static cards and clear tap actions. Reduced-motion disables tilt and moving reflections.
- Acceptance: Glass UI has readable contrast, focus states, functioning enquiry routes and no tilt-induced layout shifts.
S06 — Seasonal Specials: Limited Time Delights
- Purpose: Promote changing collections and offers managed by admin.
- Layout/content: Latest corrected M06 bento geometry: one large featured tile spanning two rows, one wide tile and two smaller tiles. Prefer vanilla cream/light variation as previously requested; generated reference remained warm/dark, so final background balance [TBD]. No perspective-tilted row. Strawberry cake, chocolate delights, pistachio croissant and blueberry cheesecake are illustrative products only.
- Assets: Featured 4:5 or square photo, wide 16:9 photo, two square product photos; optional clean background. Crop per card, preserve food subject.
- UI/CTA: Explore Collection/individual item links; show real promotion eligibility and expiry only if supplied. Hide or replace with regular featured collections when no seasonal offers exist.
- Animation/trigger: Staggered mask/clip-path reveals on viewport entry; subtle image zoom and hover emphasis. CSS Grid; optional GSAP Flip only if actual layout expansion is approved. Grid should not jump on hover.
- Responsive: Reflow grid to one or two columns; accessible tap behavior and reduced-motion static display.
- Acceptance: True asymmetric grid, separate image assets, no clipped text, every card links to live product/collection.
S07 — Visit Our Bakery
- Purpose: Convert local interest into physical visits and contact enquiries.
- Layout/content: M07 arched storefront/interior image and editorial text; two variants exist (image left vs right) with final choice [TBD]. Include actual address, hours, phone, directions and WhatsApp. Do not imply café seating, coffee service or amenities unless confirmed.
- Assets: Real bakery photograph required for commercial launch; generated architectural mockups are concept references only. Mobile crop or separate photo as needed.
- UI/CTA: Plan Your Visit/Get Directions, WhatsApp and contact links. Map link uses verified store location; embedded map optional [TBD].
- Animation/trigger: Cinematic mask reveal using CSS clip-path and ScrollTrigger plus subtle slow scale; no video. Static fallback for unsupported browsers.
- Responsive: Image and practical contact details stack; links remain visible before/after reveal. Reduced-motion shows full photograph immediately.
- Acceptance: Accurate store data, correct directions link, no simulated storefront passed off as real premises.
S08 — Footer: Kinetic Typography
- Purpose: Provide final navigation and contact information with a memorable brand close.
- Layout/content: M08 chocolate-brown/terracotta footer, large cropped Crumb & Bloom wordmark, optional decorative glass wave and product imagery. Quick links, customer care, verified store details, social links and policies. Newsletter CTA in mockup is pending approval; do not silently add mailing-list collection.
- Assets: SVG logo, licensed fonts, clean backdrop, optional isolated cookie/cupcake props.
- UI/CTA: Real navigation, contact, policy and social links; subscription only if explicitly approved with consent and unsubscribe workflow.
- Animation/trigger: Oversized wordmark reveal on viewport entry using text masks/GSAP; optional slow marquee for the proposed tagline with pause and reduced-motion alternatives. Essential links remain stationary.
- Responsive: Stack link groups; scale oversized typography within bounds. No cropped essential information.
- Acceptance: Valid links and verified details; motion does not interfere with reading or keyboard access.
Additional page specifications
Page	Content, interaction and responsive acceptance
Shop	Category navigation, product cards, search/filter as prioritized, price/availability, pagination or sensible loading; grid adapts to mobile. No heavy cinematic effects.
Product details	Gallery, verified description, ingredients/allergens, unit/variant, stock, quantity, price and add-to-cart; accessible image controls and unavailable state.
Custom orders	Contact, request, preferred date/quantity and relevant details, validation, confirmation; quotation/payment handled securely. Attachment support [TBD].
Our Story	Verified brand and production content; use S04 design language, no invented history.
Visit Us	Store details and direct directions/contact actions; use S07 design language.
Cart	Quantity edits, removal, summary, checkout CTA; explicit empty cart and revalidation messages.
Checkout	Contact/address, fulfilment, date/slot, charges, coupon, payment and review; clear mobile layout, error recovery and no distracting animations.
Confirmation/status	Order reference, verified payment status, fulfilment details, support route; secure access and pending/failure states.
Account/login	If enabled: sign-in, recovery, profile, addresses, order history; private records only.
Policies	Readable verified text; no fictional business rules.
Admin	Responsive forms, operational tables/cards, search/filter, protected actions and audit/recovery states.


6. Animation and Interaction Specifications
6.1 Approved project animation map
Section	Signature technique	Trigger	Runtime approach
S01 Hero	Cinematic image sequence	Vertical scroll scrub	Canvas + GSAP ScrollTrigger
S02 Kitchen	Multi-layer parallax	Section scroll	ScrollTrigger + transforms
S03 Bestsellers	3D-style coverflow	Drag/swipe/buttons	GSAP Draggable + CSS 3D
S04 Journey	Infinite horizontal card marquee (revised 2026-12-01)	Continuous; hover/focus/control pause; touch drag	GSAP repeating linear tween
S05 Custom	Liquid-glass tilt/highlight	Pointer/hover	CSS + Pointer Events + GSAP
S06 Seasonal	Bento stagger/mask/zoom	Viewport entry/hover	CSS Grid + clip-path + GSAP
S07 Visit	Cinematic mask reveal	Viewport entry	Clip-path + scale + ScrollTrigger
S08 Footer	Kinetic typography/marquee	Viewport entry / optional continuous motion	GSAP text reveal + CSS


Previously discussed supporting micro-interactions: floating liquid-glass header, cart drawer, Add to Cart feedback, subtle button hover/ripple, desktop magnetic CTA, staggered text/image reveals, smooth page transitions and mobile navigation. Use sparingly; optional motion must not override the signature effect. No additional full-page videos, WebGL environment or unrelated effects. SplitText may be used for text reveals if needed; Flip optional for approved layout changes.
6.2 Hero storyboard — The Perfect Dunk
Seven keyframes, six connecting clips, proposed edited duration 12–15 seconds. Scroll percentages are design targets, not final measured frame boundaries. The last user statement described the keyframes as approved; earlier review flagged K02, which has not been visibly corrected in this conversation. Treat that issue as an asset QA gate rather than silently accepting contradictory physics.
Key	Scroll target	Position / motion / liquid state	Transition
K01	0%	Corrected dry cookie suspended above glass; calm milk, minimal crumbs; slight presentation tilt	Gradual downward acceleration
K02	15%	Cookie closer to glass, gentle forward tilt, dry before contact; existing generated version shows premature drips	Continue downward to first contact; regenerate or approve explicit deviation before video production
K03	30%	Lower edge touches milk, first ripples and small splash	Continue immersion and displacement
K04	45%	Lower portion immersed, milk rises around cookie; deepest dunk approach	Splash expands from displacement
K05	60%	Maximum crown splash; latest image shows cookie still deeply immersed	Begin smooth upward lift from actual supplied pose
K06	80%	Cookie emerges coated in milk; falling droplets, residual splash	Rise/decelerate gently
K07	100%	Final suspended milk-coated cookie and sculptural splash	Stable final composition then unpin


Continuity: locked frontal three-quarter camera; identical glass position, geometry, background, warm lighting, cookie shape/texture, background stack, flour jar and glass ribbons. Do not introduce new objects, camera motion, scale changes or flicker. Milk reacts only after contact; no penetration through glass walls. Cookie upward levitation is deliberate stylization. Residual splash in final frame is a stylized frozen moment; do not manufacture a second impact. K07 generated variant differs slightly from original master; select exact final reference [TBD].
Clip	Frames	Target edited time	Motion instruction
01 Descent	K01 → K02	2 s	Dry cookie descends, subtle tilt; milk remains calm.
02 Contact	K02 → K03	2 s	Lower edge makes contact, small ripples and splash.
03 Dunk	K03 → K04	2 s	Partial submersion and controlled liquid displacement.
04 Maximum splash	K04 → K05	2–3 s	Crown expands naturally from existing motion; droplets arc outward.
05 Lift	K05 → K06	2–3 s	Smooth levitation, milk strands break into droplets, splash begins settling.
06 Signature	K06 → K07	2–3 s	Decelerate into final pose, preserve residual splash; brief hold if useful.


6.3 Rendering and motion behavior
- Use scroll progress mapped to frame indices from actual manifest data; do not hardcode FPS, duration, frame count or file numbering. If editorial timing differs from uniform progress, use measured scene boundaries and documented mapping.
- Canvas renders only visual background. Keep all navigation, text, product controls and CTAs in accessible HTML. Render when frame changes, account for viewport/DPR with a sensible cap, preserve aspect ratio and tested focal position.
- Load poster immediately; prioritize first frames and nearby frames, load further frames progressively, limit concurrent fetch/decode and memory usage. Avoid preloading all large frames simultaneously; release unused resources where practical. If requested frame unavailable, show nearest loaded frame or poster without blank canvas.
- Synchronize Lenis and ScrollTrigger through one coherent animation clock; clean up animations/listeners on unmount and route changes. Respect native scroll behavior and avoid double smoothing or scroll traps.
- Animate transforms and opacity preferentially; limit expensive blur, shadow and clip-path work. Avoid perpetual animations offscreen. Recalculate layout on resize and orientation change without resetting unrelated state.
- On prefers-reduced-motion, disable pinned scrub, parallax, continuous marquee, tilt and elaborate transitions; preserve static content and controls. Provide pause/stop for continuous moving content if included. Touch devices must not depend on hover.
- Checkout/admin remain efficient and motion-light. Browser verification is mandatory: static mockups and build success do not establish animation correctness.
7. Asset Pipeline
7.1 Design versus runtime assets
Keep approved mockups as reference only. Never use full-page screenshots as the actual functional UI. Generate clean backgrounds without text, logos, navigation, cards or buttons; remove objects that must move independently. Generate isolated transparent products and decorative layers preserving camera, scale, lighting and texture. Implement card surfaces, typography, buttons, labels, progress controls and icons in code.
Section	Runtime assets	Format / preparation
Hero	Poster, K01–K07, six clips, master video, frame sequences	PNG source keyframes; MP4 master; optimized WebP frames/poster
Kitchen	Clean background, product cutouts, crumbs/wheat/ribbons	WebP background; alpha PNG/WebP for independent layers
Bestsellers	Individual product images and optional backdrop	Consistent WebP or alpha WebP/PNG
Journey	Four separate cinematic photos	WebP, wide crop or aspect matched to panels
Custom	Background, cake/gift/flower cutouts	WebP + alpha assets
Seasonal	Four product images, optional background	4:5/square, wide 16:9, square, square; WebP
Visit	Actual storefront/interior photo	Optimized responsive WebP; mobile crop if needed
Footer	Logo, typography, optional decorative props	SVG logo, licensed font files, WebP/alpha assets


7.2 Keyframe and video workflow
1. Review all keyframes against continuity rules. K01 corrected; K02 dry-cookie correction unresolved. Verify K03–K07 align and that the cookie fits inside the glass. Choose exact final reference.
2. Generate six clips using consecutive start/end frames with identical settings where supported. Target 16:9, 1920×1080 or highest available, fixed camera, slow-motion food commercial, no audio/text/UI. Tool-specific clip durations [TBD]. Google Flow was discussed as a workflow option, not a runtime dependency.
3. Review clips for flicker, morphing, unwanted camera changes, wrong liquid behavior and shared-frame continuity. Regenerate flawed clips rather than hiding mismatches with ghosting crossfades.
4. Combine and trim clips into a single coherent master. Remove duplicate boundary holds and unnecessary frames; preserve intentional final hold. Final duration/FPS/resolution [TBD] until inspected.
5. Preserve original source video and keyframes. Use FFprobe/FFmpeg to inspect actual dimensions, codec, duration, frame rate, CFR/VFR and decoded frame count. Extract frames in correct temporal order; do not unintentionally duplicate/drop frames through hardcoded frame-rate conversion. For VFR, preserve timing metadata or document conversion to a validated CFR master.
6. Produce optimized WebP desktop and mobile sequences with consistent indexing. Use mobile dimensions/crop determined through actual device tests; suggested starting width 960 px for a 1920 px desktop source, not mandatory. Preserve alpha only for assets that require it.
7. Generate manifests from verified output with file pattern, index base, actual count, dimensions, duration, frame rate or timing information, poster and measured scene boundaries if used. Ensure no gaps or missing files. Validate desktop/mobile mapping and sample first/middle/last frames.
8. Audit total compressed bytes, decode memory, poster quality and loading behavior. Set quality/resolution budgets after profiling [TBD]. Do not modify unrelated assets or delete source files.
7.3 Recommended organization
Directory	Contents
design/references/	M01–M08 reference mockups (one selected variant per section)
assets-source/keyframes/	K01.png through K07.png
assets-source/clips/	01-descent.mp4, 02-first-contact.mp4, 03-perfect-dunk.mp4, 04-maximum-splash.mp4, 05-cookie-lift.mp4, 06-signature-hero.mp4
public/videos/	bakery-hero-animation.mp4 if needed at runtime; otherwise retain master in source assets
public/frames/desktop/	frame-0001.webp onward, manifest.json
public/frames/mobile/	Same logical sequence/indexing, own manifest
public/images/hero/	poster.webp, mobile poster if needed
public/images/kitchen/, bestsellers/, baking-journey/, custom-orders/, seasonal/, visit/, footer/	Clean backgrounds and separately named objects/photos
public/brand/	Final SVG logo and authorized brand assets


Paths are proposed conventions; inspect existing files and adapt without unnecessary renaming. Source masters need not be shipped to production. Maintain asset inventory (source, purpose, approval status, dimensions, license and optimized destination). Actual files, availability in local repository and final video export status [TBD].
8. Technical Architecture
8.1 Stack and status
Technology	Role	Status
Google Antigravity	AI-assisted development environment	Discussed workflow
Next.js App Router	Web application, pages, server-side commerce operations	Existing project build evidenced
TypeScript	Typed application	Existing build type check evidenced
Tailwind CSS	Design tokens, layouts, responsive UI	Agreed requested stack; installed version [TBD]
GSAP + ScrollTrigger	Scroll and component animation	Agreed requested stack
@gsap/react	React animation lifecycle	Recommended integration
GSAP Draggable	Coverflow drag	Discussed planned plugin
GSAP SplitText / Flip	Text reveal / optional layout animation	Optional where needed
Lenis	Smooth scrolling	Agreed requested stack
HTML Canvas	Hero frame sequence	Agreed requested approach
FFmpeg / FFprobe	Video processing	Agreed asset pipeline
Lucide React	Line icons	Recommended
Supabase PostgreSQL, Auth, Storage	Data, authentication, managed media	Previously recommended; final backend/provider setup [TBD]
Razorpay	Online and custom advance payments	Confirmed provider choice
Resend	Transactional email	Previously recommended; final setup [TBD]
WhatsApp	Direct contact	Confirmed contact channel; API automation not required
Vercel	Deployment	Previously recommended; final project/domain [TBD]
Playwright	End-to-end testing	Recommended
Sentry	Error monitoring	Optional previously recommended; enable only if approved


No Three.js, React Three Fiber, additional animation framework, marketplace infrastructure or native apps are necessary for the planned experience. Inspect installed package versions before adding dependencies. Use current compatible APIs and avoid unnecessary experimental features. No external service account, plan, API key or integration is assumed provisioned.
8.2 Application boundaries
- Public storefront: server-render or statically render suitable catalogue/content pages; keep interactive animation islands and cart controls client-side. Availability and payment-critical data must be revalidated server-side rather than relying on stale cached pages.
- Commerce service layer: catalogue, order, capacity, pricing, coupon and payment logic; server-only credentials and gateway operations. Use authenticated webhook endpoint and idempotent reconciliation.
- Admin: protected routes and server-enforced authorization for every read/write; database row-level policies where Supabase is selected. Client-side route hiding is insufficient.
- Media: public optimized marketing assets; private storage/access controls for any customer attachments if approved. Use safe uploads with type and size validation.
- Shared UI/animation components: reusable Navbar, GlassCard, ProductCard, CartDrawer, ScrollSequence, ParallaxLayer, CoverflowCarousel, InfiniteMarquee, GlassTilt, MaskReveal and KineticText. Separate section composition from animation engines and business data. Central constants/design tokens; no brand or price duplication in hardcoded UI.
8.3 Conceptual data entities (not implementation schema)
Entity	Responsibility
Products, categories, variants, media	Catalogue and visual content
Inventory/production capacity, fulfilment slots	Current and future availability
Customers, addresses, roles	Customer records and access control
Orders, order lines, fulfilment records	Transaction snapshots and delivery/pickup workflow
Payments, refunds, gateway events	Verified payment state and reconciliation
Custom enquiries, quotations	Customized baking requests and advance-payment linkage
Offers, coupons, redemptions	Valid discount rules and usage
Store settings, service zones, policies	Configurable business rules
Audit events	Critical admin and payment changes


Final schema, migrations, data retention and auth strategy require backend review; no implementation code in this document. Use separate development/test and production environments. Secrets remain server-only, with documented environment variable names once integrations are selected.
9. Non-Functional Requirements
Area	Requirements / recommended acceptance target
Performance	Fast poster/critical UI before full sequence; lazy load lower sections; profile frame decode/memory and scrolling on real devices. Recommended targets: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 at 75th percentile where field data exists; targets are not measured results. Test on constrained mobile networks.
Responsive	Mobile-first commerce, desktop visual fidelity, tablet adaptation, portrait/landscape, no unintended overflow or unreachable controls.
Accessibility	Recommended WCAG 2.2 AA baseline; keyboard navigation, visible focus, semantic landmarks, labels, meaningful alt text, readable contrast, touch-friendly controls and reduced motion. Decorative layers are hidden from assistive technology.
SEO	Unique titles/descriptions, semantic HTML, canonical URLs, sitemap/robots, appropriate verified structured data for business/products; avoid indexing admin, private account and incomplete checkout pages.
Security	Server-side validation and authorization, secure session handling, protected credentials, least privilege, payment signature verification, idempotency, rate limits for abuse-prone endpoints and safe logging. No card data stored by storefront.
Privacy/compliance	Collect minimum necessary personal data, verify policies, retention, consent and applicable food business/labeling obligations before launch; no legal compliance claims without review.
Compatibility	Test current Safari (macOS/iOS), Chrome (desktop/Android), Firefox and Edge; fallback for unavailable backdrop-filter/clip-path/canvas behavior. Exact browser support matrix [TBD].
Assets	Optimize responsive images and fonts, avoid shipping unused source videos, use cacheable static assets, keep poster fallback and prevent excessive frame memory.
Error handling	Loading, empty, retry, invalid data, offline/network interruption, expired auth, payment pending/failure, capacity/stock conflict and not-found states. Avoid leaking sensitive error details.
Reliability	Transaction consistency, backups and recovery plan, environment separation, monitored gateway failures and documented operational ownership [TBD].


10. Development Roadmap
Proceed sequentially in manageable stages. The AI coding agent must inspect actual project state, implement only scoped tasks, run relevant checks and report what was verified versus not tested. No stage is complete merely because the build succeeds.
Stage	Deliverables	Acceptance criteria
0 — Audit	Existing routes, dependencies, assets and build status; reference inventory	Preserve current working project; identify missing files and conflicting requirements. Prior terminal output showed successful production build and port 3000 conflict, not functional verification.
1 — Foundation	Design tokens, constants, typography, responsive shell, single header/footer structure, reusable UI, motion setup	Reference palette/typography, usable 390 px layout, no console/build/type errors; navigation skeleton clearly marked.
2 — Asset preparation	Corrected keyframes, clips/master if available, clean backgrounds, cutouts, optimized images and manifests	Verify K02 correction, actual frame metadata, no missing frames, visual continuity, source preservation.
3 — Hero	Canvas engine, poster, scroll scrub, overlay and mobile/reduced-motion behavior	Smooth reversible scrolling, no blank frames, clean pin release, responsive CTA.
4 — Kitchen and bestsellers	Parallax layers and coverflow components	Distinct motions, accessible category links and carousel controls, no hover-only access.
5 — Journey and custom	Infinite journey marquee and glass tilt, custom CTA	Seamless loop without pinning, pause controls, mobile touch, enquiry path works or explicitly marked prototype.
6 — Seasonal, visit, footer	Bento grid, mask reveal, kinetic typography	Distinct layouts, no false store/contact data, all motion fallbacks, complete homepage review.
7 — Catalogue and backend	Approved database/auth setup, product/category/media data, protected access, shop/product pages	Verified CRUD, availability and ownership rules; no public admin write access; no fictional products exposed as live.
8 — Commerce	Cart, checkout, pickup/delivery/slots, coupons, Razorpay sandbox, COD/pay-at-pickup	End-to-end happy/failure paths, server totals, concurrent capacity checks, verified payment and webhook idempotency.
9 — Admin and custom workflow	Orders, inventory, capacity calendar, delivery, customers, offers/coupons, settings, quotations/advance payments	Authorized roles only; operational updates reflected correctly; payment and order states remain distinct.
10 — QA	Browser/device, accessibility, security, performance and end-to-end tests; verified business content	Fix critical defects, test real scroll/drag, checkout/retries, refunds, slot limits, unauthorized access, reduced motion. Document untested areas.
11 — Deployment	Recommended Vercel staging/production, domain, environment configuration, webhooks, backups, monitoring, launch checklist	Verified policies/content, merchant live readiness, production smoke tests, rollback plan and owner sign-off.


Development release A: stages 0–6, visual prototype only. Commercial release B: stages 7–11 plus verified assets/content and essential admin scope. Expansion release C: section 13. No calendar deadline or fixed cost estimate has been supplied.

Local testing guidance: Use development server for active edits; build for compilation/type validation and production server for optimized behavior. Port 3000 was occupied in the user's terminal; identify existing listener or use an alternate port (e.g., 3001). This is not a source-code error. Do not claim a server is currently running without checking.
11. Risks and Dependencies
Risk/dependency	Impact	Mitigation / gate
K02 premature milk drips	Contradicts first-contact physics; inconsistent clip endpoints	Correct keyframe or explicitly approve deviation before rendering master.
AI video geometry/lighting drift	Flicker, cookie/glass deformation, inconsistent joins	Lock references/camera; review each clip, regenerate failures; no masking with ghosted crossfades.
Final video not verified	Cannot determine actual FPS, frame count or asset size	Inspect final source with FFprobe/FFmpeg; no hardcoded counts.
Repetitive mockup compositions	Defeats distinct section interaction goal	Follow motion map and corrected layouts; do not replicate glass-card rows everywhere.
Heavy frame/blur memory	Slow loading, jank, mobile crashes	Progressive loading, responsive sequences, budget profiling, poster and reduced-motion fallbacks.
Mobile pinning/gesture conflict	Scroll traps and inaccessible shopping	Shorten/disable pins as needed; touch/keyboard alternatives, real-device tests.
AI-generated store/product imagery	Misrepresents real inventory or premises	Use illustrations for prototype; accurate product/real store images before sales.
Unconfirmed mockup content	False prices, address, hours, product claims	Use [PLACEHOLDER] in private preview or hide from production; replace with verified content.
Perishable stock and capacity	Overselling or missed commitments	Configure production rules and transactional capacity reservation before launch.
Merchant/payment integration	Failed or duplicate payments/orders	Razorpay sandbox, authenticated webhook, idempotency, reconciliation and tested failure recovery.
Backend/auth/storage selection	Scope and security uncertainty	Approve provider, ownership, environment and access policies before integration.
Legal/food/privacy obligations	Customer safety, compliance and trust	Verify applicable obligations and ingredients/allergens, review policies with responsible business owner.
Font/brand rights	Branding rework or licensing cost	Verify Recoleta license, trademark and domain; approved fallback if required.
Flexible budget/no deadline	Scope creep and endless polish	Stage gates, acceptance tests, explicit change log and release boundaries.


12. Open Items Checklist
Brand and design
- [ ] [TBD] Confirm final commercial brand/legal name, trademark and domain availability.
- [ ] [TBD] Final SVG logo, tagline approval and licensed Recoleta font or approved substitute.
- [ ] [TBD] Select final M07 Visit variant; confirm lighter S06 background balance and latest mockups.
- [ ] [TBD] Final mobile layouts and design tokens beyond agreed palette.
- [ ] [TBD] Decide newsletter, reviews, account sign-in methods and optional marquee behavior.
Business and product content
- [ ] [TBD] Bakery address, map location, contact phone, WhatsApp, opening hours, holidays and social links.
- [ ] [TBD] Actual catalogue, additional categories, product names, photos, descriptions, prices, weights/units, variants and availability.
- [ ] [TBD] Verified ingredients, allergens, dietary claims, storage/shelf life and relevant labels.
- [ ] [TBD] Actual bakery photographs and approved baking-process story.
- [ ] [TBD] Featured/bestseller selection, seasonal offers and custom-order categories; genuine reviews if used.
- [ ] [TBD] Food business registration/licensing and applicable compliance review.
Orders and operations
- [ ] [TBD] Delivery serviceable areas/PIN codes, charges, minimum order, delivery timing and pickup instructions.
- [ ] [TBD] Production capacity, stock policy, lead times, order cutoff, slot duration, reservation expiry and availability rules.
- [ ] [TBD] COD/pickup payment eligibility, tax/currency configuration and receipt/invoice requirements.
- [ ] [TBD] Custom enquiry fields, quote approval/expiry, advance amount and refund rules.
- [ ] [TBD] Cancellation/refund/delivery/privacy/terms policies and support process.
- [ ] [TBD] Staff access scope, operational ownership, order status labels, allowed transitions and audit/retention requirements.
- [ ] [TBD] Coupon types, eligibility, stacking/usage limits and offer scheduling.
Assets and animation
- [ ] [TBD] Correct K02 to dry pre-contact cookie; verify continuity of all seven frames and select exact final K07.
- [ ] [TBD] Six generated clips, final combined video and visual continuity approval.
- [ ] [TBD] Actual source video properties and decoded frame count; desktop/mobile manifests.
- [ ] [TBD] Clean backgrounds and isolated product assets for S02–S08; final approved asset inventory and local paths.
- [ ] [TBD] Mobile frame sizing/crop, compression quality and byte/memory budgets.
- [ ] [TBD] Measured scroll timing, layer speeds, carousel depth and responsive fallback behavior.
Technical and launch
- [ ] [TBD] Inspect existing repository, dependency versions, routes and runtime test results.
- [ ] [TBD] Confirm Supabase backend/auth/storage and provider setup; final schema/permissions review.
- [ ] [TBD] Razorpay merchant onboarding, sandbox/live credentials, webhook configuration and reconciliation testing.
- [ ] [TBD] Confirm Resend/email notification approach and sender domain; direct WhatsApp configuration.
- [ ] [TBD] Confirm hosting project, custom domain, environment separation and backup/monitoring plan.
- [ ] [TBD] Browser/device support matrix, performance test results and business KPI targets.
- [ ] [TBD] Production QA, verified content, owner approval and launch date.
All unverified mockup values (e.g. ₹149, Sector 14 Delhi, example phone and 8 AM–9 PM opening hours) must be replaced with [PLACEHOLDER] in non-production content or removed until confirmed. Do not publish them as real business information.
13. Later — Future Enhancements
Previously discussed candidates excluded from the initial commercial release or deferred until justified:
- Advanced production planning and detailed analytics beyond essential capacity/order controls.
- Expanded employee/staff management, delivery assignments and advanced customer CRM; basic access control and customer management remain initial requirements.
- Automated marketing, WhatsApp API automation and advanced campaign management; direct WhatsApp contact and basic coupons/offers remain initial requirements.
- Wishlist, richer loyalty/repeat-purchase features and subscription bakery boxes (validate demand).
- Real-time GPS delivery tracking and automated route optimization (validate delivery volume).
- Multi-branch operations, nationwide shipping and ERP integrations only if business scope changes.
- Native mobile apps, AI chatbot, AR product previews, multi-vendor marketplace, blockchain loyalty and full WebGL bakery environment were discussed as unnecessary initially; not committed roadmap features.
- Newsletter if approved later, with verified consent and unsubscribe handling. Do not assume workshops or other services from mockup copy.
14. Change Log