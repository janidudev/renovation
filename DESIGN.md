# Forma Living Renovations

This fictional Sydney studio is a JaniduDev portfolio demonstration. The homepage leads to five detailed services, seven concepts, eight guides, ten regional pages and separate planning and enquiry routes. Search indexing is disabled. Concept projects and finish studies are illustrative. Coverage is a sample list.

## Type selection

I compared [Source Serif 4](https://github.com/google/fonts/blob/main/ofl/sourceserif4/METADATA.pb) and [Newsreader](https://productiontype.com/font/newsreader) for the editorial headings. Both offer optical sizing. Newsreader’s lower-case shapes and italic give the two-line hero a softer rhythm over timber and stone. I chose a moderate weight for the long service names and reduced tracking compression.

For navigation and paragraphs I compared [Manrope](https://github.com/google/fonts/blob/main/ofl/manrope/FONTLOG.txt) with [DM Sans](https://github.com/google/fonts/blob/main/ofl/dmsans/DESCRIPTION.en_us.html). DM Sans supports optical sizing and was designed for smaller text. It works across compact menu labels, figures and the 17px body text. Both selected fonts are served locally. Service paragraphs use a 64ch maximum and generous leading, drawing on the [US Web Design System guidance](https://designsystem.digital.gov/components/typography/).

## Enquiries

The default preview keeps personal details and optional files in memory. Planning choices persist in session storage. No business receives a preview. The sample wizard can print the final brief.

For a real implementation, configure SITE_URL, FORMA_ENABLE_DELIVERY=true, FORMA_QUOTE_URL, FORMA_QUOTE_TOKEN, CACHE_NAMESPACE and the existing Upstash Redis settings in the deployment environment, with demo mode off. Rebuild after configuration. Confirm business contact details, approved privacy terms, pricing, coverage and credentials before launch.

The HTTPS receiving system must accept an authenticated multipart POST with a JSON brief and up to five files totalling 4 MB. It must enforce Idempotency-Key, reject changed payloads for a reused ID, scan and store files privately, persist the enquiry and queue staff notifications before returning a successful HTTP status with JSON containing accepted set to true and the matching id. Unacknowledged submissions display an error. No live receiver was supplied. The starter /api/enquiries endpoint is separate and does not handle these briefs.

Run npm run performance:audit and npm run performance:verify after changes. Use a clean demo copy for npm test.
