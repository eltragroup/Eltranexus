# WordPress Admin Guide for ELTRA Solutions

This project loads ELTRA solution data from a WordPress custom post type (CPT) named `eltra-solutions`.
If that CPT is not present or has no entries, the site falls back to the built-in defaults in `src/lib/eltra-data.ts`.

## Required CPT setup

- Post type slug: `eltra-solutions`
- REST base: `eltra-solutions`
- Public REST API enabled
- Each solution post should have:
  - `slug` (WordPress post slug)
  - `title` (used as the solution name)

## Supported WP fields

The site reads overrides from either:
- ACF fields under `acf`
- native post meta under `meta`

### Field names

- `code`
  - string
  - example: `01`
- `category`
  - string
  - example: `Procurement & Supply Solutions`
- `tagline`
  - string
  - example: `Procurement & Supply Solutions`
- `description`
  - string
  - example: `Delivering reliable business equipment, supplies and procurement solutions through professional sourcing and supply management.`
- `features`
  - text array
  - can be stored as a multiline textarea or comma-separated values
  - example:
    - `ICT Equipment Supply`
    - `Office Equipment`
    - `Enterprise Supplies`
- `industries`
  - text array
  - can be stored as a multiline textarea or comma-separated values
  - example:
    - `Government`
    - `NGOs`
    - `Education`
- `cta`
  - string
  - example: `Request Procurement Support`
- `accent`
  - string, one of: `red`, `gold`, `navy`
  - example: `red`

## How the site maps fields

The app loads the solution post and merges these values into the page model:
- `title.rendered` → `name`
- `acf.*` or `meta.*` → all supported fields
- `slug` → solution slug

If a remote post has the same slug as a built-in solution, it overrides that built-in entry. If the slug is new, it is added as an extra solution.

## Example WordPress solution entry

- Post title: `ELTRA Procure`
- Post slug: `eltra-procure`
- ACF / meta fields:
  - `code`: `01`
  - `category`: `Procurement & Supply Solutions`
  - `tagline`: `Procurement & Supply Solutions`
  - `description`: `Delivering reliable business equipment, supplies and procurement solutions through professional sourcing and supply management.`
  - `features`: `ICT Equipment Supply\nOffice Equipment\nEnterprise Supplies\nCorporate Procurement\nContract Supply\nEquipment Leasing`
  - `industries`: `Government\nNGOs\nEducation\nHealthcare\nCorporate Organizations`
  - `cta`: `Request Procurement Support`
  - `accent`: `red`

## Notes for editors

- Use the WordPress post slug to control the solution URL: `/solutions/<slug>`.
- Use the post title as the solution name if `name` is not explicitly provided.
- Use `features` and `industries` as newline-separated or comma-separated lists.
- If `accent` is not set, the site defaults to `red`.
- If the CPT is not available, the site still works with the bundled `src/lib/eltra-data.ts` defaults.

## WordPress connection settings

If your WordPress site is not `https://eltragroup.com`, set environment variables:
- `WORDPRESS_BASE_URL` = WordPress origin
- `WORDPRESS_API_KEY` = bearer token, raw Authorization header value, or `username:application-password`
- or set `WORDPRESS_USERNAME` and `WORDPRESS_PASSWORD` for Basic auth

Example:
```bash
WORDPRESS_BASE_URL=https://cms.example.com
WORDPRESS_API_KEY=your-token-or-user:app-password
```
