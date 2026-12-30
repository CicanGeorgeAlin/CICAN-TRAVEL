# Stage 95 — Marrakech visitor-information audit

Date: 30 December 2026  
Repository: `CicanGeorgeAlin/CICAN-TRAVEL`  
Scope: targeted freshness review of the Marrakech destination guide, focusing on official garden access and airport/city transport.

## Verified source findings

- The official Jardin Majorelle website states that tickets can only be purchased online through its official ticketing channel.
- Its current visitor notice lists the garden as open daily from 08:00 to 17:30, last entry 17:00, and says the garden and museums are accessible to disabled visitors. These are time-sensitive operating details and should be rechecked before a trip.
- The official Visit Marrakech transport page lists airport bus 19 at 30 MAD per journey, every 20 minutes from 06:00 to 21:30.
- The same page lists airport-to-centre taxi fares at 70 MAD daytime and 100 MAD nighttime, and ordinary Marrakech Mobilité city-bus journeys at 4 MAD.
- The airport bus fare is distinct from the ordinary city-bus fare; the page's summary panel also shows the 4 MAD city fare, so the guide now explains the distinction explicitly.

## Changes made

- Updated the Jardin Majorelle card with the official online-only ticketing rule, published opening hours, last entry and accessibility statement.
- Updated the airport transfer section with the official published bus timetable/fare and taxi fare bands, plus a clear warning to reconfirm live details.
- Kept the claims tied to the official destination sources; did not add unsupported rail schedules, exact journey times, or unsupported accessibility claims for the medina.
- No imagery, affiliate links, layout, or itinerary structure was changed.

## Evidence and limits

- Jardin Majorelle official visitor information: https://www.jardinmajorelle.com/en/
- Visit Marrakech official transport information: https://visitmarrakech.com/en/transport
- This is a focused guide update, not a complete audit of every monument, route, or visitor facility in Marrakech.
- Browser/device rendering and real-world operator conditions have not been independently tested.

## Status

- Source update committed to `destinations/marrakech/index.html`.
- GitHub Actions source validation and Pages deployment must be checked after the commit.
- Overall website readiness remains **67%**; this focused factual update does not close the wider legal, image-rights, indexing, accessibility and browser-testing gates.
- Next milestone: Stage 96 — continue destination-by-destination claim and source verification, beginning with the next outstanding guide identified by the destination freshness register.
