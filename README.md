# Hack Club Guides

The guide directory has moved to [Hack Club Workshops](https://workshops.hackclub.com/).

Keep this deployment running for old links. [Next.js](next.config.ts) redirects the directory and individual guide links to Workshops. It no longer needs Airtable credentials.

The old `/api/guides` endpoint redirects to [the Workshops catalog](https://workshops.hackclub.com/api/v1/guides.json). If you use the API, read the `guides` array from the response object and use `url` for each guide’s address.
