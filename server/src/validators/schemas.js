import { z } from 'zod';

export const projectSchema = z.object({
  title: z.string().min(1).max(120),
  italicPart: z.string().max(120).optional().default(''),
  description: z.string().max(500).optional().default(''),
  tech: z.string().max(200).optional().default(''),
  year: z.string().max(20).optional().default(''),
  href: z.string().url().optional().or(z.literal('')).optional(),
  order: z.number().int().optional().default(0),
  featured: z.boolean().optional().default(true),
});

export const experienceSchema = z.object({
  role: z.string().min(1).max(120),
  company: z.string().min(1).max(120),
  location: z.string().max(120).optional().default(''),
  year: z.string().max(40).optional().default(''),
  order: z.number().int().optional().default(0),
});

export const stackSchema = z.object({
  title: z.string().min(1).max(120),
  italicPart: z.string().max(120).optional().default(''),
  description: z.string().max(400).optional().default(''),
  tags: z.array(z.string()).default([]),
  order: z.number().int().optional().default(0),
});

export const testimonialSchema = z.object({
  quote: z.string().min(1).max(1000),
  name: z.string().min(1).max(120),
  role: z.string().max(200).optional().default(''),
  initials: z.string().max(4).optional().default(''),
  order: z.number().int().optional().default(0),
});

export const scanMetricSchema = z.object({
  value: z.number(),
  displaySuffix: z.string().max(20).optional().default(''),
  label: z.string().min(1).max(120),
  description: z.string().max(400).optional().default(''),
  order: z.number().int().optional().default(0),
});

export const nowItemSchema = z.object({
  text: z.string().min(1).max(300),
  meta: z.string().max(80).optional().default(''),
  order: z.number().int().optional().default(0),
});

export const tickerItemSchema = z.object({
  text: z.string().min(1).max(120),
  style: z.enum(['default', 'serif', 'outline', 'accent']).default('default'),
  sup: z.string().max(40).optional().default(''),
  order: z.number().int().optional().default(0),
});

export const contactMessageSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  message: z.string().min(1).max(5000),
  subject: z.string().max(200).optional().default(''),
});

const str = (max) => z.string().max(max).optional().default('');
const numOrStr = z.union([z.string(), z.number()]).optional().default(0);

// Everything on the site that isn't a collection item lives here.
export const profileSchema = z.object({
  // Identity
  name: z.string().min(1).max(120),
  role: str(120),
  tagline: str(300),
  bio: str(1000),
  location: str(120),
  timezone: str(80),
  availability: str(120).transform((v) => v || 'Available'),
  establishedYear: numOrStr,

  // Photo (Firebase Storage)
  photoUrl: str(500),
  photoPath: str(200),

  // Contact
  email: z.string().email().or(z.literal('')).optional().default(''),
  github: str(300),
  linkedin: str(300),
  readcv: str(300),
  githubLabel: str(80),
  linkedinLabel: str(80),
  readcvLabel: str(80),
  readcvKey: str(40), // label key like "Read.cv" / "Twitter" / "Personal"

  // Current role
  currentRole: str(200),
  currentCompany: str(200),
  yearsExperience: numOrStr,
  shipped: numOrStr,

  // Hero copy
  heroTagBefore: str(40),
  heroTagAfter: str(40),
  heroScrollHint: str(120),

  // Nav
  navWorkLabel: str(40),
  navExperienceLabel: str(40),
  navStackLabel: str(40),
  navContactLabel: str(40),

  // Section copy — scan
  scanTitle: str(120),

  // Section copy — work
  workEyebrow: str(120),
  workTitleBefore: str(120),
  workTitleItalic: str(40),
  workTitleAfter: str(120),
  workSubtitle: str(400),

  // Section copy — now
  nowEyebrow: str(120),
  nowTitleBefore: str(120),
  nowTitleItalic: str(40),
  nowTitleAfter: str(120),
  nowBlurb: str(400),
  nowTitle: str(200),
  nowSub: str(200),

  // Section copy — experience
  experienceEyebrow: str(120),
  experienceTitleBefore: str(120),
  experienceTitleItalic: str(40),
  experienceTitleAfter: str(120),
  experienceSubtitle: str(400),

  // Section copy — stack
  stackEyebrow: str(120),
  stackTitleBefore: str(120),
  stackTitleItalic: str(40),
  stackTitleAfter: str(120),
  stackSubtitle: str(400),

  // Section copy — testimonial + contact
  testimonialEyebrow: str(120),
  contactEyebrow: str(120),
  contactCtaBefore: str(80),
  contactCtaItalic: str(80),
  contactCtaAfter: str(40),

  // Footer
  footerTagline: str(200),
  footerVersion: str(120),
});
