export const siteConfig = {
  brandName: "Suvvada",
  name: "Ashok Kumar Suvvada",
  shortName: "Ashok",
  domainLabel: "ashok.dev",
  role: "Full-Stack Engineer",
  url: "https://ashok.dev",
  title: "Suvvada — Ashok Kumar Suvvada, Full-Stack Engineer",
  description:
    "Personal site and engineering studio of Ashok Kumar Suvvada. Full-stack web applications, API integrations, and dependable websites built end to end.",
  availability: {
    available: true,
    label: "Open for freelance projects & collaborations",
  },
  location: "India · Working worldwide",
  /**
   * Replace with your verified business email and LinkedIn profile before going live.
   */
  email: "hello@ashok.dev",
  socials: {
    github: "https://github.com/ashokadvait",
    linkedin: "https://linkedin.com/in/your-linkedin-username",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as const,
} as const;
