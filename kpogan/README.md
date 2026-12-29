# Kpogan villa site

The site remains a static GitHub Pages page. GitHub Pages uses Jekyll to assemble `index.html` from Liquid includes; no client-side component framework or local build step is required.

## File layout

- `index.html` contains the document shell and the ordered include list.
- `../_includes/kpogan/` contains the reusable page sections: header, hero, video tour, amenities, calendar/admin, booking calculator, contacts, footer, sticky booking bar, and toast. Jekyll requires includes to be under the repository-root `_includes/` directory.
- `assets/css/kpogan.css` contains page-specific CSS.
- `assets/js/tailwind-config.js` configures the Tailwind CDN theme.
- `assets/js/kpogan.js` contains page behavior, translations, booking calculations, and calendar integration.
- `calendar-config.js` contains the public Supabase browser configuration. Never put a service-role or secret key here.
- `supabase/migrations/` contains the database setup and access-control migrations.

To change a section’s markup, edit its matching include. Keep the include order in `index.html` so scripts can find the page elements after they load. The empty YAML front matter at the top of `index.html` is required for Jekyll to process the includes.
