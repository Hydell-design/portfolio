# Vacation Options Table — Redesign Brief for Claude Code

## Context
This is a portfolio case study: redesigning an existing travel-agent booking tool (a Softvoyage/Monarc-style B2B platform). The deliverable is a **static React mockup with realistic mock data** — not a functional backend, but it should *feel* real (filters visually respond, sorting reorders visible rows, etc., all client-side against mock data).

## What this screen is
A search-results page travel agents use after submitting a vacation search (destination, dates, party size, star rating, budget). It lists matching hotel packages so the agent can compare options and pick one for their client, live, often while on the phone with them.

**Primary job to be done:** compare several options side-by-side for a client, fast.

## Language & locale
Mockup should be in **English** (broader portfolio audience), even though the reference screenshot is French/Quebec-market. Adapt labels accordingly (e.g. "New search," "Refine results," "All-inclusive," "Sort by: Total price").

## Current design (see reference screenshot)
- Dark navy left sidebar: agent profile, nav menu, then a "Refine results" filter panel (map thumbnail, departure date radio list with prices, duration checkboxes, tour operator checkboxes, more below the fold)
- Top summary box: search recap (origin/destination, dates, trip length, pax/rooms, applied options) + reset button
- Two tabs: "Date demandée" vs "Dates flexibles"
- Results count + pagination + a sort dropdown (top right)
- Each result is a **two-tier card**:
  - **Tier 1 (hotel summary):** photo thumbnail, hotel name (link), star rating, "Monarc" internal ranking (e.g. #39/125), location + guide link, review score/count, small unlabeled amenity icons (family-friendly, wifi, adults-only 18+, LGBT-friendly, beach access, eco/green, etc.), a "recently booked X ago" badge on some
  - **Tier 2 (room sub-table):** one row = cheapest room found, columns are: room name/type, board type (e.g. "Tout Inclus"), free-checked-bag flag, nights, tour operator code, outbound/return dates, flight numbers, departure/arrival times, baggage icon, price before tax, taxes, total, **group total** (total × pax from earlier filter step), two booking-platform buttons (e.g. "Revnet" / "WEB")
  - A "voir tous les X résultats" link expands to show more room options for that hotel
- Visual issues: everything is roughly the same visual weight, small dense type, unlabeled icons, orange/navy dated palette, no clear scan path from price → total → book action, group total (the number that actually matters to the client) is buried at the end of a long row

## App shell (header + sidebar)
This screen includes full app chrome, styled per the design system:
- **Top header bar** (full width, dark — `neutral-900` or `brand-900`): brand logo top-left (placeholder logo/wordmark), right-aligned utility nav — "Open a new page" (with a "NEW" badge), "Future travel credit," "Support," "Language" dropdown, "Log out." Icons from Lucide, text in `neutral-50`/white, matches the reference screenshot's structure but restyled with the new palette/type.
- **Left sidebar** (below the header, dark, same tone as header): agent profile block at top, then the nav menu (Dashboard, Search, Flights, Flights+Hotel, Cruises, Circuits, Hotels, Cars, Activities, Insurance, Travel Guide, Reservations, etc.) — keep the structure from the reference, restyled. Below/within it, or as a separate panel in the main content area, the **filter panel** ("Refine results") described below.
- Main content area (white/`neutral-50` background) holds: breadcrumb ("← New search"), search summary recap, tabs, results count/sort, and the result cards.

## What to keep
- The two-tier structure: hotel summary card → expandable room-options table underneath
- All existing data fields — nothing gets cut, just reorganized and visually cleaned up
- The full app shell: top header + left sidebar nav, both restyled to the design system
- The filter panel concept (refine by date, duration, tour operator, star rating, amenities, etc.)
- The internal ranking badge (e.g. "#39/125"), redesigned to fit the new visual hierarchy
- The "recently booked X ago" social-proof badge, shown on a subset of cards

## What to drop
- The promotional ad banner (winter sale / resort ad) at the top of the page — pure clutter, not part of the agent's task

## Pagination
Build **fake pagination** (page numbers, result count like "48 results found," next/previous controls) so it looks and feels real — but only generate mock data for one page's worth of results (~6-8 cards). Other pages don't need real data behind them.

## What to fix
1. **Visual hierarchy** — hotel name, star rating, and price/total should be the dominant visual elements; secondary data (flight times, baggage, board type) should recede
2. **Scannability** — right now every column looks equally important; redesign should let an agent scan 5-6 hotel cards and immediately compare price, stars, and location without reading every cell
3. **Comparison-friendliness** — since the core job is comparing options for a client, consider what makes side-by-side comparison easier (aligned price columns, consistent card heights, clear group-total emphasis since that's the number quoted to the client)
4. **Icon legibility** — amenity icons currently have no labels; needs tooltips or inline labels
5. **Modernize visual language** — move off the navy/orange dated palette to a cleaner SaaS aesthetic, but this is secondary to structure/hierarchy fixes

## Filters (sidebar)
Suggested reasonable set, informed by the current screenshot:
- Departure date (radio list, each showing starting price)
- Trip duration (checkbox list, each showing starting price)
- Tour operator (checkbox list)
- Star rating
- Budget/price range
- Amenities (the icon set: family-friendly, adults-only, LGBT-friendly, beachfront, wifi, eco-certified, etc.)
- Map-based location refine (optional, can be a simplified version)

## Mock data needed
- 6-8 hotel results (one page's worth), Dominican Republic / Caribbean resort theme (consistent with reference), each with:
  - Name, location, star rating, review score/count, 3-6 amenity tags, photo
  - 1 "cheapest room" summary row + 2-4 additional room options (for the expand interaction)
  - Flight details (outbound/return dates, times, flight numbers), nights, baggage inclusion
  - Price before tax, taxes, total, group total (assume 2 adults unless varied for realism)

## Deliverable format
Static React component (single file or small set of components — header/sidebar/content can be split out), mock data as a local array, styled strictly per `design-system-brief.md` (Tailwind tokens + Lucide icons — no invented colors, fonts, or icon sets). This screen is standalone (not connected to the dashboard), but must look like it belongs to the same product by following the same design system.
