/**
 * Services section copy around the two website offers in data/packages.ts.
 * Commitments here (30-day fixes, ownership once paid in full, Site Care
 * starting price) were approved by the owner on 2026-12-17. Detailed terms
 * belong in each project's proposal, not on the site.
 */
export const servicesHeading = {
  eyebrow: "Services & pricing",
  title: "Custom websites, with clear starting points.",
  description:
    "Every site is designed and built for your business, not adapted from a template. Prices below are starting points for typical projects. Your written proposal confirms the scope and price before any work begins.",
} as const;

/**
 * What every website comes with, told as rows like About's "how I work", so
 * the package cards don't repeat it.
 */
export const assurances = {
  title: "What you can count on",
  included: {
    title: "Included with every website",
    body: "A custom design that looks right on phones and computers, a contact form that sends inquiries straight to your inbox, and the basics that help people find you on Google. I also connect your domain, set up simple visitor stats, test everything before launch and give you a plain-English guide to how it all works.",
  },
  ownership: {
    title: "Your website is yours",
    body: "Your domain, hosting and other accounts are set up in your name, and once the project is paid in full, the code is yours too. You’re never locked in: you can keep working with me or take it to any developer you like. Hosting and other services bill you directly.",
  },
  afterLaunch: {
    title: "After launch",
    body: "If anything I built isn’t working right in the first 30 days, I’ll fix it for free. After that, you can add Site Care for ongoing help, or contact me whenever something comes up and I’ll give you a quote.",
  },
} as const;

/**
 * Optional add-on chosen alongside either website, or later. Shown as its own
 * row under the offers, not as a third tier: a website never requires it.
 */
export const siteCare = {
  label: "Optional add-on",
  name: "Site Care",
  interest: "site-care",
  priceLabel: "from $75",
  cadence: "/month",
  body: "Ongoing care after launch: monitoring, software updates, hosting and domain oversight, and small content changes when you need them. Add it when you start your project or anytime after. It’s never required.",
  ctaLabel: "Ask about Site Care",
} as const;

/** Only questions the rest of the page doesn't already answer. */
export const faqs = {
  title: "Common questions",
  description: "Something else on your mind? Ask me directly. I’m happy to help.",
  items: [
    {
      question: "What do I need to provide?",
      answer:
        "Your business details, your logo if you have one, photos, and what you want visitors to know. I help shape and edit the wording, so it doesn’t need to be polished. If something is missing, we’ll work out what’s needed together.",
    },
    {
      question: "Are there costs besides the website?",
      answer:
        "Usually a few: your domain name, hosting, and business email if you want an address at your own domain. Each provider bills you directly. I’ll explain what each one is for and what it costs before you sign up for anything.",
    },
    {
      question: "How long does a website take?",
      answer:
        "It depends on the size of the site and how quickly content and feedback come together. Your proposal includes an estimated timeline, and I’ll keep you updated as we go.",
    },
    {
      question: "Do I have to pay monthly?",
      answer:
        "No. The website is a one-time project fee, and fixes to the original build are covered for 30 days after launch. Site Care is optional. Your hosting and domain providers may charge their own fees.",
    },
  ],
} as const;
