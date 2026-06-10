# Brit Vibe — Figma Make Master Prompt
**Event & Ticketing Mobile App · Customer App · 29 Screens · 6 Flows · Dark + Light Theme**

---

## ROLE & GOAL

You are designing the complete, production-ready UI for **Brit Vibe**, a premium event-discovery and ticketing mobile app. Generate **all 29 screens across 6 flows, in exact flow order, with every listed state and variant**. Do not skip, merge, rename, or reorder any screen. Do not invent screens outside this scope. Every screen must connect logically to the next so the user journey is never broken.

This output will be used to **cross-check an existing approved design file**, so consistency, completeness, and token fidelity matter more than creative deviation.

---

## PRODUCT CONTEXT

- **Product:** Brit Vibe — discover and book concerts, cinema, club nights, and student events in your city.
- **Platform:** Native-quality mobile app (iOS + Android). Base frame **390 × 844** (iPhone 14/15). Must adapt cleanly to small (360 × 800) and large (430 × 932) phones. Respect safe areas: 44pt status bar, 34pt home indicator.
- **Target market:** **United States.** All content must be US-localized:
  - Currency: **USD ($45, $65, $120)** — never £ or ₹
  - Cities: New York, Los Angeles, Chicago, Austin, Miami
  - Venues: Madison Square Garden, The Forum, Red Rocks, Brooklyn Steel
  - Phone format: +1 (555) 123-4567 · Dates: Sat, Jun 15 · 7:00 PM
  - Payment: Apple Pay and Google Pay are first-class citizens, card entry secondary
  - Tax line: "Sales tax" (not GST/VAT)
- **Reference apps (study these patterns, US user expectations):**
  - **BookMyShow** — category-first browsing, seat-map booking, ticket lock timer, QR ticket wallet
  - **Ticketmaster / AXS** — tiered ticket pricing, fee transparency, transfer-safe QR codes
  - **SeatGeek / StubHub** — interactive seat maps, deal-score clarity, clean checkout
  - **Dice** — premium minimal dark aesthetic, waiting-list UX, anti-tout QR
  - **Eventbrite** — discovery feed, interest-based personalization
  - **Fandango** — cinema showtimes and seat-picking conventions
  Borrow the *patterns* users already know from these apps; the *visual identity* must be Brit Vibe's own.

---

## DESIGN SYSTEM (USE EXACTLY — DO NOT SUBSTITUTE)

**System decision:** A custom token-driven design system ("Brit Vibe DS") built on **Material Design 3 token architecture** (semantic color roles, state layers, elevation tiers) combined with **Apple HIG ergonomics** (44pt touch targets, native sheets, SF-style navigation transitions). Rationale: M3 gives the most robust dark/light dual-theme token model; HIG gives the premium native feel US users expect; a custom brand layer on top prevents a generic template look. All values below are the single source of truth.

### Color Tokens — Dark Theme (default)
| Token | Hex | Role |
|---|---|---|
| `--color-primary` | #6C63FF | Primary CTAs, active states, links |
| `--color-primary-hover` | #5A52E0 | Hover |
| `--color-primary-pressed` | #4840C2 | Pressed |
| `--color-secondary` | #FF6B9D | Secondary actions, featured badges |
| `--color-success` | #22C55E | Valid QR, confirmations |
| `--color-warning` | #F59E0B | Lock timer, urgency |
| `--color-error` | #EF4444 | Failed payment, invalid QR |
| `--color-info` | #3B82F6 | Entry flow, info banners |
| `--color-bg-primary` | #0D0D15 | App background |
| `--color-bg-card` | #111116 | Cards, surfaces |
| `--color-bg-elevated` | #1E1E2A | Inputs, elevated surfaces |
| `--color-border` | #333340 | Borders, dividers |
| `--color-text-primary` | #FFFFFF | Primary text |
| `--color-text-secondary` | #8C8C9A | Secondary text |
| `--color-text-disabled` | #555560 | Disabled/placeholder |

