# Ticket Booking App Design Guidelines 2026

## Design Philosophy

The design system should enhance the booking journey without distracting users from the primary goal:

**Discover → Select → Book → Pay → Receive Ticket**

Every visual improvement must support speed, trust, and clarity.

---

# 1. Color System

## 60-30-10 Rule

### Primary (60%)

Used for backgrounds and large surfaces.

* Neutral White #FFFFFF
* Soft Gray #F7F8FA
* Surface Gray #F3F4F6

### Secondary (30%)

Used for cards, sections, containers.

* Dark Navy #111827
* Charcoal #1F2937
* Medium Gray #6B7280

### Accent (10%)

Used only for actions and highlights.

Examples:

* Electric Purple #7C3AED
* Neon Blue #2563EB
* Event Orange #F97316

### Status Colors

Success

* #22C55E

Warning

* #F59E0B

Error

* #EF4444

Info

* #3B82F6

### Avoid

❌ Multiple bright colors

❌ Gradient backgrounds everywhere

❌ Different button colors on every screen

❌ Colored cards competing with CTA buttons

---

# 2. Card Design

Cards should feel lightweight and scannable.

## Event Card

Contains:

* Event Poster
* Event Name
* Venue
* Date & Time
* Starting Price
* Favorite Icon

### Improvements

2024 Style

* Hard shadows
* Heavy borders

2026 Style

* Soft shadow
* 16-20px radius
* Minimal border
* Better spacing

### Card Example

[Poster]

Music Festival 2026

📍 Ahmedabad
🕒 12 July • 7:00 PM

Starting ₹499

---

## Featured Event Card

Use larger image ratio.

Include:

* Trending Badge
* Limited Seats Badge
* Countdown Timer

Example:

🔥 Trending

Summer Music Fest

2 Days Left

Book Now →

---

## Ticket Card

After purchase:

* QR Code
* Seat Number
* Ticket Status
* Venue Map Access

---

# 3. Component Guidelines

## Buttons

### Primary Button

Use for:

* Book Now
* Continue
* Pay Now

Style

* Height 52-56px
* Radius 14-16px
* Full width on mobile

### Secondary Button

Use for:

* Save
* Add Reminder

### Ghost Button

Use for:

* Cancel
* Skip

---

## Search Bar

Include:

* Search icon
* Voice search
* Clear button

Placeholder:

Search events, artists, venues...

---

## Filters

Use bottom sheet.

Avoid long dropdown menus.

Examples:

* Date
* Price
* Category
* Location

---

## Chips

Examples:

🎵 Music

🎭 Comedy

🏏 Sports

🎬 Movies

🎤 Concert

Use for quick filtering.

---

# 4. Icon Guidelines

## Icon Style

Recommended:

* Rounded
* 2px stroke
* Consistent size

Use libraries:

* Lucide
* Material Symbols
* Phosphor

---

## Common Icons

Home

Search

Tickets

Favorites

Notifications

Profile

Location

Calendar

Share

Payment

QR Code

Download Ticket

Navigation

---

## Avoid

❌ Mixing filled and outlined icons

❌ Different stroke weights

❌ More than 24px navigation icons

---

# 5. Animation Guidelines

Animation should support interaction.

Not decoration.

---

## Page Transition

Duration:
200-300ms

Use:

* Fade
* Slide Up

Avoid:

❌ Zoom effects

❌ Long loading animations

---

## Button Feedback

On Tap:

Scale
100% → 96%

Duration:
100ms

---

## Card Hover/Tap

Lift card slightly.

Scale:
1.00 → 1.02

---

## Ticket Reveal Animation

When booking succeeds:

QR code expands smoothly.

Ticket slides from bottom.

Duration:
400-500ms

Creates delight without delaying users.

---

## Skeleton Loading

Instead of spinners.

Examples:

* Event Cards
* Search Results
* Venue Details

---

# 6. Navigation Guidelines

## Bottom Navigation

Maximum:

5 Tabs

Recommended:

🏠 Home

🔍 Discover

🎫 Tickets

🔔 Activity

👤 Profile

---

## Floating CTA

Use only when necessary.

Examples:

* Scan Ticket
* Quick Book

Avoid clutter.

---

# 7. Modern 2026 UI Patterns

## Glass Effect (Use Carefully)

Good For:

* Event Hero Section
* Ticket Preview

Avoid throughout app.

---

## Dynamic Event Posters

Poster adapts:

* Time of day
* Event category
* User preference

---

## Smart Recommendations

Examples:

Because you attended:

* Coldplay
* Arijit Singh

You may like:

* Imagine Dragons

---

## AI Assisted Search

Example:

User types:

"Music events this weekend under ₹1000"

Direct results appear.

---

# 8. Ticket Screen Improvements

Current Industry Problem

Users cannot quickly find important information.

### Priority Layout

1. QR Code
2. Event Name
3. Date & Time
4. Venue
5. Seat
6. Entry Rules
7. Share Ticket

Everything else remains secondary.

---

# 9. Spacing System

Use 8pt Grid.

4px
8px
12px
16px
24px
32px
40px
48px

Avoid random spacing values.

---

# 10. Typography

### Heading

32px
Bold

### Section Title

24px
Semibold

### Card Title

18px
Semibold

### Body

16px
Regular

### Caption

14px
Regular

### Label

12px
Medium

---

# 2026 Design Checklist

✓ Clean neutral background

✓ Single accent color

✓ Large touch targets

✓ Soft shadows

✓ Rounded cards

✓ Skeleton loading

✓ Smart search

✓ Micro interactions

✓ QR-first ticket design

✓ Consistent icon system

✓ Minimal animations

✓ Booking flow under 4 steps

✓ Accessibility compliant

✓ Design improvements never interrupt the booking journey
