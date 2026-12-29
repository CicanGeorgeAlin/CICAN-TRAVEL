# External Link and Reference Hygiene Audit

Status: source-level audit only. This document does not claim that external websites were reachable or that their content remains current.

## Scope

Reviewed all 16 public HTML pages in the repository:
- Homepage and destination directory.
- Twelve destination guides.
- Affiliate disclosure and privacy notice.

## Results

- [x] External anchor links use HTTPS; no plain-HTTP anchor destinations were found.
- [x] No placeholder `href="#"` or `javascript:` anchor links were found.
- [x] No external links using `target="_blank"` were missing `rel="noopener"`.
- [x] The destination guides contain external references to visitor information, transport operators, attractions and other relevant official resources.
- [x] Privacy notice external references were checked for HTTPS scheme.
- [x] No partner affiliate tracking links were added by this audit.

## Limitations

This check inspected source markup only. It did not issue HTTP requests to external destinations and therefore cannot confirm:
- HTTP status, redirects, DNS or current availability;
- whether a page has moved or its content is still accurate;
- whether an external resource's images or text may be reused;
- whether all external providers' privacy or cookie practices are accurately described.

External reference links should be reviewed periodically. Before publication of time-sensitive travel details, check the relevant operator or official authority directly.

## Affiliate boundary

Viator and Trip.com remain inactive until account-specific tracking URLs and current programme terms are verified. When links are activated, preserve partner parameters, label referrals clearly and mark affiliate anchors with `rel="sponsored"` (and appropriate safe link attributes if opening a new tab).