### Color Tokens — Light Theme (derive every screen in both themes)
| Token | Hex |
|---|---|
| `--color-bg-primary` | #FAFAFC |
| `--color-bg-card` | #FFFFFF |
| `--color-bg-elevated` | #F1F1F5 |
| `--color-border` | #E2E2EA |
| `--color-text-primary` | #0D0D15 |
| `--color-text-secondary` | #6E6E82 |
| `--color-text-disabled` | #9C9CAD |

Brand + semantic colors (primary/secondary/success/warning/error/info) stay identical across themes; verify each passes contrast on light surfaces (darken primary to #5A52E0 for body-size text on white if needed).

### Color Signal Map (non-negotiable semantics)
- **Blue #3B82F6** → Entry flow accent, navigation, info
- **Purple #6C63FF** → Brand, primary CTAs, Home/Discovery accent
- **Amber #F59E0B** → Booking flow accent, lock timer, urgency
- **Green #22C55E** → Payment success, valid QR, Post-Purchase accent
- **Red #EF4444** → Errors, failed payment, expired/duplicate QR
- **Pink #FF6B9D** → Featured highlights, secondary accent

### Typography — Inter (weights 400/500/600/700/800)
| Token | Spec | Use |
|---|---|---|
| display-lg | 48/56 · 800 · −0.5px | Splash, hero |
| display-md | 36/44 · 700 | Section heroes |
| display-sm | 28/36 · 600 | Page titles |
| h1 | 24/32 · 700 | Screen headings |
| h2 | 20/28 · 700 | Card headings |
| h3 | 18/26 · 600 | Section headers |
| h4 | 16/24 · 600 | Card titles |
| body-lg | 16/24 · 400 | Main body |
| body-md | 14/22 · 400 | Secondary body |
| body-sm | 12/18 · 400 | Captions, meta |
| label-lg | 14/20 · 500 | Buttons, form labels |
| label-md | 12/18 · 500 | Chips, tags |
| label-sm | 10/16 · 600 · +2% | Overlines |

### Spacing (8pt grid) & Radius
- Spacing: 4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64
- Radius: xs 4 · sm 8 · md 12 · lg 16 · xl 24 · full 999
- Screen padding: 20px horizontal. Cards: 12–16px inner padding.

---

## COMPONENT LIBRARY (build first, reuse everywhere — never one-off restyle)

Every component must exist with **all states** and be used consistently across screens:

1. **Buttons:** Primary (52h, radius-lg, primary fill) · Secondary (pink) · Ghost (border-only) · Destructive · states: default / hover +10% / pressed scale 0.97 / disabled 40% / loading spinner
2. **Inputs:** Text field (48h, radius-md, bg-elevated) · states: default / focus (2px primary border) / filled / error (red border + helper text) / disabled · Search field (pill, leading icon) · OTP boxes (6 × 44×52)
3. **Cards:** Event card (thumbnail 56×52 + title/meta/price) · Featured card (hero image + gradient overlay + badge) · Ticket card (state-colored border) · Category cards (Concerts/Cinema/Clubbing/Student, tinted 12%)
4. **Navigation:** Bottom nav (64h, 4 tabs: Home/Search/Tickets/Profile, active = flow accent + dot) · App bar (back chip 32×32 + title + action) · Category tabs · Filter chips (All/Today/Weekend/Free)
5. **Feedback:** Success toast (status dot, auto-dismiss 3s) · Error alert (red 10% fill + border) · Lock timer banner (amber, countdown) · Modal · Snackbar
6. **QR states (critical):** Valid (green border + ✓) · Used/Scanned (grey) · Expired (red ✗) · Duplicate (amber !)
7. **System states (componentized, not separate screens):** skeleton loading, empty state (illustration + headline + CTA), inline error, network error

---

## SCREEN MANIFEST — DESIGN ALL 29, IN THIS EXACT ORDER

### Flow 01 · Entry (7 screens · accent BLUE #3B82F6)
| # | Screen | Required states | Variants |
|---|---|---|---|
| 01 | Splash Screen | Default · Loading | First launch · Return user |
| 02 | Onboarding | Slides 1–3 · Skip | New user · Guest preview |
| 03 | Mobile OTP / Login | Enter number · OTP sent · Verifying · Error · Resend | Phone · Social (Apple/Google) |
| 04 | Guest Entry | Default · Browsing limited | Guest mode · Sign-up prompt |
| 05 | Profile Setup | Empty · Filling · Complete · Error | New account · Edit |
| 06 | Interest Selection | Unselected · Selected · Min met (2+) · Saving | Onboarding · Settings edit |
| 07 | Device Verification | Pending · Verified · Failed | New device · Re-verify |

Flow logic: Splash → Onboarding → OTP (or Guest Entry branch) → Profile Setup → Interest Selection → Device Verification → Home.

### Flow 02 · Home Experience (5 screens · accent PURPLE #6C63FF)
| # | Screen | States | Variants |
|---|---|---|---|
| 08 | Home Feed | Loading · Loaded · Empty · Error | Logged in · Guest |
| 09 | Location Selector | Detecting · Manual select · Confirmed | Auto-detect · City picker (US cities) |
| 10 | Featured Events | Loading · Loaded · Empty | Banner carousel · Grid |
| 11 | Trending Events | Loading · Loaded · Empty | Horizontal scroll · List |
| 12 | Category Browse + Search/Filter | Default · Filter applied · Active search · No results | Concerts · Cinema · Clubbing · Student |

### Flow 03 · Event Discovery (5 screens · accent PURPLE)
| # | Screen | States | Variants |
|---|---|---|---|
| 13 | Event List | Loading · Grid · List · Empty | Featured · Trending · Nearby · Category |
| 14 | Event Detail | Loading · Loaded · Sold out · Ongoing | Concert · Cinema · Club night |
| 15 | Artist Info | Default · Expanded bio | Performer · Director/Host |
| 16 | Venue · Maps · Timing | Default · Map expanded · Directions | Indoor · Outdoor |
| 17 | Poster · Media · T&C | Media gallery · T&C expanded | Image gallery · Video |

Event Detail is the hub: tabs/links route to 15, 16, 17; sticky "Book Tickets · From $45" CTA routes to Flow 04.

### Flow 04 · Booking (4 screens · accent AMBER #F59E0B) — priority flow
| # | Screen | States | Variants |
|---|---|---|---|
| 18 | Ticket Type Selection | Default · Selected · Sold-out tier | VIP $120 · Regular $65 · Mid $45 · GA $28 |
| 19 | Seat / Auto Assignment | Map loading · Picking · Auto-assigned · Unavailable | Manual seat map · Auto-assign toggle |
| 20 | Order Summary + Tax & Fees | Default · Fees expanded · Coupon applied · Price updated | Single · Multi-ticket (sales tax + platform fee lines) |
| 21 | Checkout + Ticket Lock Timer | Active · Warning ≤2 min · Expired · Processing · Success · Failed | Review & pay · Lock-expired modal |

Lock timer is the highest-anxiety moment: large countdown, amber fill, pulse animation under 2 min, expiry modal releases seats.

### Flow 05 · Payment (4 screens · accent PURPLE → GREEN on success)
| # | Screen | States | Variants |
|---|---|---|---|
| 22 | Payment Method Selection | Default · Selected | Card · Apple Pay · Google Pay |
| 23 | Card Entry | Empty · Filling · Valid · Error · Saved | New card · Saved card |
| 24 | Apple Pay / Google Pay Sheet | Loading · Confirmed · Declined | Apple Pay · Google Pay (native-style sheets) |
| 25 | Payment Result | Success · Failed · Pending | Success + confetti · Failure + retry · Bank pending |

### Flow 06 · Post-Purchase & Profile (4 screens · accent GREEN #22C55E)
| # | Screen | States | Variants |
|---|---|---|---|
| 26 | QR Ticket | Valid · Used · Expired · Duplicate warning | Single · Multi-ticket wallet |
| 27 | PDF Ticket | Generating · Ready · Download · Share | Download · Share sheet |
| 28 | Booking History | Loading · Populated · Empty | Upcoming · Past · Cancelled tabs |
| 29 | Reviews & Ratings | Write · Submitted · Read-only | Post-event prompt · View others |

**Out of scope — do not design:** Settings, Promo/Discount code screen, Refund/Cancel, 3DS/Payment Processing spinner screen, Organizer Dashboard, Staff Scanner App.

---

## VISUAL DIRECTION

- **Feeling: premium + minimal.** Generous negative space, restrained palette (dark surfaces + one accent per flow), refined hierarchy, no decoration without purpose. Think Dice's polish with BookMyShow's functional density.
- **Both themes:** deliver every screen in **dark (default) and light**, driven purely by token swap — no per-screen color improvisation.
- **Imagery:** event photography in cards/heroes with subtle bottom gradient overlays for text legibility; never place text on raw images.
- **Depth:** elevation via surface tone shifts and soft shadows (y4 blur 16 @8% dark / @6% light) — no heavy drop shadows.

## MICRO-INTERACTIONS & ANIMATED SVG (specify on relevant screens)

- **Splash:** logo wordmark draws in via animated SVG stroke (800ms ease-out), accent dot pops with spring.
- **Onboarding:** animated SVG illustrations per slide, parallax on swipe, dot indicator morph.
- **OTP:** boxes fill with 60ms stagger; error shake 300ms.
- **Interest Selection:** chips spring-scale (1 → 1.05 → 1) + checkmark SVG path-draw on select.
- **Home Feed:** skeleton shimmer; cards stagger-fade-up 40ms apart on load; pull-to-refresh with animated SVG spinner.
- **Seat map:** seat select pulse; selected seat color morph 150ms.
- **Lock timer:** SVG circular countdown ring depleting in real time; under 2 min ring turns amber and pulses 800ms loop.
- **Payment success:** animated SVG checkmark path-draw (400ms) + confetti burst; haptic-success note.
- **QR Valid:** subtle breathing glow on green border (2s loop) signalling live/scannable.
- **Buttons:** pressed scale 0.97 @100ms; standard durations 200ms ease-out (micro) / 300ms ease-in-out (transitions).
- **Reduced motion:** every animation must define a prefers-reduced-motion fallback (fade only).

## ACCESSIBILITY (WCAG 2.1 AA — enforce on every screen)

- Text contrast ≥ 4.5:1 (3:1 for ≥18px bold); verify amber and pink usage on both themes.
- Touch targets ≥ 44×44pt; min 8px between adjacent targets.
- Never color-only signaling: QR/timer/error states pair color with icon + label.
- Visible focus states; logical traversal order; labels on all icon-only controls.
- Dynamic-type tolerant layouts (text containers hug, no clipped truncation at +1 step).
- Timer screens: countdown also announced textually ("1:45 remaining — seats released if timer expires").

## RESPONSIVE & APP-STANDARD RULES

- Auto Layout everywhere; columns stretch, thumbnails fixed; lists/grids reflow 360 → 430 widths.
- Sticky bottom CTAs sit above home indicator (34pt inset); bottom nav on root screens only (08, 12, 13, 26, 28).
- Native conventions: iOS-style sheets for payment, system share sheet for PDF ticket, OS-level map embed for venue.
- Real content only — no lorem ipsum; realistic US event names, artists, prices, seat labels (Row C · Seat 5), order IDs (BV-2026-00847).

---

## DELIVERY & QUALITY GATES (self-check before finishing)

1. ☐ All **29 screens** present, numbered 01–29, grouped by flow, in order — none missing, none extra
2. ☐ Every listed **state and variant** represented per screen
3. ☐ **Dark + light** versions of every screen, token-driven
4. ☐ Flow accents correct: 01 blue · 02–03 purple · 04 amber · 05 purple→green · 06 green
5. ☐ Components reused from the library — zero one-off styles
6. ☐ All currency in **USD**, all locations/format US
7. ☐ WCAG AA contrast + 44pt targets verified
8. ☐ Micro-interaction/animated-SVG behavior annotated where specified
9. ☐ Navigation continuity: every screen's primary CTA leads to the correct next screen in the manifest