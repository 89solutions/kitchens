# D.S Bathrooms and Kitchens website

A static website with no dependencies. Node 20 or later builds it into `dist/`, which any web host can serve.

```
npm start          # build, then serve at http://localhost:4173
npm test           # build, then check SEO, links, headings, contrast and prices
npm run build      # build into dist/
npm run preview    # build into preview/, to open without a server
```

Upload the contents of `dist/` to a domain, a subdomain or a subfolder. Links are relative, so all three work. The exception is `404.html`, which uses links from the domain root because a server can show it at any address.

## Before launch

Everything about the business is in `site.config.mjs`. Values marked SAMPLE are invented. While `launched` is `false`, every page shows a draft notice and tells Google not to index it. The build refuses `launched: true` until these are set:

1. `url`, `phone`, `phoneIntl`, `email`, and the street and postcode in `address`.
2. `pricing`. The figures are based on public UK averages (Checkatrade, Which? and MyJobQuote, 2026). Replace them with your own ranges, then set `pricesAreSample: false`.
3. `formEndpoint`, the address that receives quote requests. While it is empty, the form writes an email in the visitor's own mail app.

The build cannot check these, so read them too:

- `hours` and `areas`.
- The service pages in `src/services.mjs`, `src/days.mjs` and `src/pages.mjs`. They describe how the company works (home visit, written quote, waste removal, trades included).
- The privacy notice in `src/pages.mjs`, including how long enquiries are kept.
- `reviews` and `credentials`. These sections stay hidden until filled in. Add real ones only.

After launch, add the site to Google Search Console, submit `/sitemap.xml`, and use the same name, address and phone number on the Google Business Profile.

## Where things are

| Path | What it holds |
| --- | --- |
| `site.config.mjs` | Business details and prices |
| `src/pages.mjs`, `services.mjs`, `guides.mjs`, `days.mjs` | Page content |
| `src/layout.mjs` | Header, footer, metadata and structured data |
| `src/art.mjs`, `palette.mjs` | Illustrated rooms and their colours |
| `assets/` | Styles, browser code, fonts and icons |
| `scripts/images.mjs` | Redraws the social image and icons (needs Playwright) |

When you edit content, update the date in `src/guides.mjs`, which feeds the sitemap. Fonts are Gabarito and Figtree, under the SIL Open Font License.
