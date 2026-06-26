# Cleveland Bathroom Pros Website

Premium local lead-generation website for Cleveland Bathroom Pros, built with Next.js App Router, TypeScript, and Tailwind CSS.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4

## Key Features

- Premium remodeling brand design with mobile-first responsive layout
- Reusable components for header, footer, hero, cards, FAQ, gallery, CTA, templates, and form
- SEO-focused architecture with unique metadata for all core pages
- Structured data support for:
	- LocalBusiness schema
	- Service schema
	- FAQ schema
	- Breadcrumb schema
- Dynamic, static-generated content pages for:
	- Services (13 pages)
	- Service areas (17 pages)
	- Blog posts (10 pages)
- Built-in sitemap.xml and robots.txt routes

## Routes

- `/` Home
- `/services` Service index
- `/services/[slug]` Service detail pages
- `/service-areas` Service area index
- `/service-areas/[slug]` Location pages
- `/gallery` Gallery
- `/blog` Blog index
- `/blog/[slug]` Blog posts
- `/about` About
- `/contact` Contact
- `/free-estimate` Free estimate form
- `/privacy-policy` Privacy policy placeholder
- `/terms` Terms placeholder

## Form Fields

The estimate/contact form includes:

- Name
- Phone
- Email
- City
- Project Type
- Estimated Budget
- Project Details
- Preferred Contact Method

## Development

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

## Notes

- Gallery and testimonial content currently include clearly marked placeholders.
- Replace placeholder legal pages and connect forms to CRM/email automation before launch.
