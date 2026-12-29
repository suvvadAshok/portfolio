import { z } from "zod";

export const PROJECT_TYPES = [
  "Full-Stack Application",
  "Business Website",
  "Landing Page",
  "API Integration",
  "Existing Website Improvements",
  "Other",
] as const;

export const PROJECT_TIMELINES = [
  "As soon as possible",
  "Within 2–4 weeks",
  "Next 1–3 months",
  "Ongoing / part-time support",
  "Just exploring for now",
] as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  businessName: z
    .string()
    .trim()
    .max(120, "Company / Business name must be 120 characters or fewer.")
    .optional()
    .or(z.literal("")),
  projectType: z.enum(PROJECT_TYPES, {
    error: "Please select a project type.",
  }),
  timeline: z.enum(PROJECT_TIMELINES, {
    error: "Please select an expected timeline.",
  }),
  description: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about what you're building.")
    .max(3000, "Project description must be 3,000 characters or fewer."),
  website: z.string().max(0).optional().or(z.literal("")),
  formLoadedAt: z.number().int().positive().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
