# ASHOK.DEV — COMPLETE WEBSITE IMPLEMENTATION SPECIFICATION

## 1. PROJECT OVERVIEW

Project Name: Ashok Personal Portfolio

Domain: https://ashok.dev

Project Type: Personal Developer Portfolio and Freelance Lead Generation Website.

Owner: Ashok Kumar

Target Audience:
- Indian businesses
- International startups
- Founders
- Agencies
- Consultants
- Companies seeking frontend developers

Primary Business Goal:
Generate qualified freelance enquiries and convert visitors into paying clients.

Secondary Goals:
- Establish professional credibility.
- Showcase development expertise.
- Demonstrate real projects.
- Generate international freelance opportunities.

## 2. TECHNOLOGY STACK

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- Framer Motion (use sparingly)
- React Hook Form
- Zod
- Resend for email delivery
- Vercel for hosting
- GitHub for version control

Use compatible stable package versions.

Do not introduce unnecessary backend infrastructure, database, authentication, Redux or complex state management.

## 3. DESIGN SYSTEM

Design Direction: Minimal Professional Light Theme.

Colors:
- Background: #FFFFFF
- Secondary background: #F7F8FA
- Primary text: #171717
- Secondary text: #737373
- Accent: #2563EB
- Border: #E5E7EB

Typography:
Use Geist or Inter.

Design requirements:
- Spacious layout.
- Consistent typography scale.
- Clear visual hierarchy.
- Professional navigation.
- Responsive cards.
- Subtle hover interactions.
- Smooth but restrained transitions.
- Accessible contrast.
- Mobile-first responsive implementation.

Avoid:
- Excessive gradients.
- Excessive glassmorphism.
- Unnecessary animations.
- Generic template appearance.
- Fake statistics.
- Fake testimonials.
- Fake project outcomes.

## 4. REQUIRED ROUTES

Implement:

/
 /about
 /projects
 /projects/[slug]
 /services
 /contact
 /privacy-policy

All routes must have proper metadata, responsive layouts and navigation.

## 5. HOMEPAGE REQUIREMENTS

Sections:
1. Navigation.
2. Hero section.
3. Technology stack.
4. Featured projects.
5. Services preview.
6. Why work with me.
7. Contact CTA.
8. Footer.

Hero heading:
"Building digital experiences that make businesses better."

Hero description:
"I'm Ashok, a Frontend Developer specializing in React, Next.js and TypeScript. I build modern, responsive and high-performance web applications."

CTA buttons:
- View My Work
- Let's Talk

Display an availability label for freelance enquiries.

## 6. ABOUT PAGE

Sections:
- Professional introduction.
- Career journey.
- Technical expertise.
- Work experience.
- Development philosophy.
- Personal interests.
- Contact CTA.

Use accurate professional information supplied by the owner. Do not invent experience or employment achievements.

## 7. PROJECTS PAGE

Create project cards with:
- Project title.
- Description.
- Thumbnail.
- Technologies.
- Category.
- Project detail link.

Support category filters:
- All
- Frontend
- Full Stack
- SaaS
- Business Websites

Create individual dynamic project detail pages.

Project detail sections:
- Overview.
- Problem.
- Solution.
- Technical approach.
- Architecture.
- Screenshots.
- Challenges.
- Outcomes.
- Technologies.
- Next project.

Store project data in a central TypeScript data file.

Use placeholder project data only during development and clearly mark it for replacement. Never publish invented client results.

## 8. SERVICES PAGE

Service categories:

A. Landing Page Development
Starting price: ₹8,000.

B. Business Website Development
Starting price: ₹15,000.

C. Frontend Application Development
Starting price: ₹20,000.

Also present monthly website maintenance as a separate service.

Each service must include:
- Description.
- Deliverables.
- Estimated scope.
- What's included.
- What's excluded.
- Revision policy.
- CTA.

Prices must be configurable through a central data file.

## 9. CONTACT PAGE

Fields:
- Name.
- Email.
- Business name (optional).
- Project type.
- Budget range.
- Project description.

Implement:
- React Hook Form.
- Zod validation.
- Client-side and server-side validation.
- POST /api/contact.
- Resend email integration.
- Rate limiting.
- Spam protection.
- Loading, success and error states.

Send notification email to the owner's configured business email.

Send acknowledgement email to the prospect.

Do not expose email API credentials to the browser.

Use environment variables.

Provide .env.example without real credentials.

## 10. SEO

Implement:
- Next.js Metadata API.
- Unique page titles.
- Unique meta descriptions.
- Canonical URLs.
- Open Graph metadata.
- Twitter metadata.
- sitemap.xml.
- robots.txt.
- Favicon.
- Branded OG image.
- Person structured data.
- ProfessionalService structured data where appropriate.

Prepare the site for Google Search Console.

## 11. PERFORMANCE

Requirements:
- Use Server Components by default.
- Minimize Client Components.
- Optimize images.
- Use responsive image sizes.
- Lazy-load non-critical content.
- Avoid unnecessary JavaScript.
- Optimize fonts.
- Respect prefers-reduced-motion.
- Test mobile and desktop layouts.
- Check Core Web Vitals.

## 12. SECURITY AND RELIABILITY

- Validate all submitted form data.
- Protect the API from spam and abuse.
- Keep all secrets server-side.
- Do not expose private information.
- Add sensible error handling.
- Prevent duplicate form submissions.
- Avoid logging personal form data unnecessarily.

## 13. ACCESSIBILITY

- Semantic HTML.
- Keyboard navigation.
- Accessible form labels.
- Visible focus indicators.
- Appropriate image alt text.
- Proper heading hierarchy.
- Accessible mobile navigation.
- Sufficient color contrast.

## 14. DEPLOYMENT

Use GitHub and Vercel.

Deployment steps:
1. Create repository.
2. Implement website.
3. Run lint and production build.
4. Test all routes.
5. Configure environment variables.
6. Connect repository to Vercel.
7. Configure ashok.dev DNS.
8. Verify HTTPS.
9. Test contact email.
10. Submit sitemap to Google Search Console.

## 15. DEVELOPMENT PHASES

Phase 1: Project initialization and design system.

Phase 2: Navigation and homepage.

Phase 3: About and projects.

Phase 4: Services and pricing.

Phase 5: Contact form and email integration.

Phase 6: SEO, accessibility and performance.

Phase 7: Testing and production deployment.

## 16. ACCEPTANCE CRITERIA

The implementation is complete only when:
- All specified pages work.
- All navigation links work.
- Mobile and desktop layouts are responsive.
- No console errors.
- No broken routes.
- Contact form validates correctly.
- Email delivery works.
- Environment secrets are secure.
- SEO metadata is correct.
- Sitemap and robots.txt work.
- Production build succeeds.
- Website is deployed with HTTPS.

## 17. IMPORTANT AI CODING INSTRUCTIONS

Work phase by phase.

Before implementing each phase:
1. Inspect the existing project.
2. Understand existing architecture.
3. Prepare a short implementation plan.
4. Implement only the current phase.
5. Test the implementation.
6. Fix errors before proceeding.
7. Update README documentation.

Do not generate the entire application in one uncontrolled pass.

Do not create unnecessary files or dependencies.

Do not invent user information, testimonials, project results or professional experience.

Use reusable components and clean TypeScript types.

Prioritize maintainability, performance, accessibility and real-world lead conversion.

Final objective:
Deliver a polished, fast, trustworthy professional portfolio that helps Ashok attract and convert freelance clients in India and internationally.