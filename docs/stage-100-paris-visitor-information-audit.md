# Stage 100 — Paris visitor-information audit

Date: 30 December 2026  
Repository: `CicanGeorgeAlin/CICAN-TRAVEL`  
Scope: targeted official-source review of Eiffel Tower ticket-date rules and access, Louvre admission/opening hours, Musée d'Orsay visitor arrangements, Île-de-France 2026/2027 transport fares and airport rail tickets.

## Official sources checked

- Eiffel Tower rates and opening times: https://www.toureiffel.paris/en/rates-opening-times
- Louvre hours, admission and tickets: https://www.louvre.fr/en/visit/hours-admission/tickets-and-prices
- Musée d'Orsay visitor information: https://www.musee-orsay.fr/en/visit
- Île-de-France Mobilités 2026 fare table and 2027 changes: https://www.iledefrance-mobilites.fr/en/tarifs-titre-de-transport-en-commun-2026
- Île-de-France Mobilités airport ticket: https://www.iledefrance-mobilites.fr/en/titres-et-tarifs/detail/ticket-paris-region-aeroports
- Île-de-France Mobilités airport connections: https://www.iledefrance-mobilites.fr/en/acceder-aux-aeroports-franciliens-
- RATP Metro-Train-RER ticket information: https://www.ratp.fr/en/titres-et-tarifs/ticket-metro-train-rer

## Findings and changes

### Eiffel Tower
- The official site warns that new 2027 individual fares apply to visits from 11 January 2027; visitors must use the price table matching their actual visit date.
- Summit and stair routes are not suitable for some visitors with limited mobility.
- The guide now directs visitors to the official date-specific price table and warns against relying on outdated ticket prices or unofficial sellers.

### Louvre
- Closed Tuesdays. Standard hours: 09:00–18:00 Monday, Thursday, Saturday and Sunday; 09:00–21:00 Wednesday and Friday. Last entry is one hour before closing; holiday exceptions apply.
- Published rates effective 14 January 2026: €22 for EEA citizens/residents and €32 for visitors who are neither EEA citizens nor residents.
- Under-18s and eligible EEA citizens/residents under 26 qualify for free admission under the published conditions. Time-slot booking is recommended, including for free-admission visitors.
- The Louvre warns about fraudulent mirror ticket websites; the guide now points to the official ticket and admission page.

### Musée d'Orsay
- The guide retains the existing notice that reception-area renovations are scheduled from March 2026 until summer 2028.
- Added a reminder that the museum is normally closed Mondays and has late opening Thursdays; visitors should check the live calendar and access arrangements.

### Paris public transport fares
- 2026 full-fare Metro-Train-RER single ticket: €2.55; Bus-Tram single ticket: €2.05. These are separate products.
- The published 2027 Metro-Train-RER single fare from 1 January 2027 is €2.60.
- The guide now explicitly distinguishes the rail/metro product from the bus/tram ticket and flags the New Year fare change.

### Airport connections
- The Paris Region <> Airports ticket is €14 full fare (€7 reduced) for eligible rail journeys to/from CDG via RER B or Orly via Metro line 14 or Orlyval.
- It is a distinct product from ordinary Metro-Train-RER tickets and does not cover journeys including a bus or tram.
- The guide now explains the CDG and Orly rail connections and the dedicated airport ticket.

## Limits and remaining work

- This is a focused partial review, not certification of every Paris attraction, neighbourhood, claim, route or itinerary detail.
- No live journey, booking transaction, physical visit, browser/device rendering, screen-reader test or on-site accessibility test was performed.
- Fares, opening hours, engineering works and access arrangements can change; travellers should reconfirm with the linked official operators before departure.
- Notre-Dame/Sainte-Chapelle access, Montmartre access, detailed accessibility across stations and venues, airport bus options, live disruption handling, complete link checks and the full two-day itinerary remain to be checked.
- No image assets, affiliate links, layout or visual design were changed.

## Status

- Paris guide source updated in `destinations/paris/index.html`.
- Source validation and GitHub Pages deployment must be checked after the final documentation commit.
- Overall website readiness remains **67%**. This update closes only selected factual gaps; legal/commercial readiness, image rights, complete destination verification, Search Console verification and browser/device testing remain open.
- Next milestone: Stage 101 — continue with Rome, prioritising official attraction access, transport/payment, airport connections, visitor safety, accessibility and itinerary claims. Treat this as a targeted review, not full guide certification.
