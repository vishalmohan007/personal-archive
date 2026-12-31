# Personal Archive

A tracker-free static personal website. It is intentionally built as a reviewed summary rather than a browser for personal files.

## Run it locally

From this folder:

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173` in a browser.

## Personalize safely

Edit [`data/public-profile.js`](data/public-profile.js). It supplies every piece of profile content rendered by the page.

Keep it public-safe:

- Include only facts you have reviewed and would be comfortable publishing.
- Do not add source filenames, original document text, ID numbers, addresses, financial information, private grade records, email/phone, GPS/EXIF, or private links.
- Publish academic achievement summaries only when explicitly approved by the owner.
- Keep original documents and photos outside this project. The page deliberately does not load them.

The theme preference is saved only in the current browser's local storage. There are no external fonts, analytics, trackers, or network requests.

## Publishing note

Masking figures is a presentation feature, not access control. If you need genuinely private content, use authentication and access-controlled hosting rather than a publicly deployed static page.
