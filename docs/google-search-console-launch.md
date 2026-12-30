# CICAN TRAVEL — Google Search Console launch guide

Last reviewed: 30 December 2026

## Verified site details

- Public site: https://cicangeorgealin.github.io/CICAN-TRAVEL/
- Recommended Search Console property: URL-prefix property
  `https://cicangeorgealin.github.io/CICAN-TRAVEL/`
- Sitemap: https://cicangeorgealin.github.io/CICAN-TRAVEL/sitemap.xml
- robots.txt: https://cicangeorgealin.github.io/CICAN-TRAVEL/robots.txt
- Current sitemap source contains 16 unique page URLs.
- Live homepage, sitemap and robots.txt each returned HTTP 200 from a GitHub Actions runner in successful validation run `52731484036`.
- Current homepage source does not contain a `google-site-verification` meta tag.

## 1. Add or select the correct property

1. Open Google Search Console: https://search.google.com/search-console/
2. Sign in using the Google account that should own CICAN TRAVEL.
3. Add a property if it is not already present.
4. Choose **URL prefix**, not Domain, and enter exactly:
   `https://cicangeorgealin.github.io/CICAN-TRAVEL/`
5. If this exact property already exists, select it instead of creating a duplicate.

A URL-prefix property is appropriate because this is a GitHub Pages project path, not a custom domain with DNS records controlled by the project owner.

## 2. Verify ownership with the HTML tag

1. In Search Console's ownership verification options, choose **HTML tag**.
2. Copy the complete meta tag Google provides. It will look similar to:
   `<meta name="google-site-verification" content="UNIQUE_GOOGLE_TOKEN" />`
3. Keep the token exactly as Google supplied it. Do not invent, edit, or share it publicly.
4. Add the complete tag inside the `<head>` element of the repository's root `index.html`.
5. Commit and deploy the change through GitHub Pages.
6. Confirm the live homepage source contains the exact meta tag.
7. Return to Search Console and click **Verify**.
8. Keep the verification tag in place after verification; Google may periodically check it.

**Do not add a placeholder token.** The current repository homepage has no verification tag. The exact tag must come from the user's signed-in Search Console wizard before code can be changed.

Google's official ownership guide: https://support.google.com/webmasters/answer/9008080

## 3. Submit the sitemap

After ownership is verified:

1. Select the CICAN TRAVEL URL-prefix property.
2. Open **Sitemaps** in the left navigation.
3. In **Add a new sitemap**, enter:
   `sitemap.xml`
4. Click **Submit**.
5. Revisit the report and confirm the status becomes **Success**. If it reports an error, open the report details and investigate the exact error.

Google's official Sitemaps report guide: https://support.google.com/webmasters/answer/7451001

## 4. First URL inspections

Use URL Inspection for these representative URLs:

- Homepage: https://cicangeorgealin.github.io/CICAN-TRAVEL/
- Destination directory: https://cicangeorgealin.github.io/CICAN-TRAVEL/destinations/
- Dublin guide: https://cicangeorgealin.github.io/CICAN-TRAVEL/destinations/dublin/
- Paris guide: https://cicangeorgealin.github.io/CICAN-TRAVEL/destinations/paris/

For each URL, review:
- Page fetch
- Indexing allowed?
- User-declared canonical
- Google-selected canonical
- Last crawl and indexing status

Use **Test Live URL** for current fetch/indexability checks. If a page is eligible and not yet indexed, use **Request indexing** for selected priority pages. A request is not a guarantee of indexing or ranking.

Google's URL Inspection guide: https://support.google.com/webmasters/answer/12482179

## 5. What counts as complete

Do not mark this milestone complete until there is evidence of each:

- [ ] Correct URL-prefix property selected.
- [ ] Ownership verification succeeds in Search Console.
- [ ] Sitemap submitted to the same property.
- [ ] Sitemaps report shows successful processing, with no unresolved sitemap-level errors.
- [ ] Representative URL inspections reviewed and any actionable problems recorded.
- [ ] Indexing is checked later in the Page indexing report.

**Important:** Sitemap submission is a discovery signal, not a guarantee that every URL will be crawled, indexed, or rank. Search Console data can take time to appear.
