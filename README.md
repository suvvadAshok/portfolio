# ashok.dev — Personal Developer Portfolio & Freelance Lead Generation Site

Personal portfolio and freelance enquiry website for **Ashok Kumar**, built with Next.js App Router, TypeScript, Tailwind CSS, React Hook Form, Zod, and Resend.

## Tech Stack

- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling & UI:** Tailwind CSS + shadcn/ui-style primitives + Lucide React + restrained Framer Motion
- **Forms & Validation:** React Hook Form + Zod (shared client & server validation)
- **Email Delivery:** Resend (`POST /api/contact`)
- **Hosting:** Vercel

## Routes

- `/` — Homepage (Hero, Tech Stack, Featured Projects, Services Preview, Why Work With Me, Contact CTA)
- `/about` — About, Career Journey, Technical Expertise, Work Experience, Philosophy, Personal Interests
- `/projects` — Filterable Projects Directory (`All`, `Frontend`, `Full Stack`, `SaaS`, `Business Websites`)
- `/projects/[slug]` — Individual Case Study pages
- `/services` — Service Packages (Landing Page from ₹8,000, Business Website from ₹15,000, Frontend App from ₹20,000) & Monthly Maintenance
- `/contact` — Validated Project Enquiry Form with spam protection & rate limiting
- `/privacy-policy` — Privacy Policy
- `/sitemap.xml` & `/robots.txt` — Generated automatically via Next.js Metadata Route handlers

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env.local` and fill in your Resend credentials:

   ```bash
   cp .env.example .env.local
   ```

   Required variables:
   - `RESEND_API_KEY` — Your Resend API key
   - `CONTACT_FROM_EMAIL` — Verified sender address in Resend (e.g. `"Ashok Kumar <noreply@ashok.dev>"`)
   - `CONTACT_TO_EMAIL` — Your business email address where enquiries should arrive

3. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Customizing Your Content Before Going Live

All editable site content is centralized in `src/data/`:

- `src/data/site.ts` — Contact email, GitHub/LinkedIn/X URLs, and availability badge
- `src/data/about.ts` — Your verified career journey, work experience, and personal interests
- `src/data/projects.ts` — Replace the marked sample placeholder projects (`isPlaceholder: true`) with your real projects and screenshots in `public/images/projects/`
- `src/data/services.ts` — Adjust starting prices (`startingPriceINR`), deliverables, and maintenance pricing

## Verification

```bash
npm run lint
npm run build
```

## Production Deployment (GitHub + Vercel)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in Vercel Project Settings → Environment Variables.
4. Connect `ashok.dev` in Vercel Domains and verify DNS + HTTPS.
5. Submit `https://ashok.dev/sitemap.xml` in Google Search Console.
6. Send a test enquiry from `/contact` to verify both owner notification and prospect acknowledgement emails.
