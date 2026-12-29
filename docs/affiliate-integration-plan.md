# Affiliate Integration Plan

Status: preparation only — no affiliate links or partner widgets are active.

## Project boundary

CICAN TRAVEL is a worldwide destination discovery and editorial travel-guide website hosted on GitHub Pages. It is not a booking engine. Viator and Trip.com remain separate suppliers. Supplier websites handle booking, payment, availability, cancellations and customer service.

## Viator

Official partner resources reviewed:
- Affiliate links: https://partnerresources.viator.com/travel-content/links/
- Link creation guide: https://partnerresources.viator.com/travel-content/links/create-links/
- Widgets: https://partnerresources.viator.com/travel-content/widgets/
- Widget builder: https://partnerresources.viator.com/travel-content/widgets/builder/
- Affiliate API: https://partnerresources.viator.com/travel-commerce/affiliate/
- API documentation: https://docs.viator.com/partner-api/

Recommended initial method:
1. Generate a destination or product deep link in the approved Viator partner dashboard.
2. Keep the complete URL and every tracking parameter exactly as generated.
3. Add the link only to relevant destination guide sections or experience cards.
4. Add `rel="sponsored"` to affiliate anchors (and safe external-link handling where appropriate).
5. Label the destination clearly as an external Viator booking page.
6. Verify each link and campaign attribution in the partner dashboard before publishing.

Viator's public partner guidance describes a 30-day attribution window for eligible referred bookings. Commission rates and eligibility must be confirmed in the account's current agreement and dashboard; do not hard-code public promotional claims into the site.

Widgets are a possible later enhancement, after testing performance, mobile layout, accessibility, and the exact generated embed code. Do not copy generic or guessed widget code.

## Trip.com

Official partner resources reviewed:
- Affiliate programme: https://www.trip.com/partners/index
- Affiliate tools FAQ: https://www.trip.com/partners/help/faq/tools

Recommended initial method:
1. Generate a tracked link with the approved Trip.com affiliate Link Builder.
2. Use destination/hotel search pages that match the guide's destination and user intent.
3. Preserve the full generated URL and tracking parameters.
4. Add `rel="sponsored"` and clear external-booking labels.
5. Verify the destination, market, currency, tracking attribution and applicable programme terms before publishing.

Trip.com advertises affiliate links and optional tools such as search boxes and banners. Availability and eligibility for the CICAN account must be confirmed in its dashboard. Do not assume API access or a specific commission rate.

## Website placement plan

- Destination directory: no generic affiliate link required.
- Destination guides: one clearly labelled accommodation link area for Trip.com and one experiences area for Viator, only when matching links have been generated and checked.
- Editorial content: links must be contextually relevant to the specific destination or experience.
- Homepage: avoid generic booking claims until live, verified partner links exist.

## Compliance and quality checklist

- Keep the affiliate disclosure accurate and visible before activation.
- Add the operator's legal identity and contact channel to the legal pages before monetisation.
- Confirm the current partner terms, eligible territories, permitted traffic sources, brand bidding restrictions, image/content licences, and disclosure requirements in each account.
- Do not claim live prices, discounts, ratings, availability, or inventory unless supplied through an approved, current partner source and displayed with appropriate context.
- Do not scrape supplier inventory or reuse supplier images/text without permission.
- Do not store booking or payment information.
- Test every affiliate URL, destination match, tracking attribution, mobile layout, keyboard access, and external-link behaviour.
- Record link owner, partner, destination, campaign label, verification date, and status in a future link register.

## Activation gate

No affiliate link, widget, banner, or API integration may be published until:
1. The account is approved and the current terms have been reviewed.
2. The exact tracking URL or embed code has been generated from that account.
3. The destination and tracking have been tested.
4. The affiliate disclosure and operator contact details are complete.

## Current status

- Viator: integration method researched; account-specific tracking URL not supplied/verified here.
- Trip.com: integration method researched; account-specific tracking URL not supplied/verified here.
- Live affiliate monetisation: not activated.
