# Portfolio frontend

## Development

Run `npm install`, then `npm run dev`. Use `npm test` for HTTP regression tests
and `npm run build` for the production bundle.

## Loading and performance

- Routes are lazy-loaded inside the persistent layout, with an accessible loading
  indicator while their code downloads.
- Each page tracks its own API request. Case-study loading stays inside the dialog,
  and contact submission uses the disabled "Sending..." button.
- Page requests are cancelled on navigation or when a case study closes. There is
  no global loader flag or artificial response delay.
- Large page images use resized WebP assets; project previews retain native lazy loading.
  The already-small contact illustration stays PNG because WebP increased its size.
  After updating the original PNG assets, run `npm run optimize:images` and commit
  the generated WebP files. Original PNGs are retained for regeneration.
