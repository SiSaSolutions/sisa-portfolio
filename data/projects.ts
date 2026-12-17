import type { Project } from "@/types";

/**
 * Client work — the single source of truth for the homepage Work section and
 * the /work/[slug] case studies.
 *
 * Rules for this file:
 * - Only claims that were verified directly. Each `verified` item records
 *   where it was confirmed (live site, code, or preview build).
 * - No invented outcomes: no booking growth, conversion rates or performance
 *   numbers. Client-reported feedback lives in data/testimonials.ts.
 * - No dates until they are confirmed.
 * - `liveUrl` only when the client has approved sharing the address.
 * - Screenshots must not show private contact details or patient information.
 * - Images are captured from the real client interfaces with
 *   scripts/capture-work.mjs. Each one earns its place: the hero leads, an
 *   optional `feature` is the homepage landscape, and a decision gets a
 *   `figure` only when the image shows that decision. Captions say what the
 *   view demonstrates; `small` holds a separately composed phone crop.
 */
export const projects: Project[] = [
  {
    slug: "fork-and-flower-designs",
    name: "Fork & Flower Designs",
    industry: "Event styling studio · New Jersey",
    status: "Live",
    summary:
      "A warm, editorial website for an event styling studio, with a guided inquiry that gathers what the studio needs to plan an event.",
    goal: "Ashley wanted a website that felt like the heart of her studio: warm, elevated and cohesive. It needed to explain her services clearly and make inquiring feel professional and seamless.",
    liveUrl: "https://forkandflowerdesigns.com",
    images: {
      hero: {
        src: "/images/work/fork-and-flower-home.jpg",
        alt: "Fork & Flower Designs homepage on desktop: the floral Fork & Flower logo above the headline “Floral-Forward Event Styling for Intimate Gatherings”, with Start Your Inquiry and Explore Services buttons.",
        width: 2880,
        height: 1800,
      },
      feature: {
        image: {
          src: "/images/work/fork-and-flower-gallery.jpg",
          alt: "Fork & Flower gallery page: filter tabs for All, Tablescapes, Island Styling and Full Home Experience above Ashley’s photographs of a peach chrysanthemum arrangement, a candlelit buffet of seafood and fruit, and a white-draped table under pendant lights.",
          width: 2496,
          height: 1232,
          small: {
            src: "/images/work/fork-and-flower-gallery-small.jpg",
            width: 1574,
            height: 982,
          },
        },
        caption:
          "The gallery: Ashley’s own buffets and tablescapes, sorted by the kind of gathering a host is planning.",
      },
    },
    decisions: [
      {
        title: "Let her work set the tone",
        decision:
          "A soft blush palette, an elegant serif and Ashley’s own event photography carry the feeling of the studio from the first screen to the gallery.",
        customerNeed:
          "A host can tell within a few seconds whether the style fits the gathering they have in mind.",
      },
      {
        title: "Explain the offer before asking for anything",
        decision:
          "Services, packages and a five-step How It Works page, from the first inquiry through day-of setup and breakdown, each have a page of their own.",
        customerNeed:
          "Clients know what is included and what happens next before they reach out.",
        figure: {
          image: {
            src: "/images/work/fork-and-flower-services-tablescaping.jpg",
            alt: "Fork & Flower services page: a photograph of a long dining table with urns of roses, tapered candles and a blush linen runner, beside “01 Tablescaping Styling” and its description.",
            width: 2048,
            height: 818,
            small: {
              src: "/images/work/fork-and-flower-services-small.jpg",
              width: 780,
              height: 1178,
            },
          },
          caption:
            "On the services page, each offer sits beside a photograph of the setup it produces, beginning with Tablescaping Styling.",
        },
      },
      {
        title: "An inquiry that does the first consultation’s homework",
        decision:
          "A guided form asks for the date, start time, event type, guest count, services, packages and design preferences, and confirms booking terms before it is sent.",
        customerNeed:
          "Clients share everything in one step, and Ashley can reply with specifics instead of follow-up questions.",
        figure: {
          layout: "detail",
          image: {
            src: "/images/work/fork-and-flower-inquiry-options.jpg",
            alt: "Fork & Flower inquiry form on a phone: “What services are you interested in?” with Tablescape Styling and Island / Buffet Styling, then “What packages are you considering?” with seven packages from The Petite Table to The Full Home Experience.",
            width: 608,
            height: 956,
          },
          caption:
            "The inquiry on a phone: clients choose services and packages from short checklists, at least one of each.",
        },
      },
    ],
    verified: [
      {
        text: "Live with About, How It Works, Services, Packages, Gallery and Event Inquiry pages",
        source: "Live site",
      },
      {
        text: "Inquiry fields are checked in the browser and again on the server",
        source: "Code",
      },
      {
        text: "Each inquiry is emailed to the studio; a branded client confirmation email is built in",
        source: "Code",
      },
      {
        text: "Spam protection with Cloudflare Turnstile and a hidden honeypot field",
        source: "Code",
      },
      {
        text: "Layouts reviewed at phone and desktop widths",
        source: "Live site",
      },
    ],
    services: [
      "Design direction and page structure",
      "Responsive build",
      "Guided inquiry form and email delivery",
      "Launch, domain and hosting setup",
      "Written handoff guide",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Resend", "Vercel"],
  },
  {
    slug: "clark-spine",
    name: "Clark Spine",
    industry: "Chiropractic practice",
    status: "In development",
    summary:
      "A bilingual website for a chiropractic practice, built so new patients can recognize their situation and understand how to take the first step.",
    goal: "Help people in pain understand what the practice treats, with auto-accident care as its primary focus, and what a first visit involves, in English or Spanish.",
    images: {
      hero: {
        src: "/images/work/clark-spine-home.jpg",
        alt: "Clark Spine homepage: the Clark Spine and Pain Relief header, an “Accepting new patients · Clark, NJ” label, the headline “Relief for Auto Accident & Spine Pain”, Schedule an Appointment and Auto Accident Care buttons, and a navy band listing 35+ years of experience, established in 1991, Palmer College of Chiropractic and NJ license MCO-3710.",
        width: 2880,
        height: 1802,
        small: {
          src: "/images/work/clark-spine-home-small.jpg",
          width: 780,
          height: 1916,
        },
      },
    },
    decisions: [
      {
        title: "Conditions in plain language",
        decision:
          "Services are organized by what patients feel, such as back pain, neck pain and sciatica, and auto-accident care has a page of its own.",
        customerNeed:
          "Someone in pain can find their situation without knowing the clinical term.",
      },
      {
        title: "English and Spanish from the start",
        decision:
          "Every page is built in English and Spanish, with a language switch in the header.",
        customerNeed:
          "Spanish-speaking patients get the same information without relying on a translation tool.",
        figure: {
          image: {
            src: "/images/work/clark-spine-patient-center-es.jpg",
            alt: "Clark Spine Patient Center in Spanish: ES selected in the header’s language switch, the page title “Prepárese para su visita”, and two steps, “Programe una cita” and “Complete sus formularios para pacientes”, each with its own button.",
            width: 2560,
            height: 1976,
            small: {
              src: "/images/work/clark-spine-patient-center-es-phone.jpg",
              width: 780,
              height: 1714,
            },
          },
          caption:
            "The Patient Center in Spanish. The header’s EN/ES switch keeps visitors on the same page, here the two steps to prepare for a first visit.",
        },
      },
      {
        title: "A clear path to the first visit",
        decision:
          "A short four-step overview explains what happens from scheduling through the care plan.",
        customerNeed: "New patients know what to expect before they call.",
      },
    ],
    verified: [
      {
        text: "English and Spanish versions of each page",
        source: "Code",
      },
      {
        text: "Dedicated pages for services, auto-accident care, the patient center and contact",
        source: "Code",
      },
      {
        text: "Contact form validated on the server, with spam protection and rate limiting",
        source: "Code",
      },
      {
        text: "Responsive layouts reviewed on the preview build at phone and desktop widths",
        source: "Preview build",
      },
    ],
    services: [
      "Information architecture",
      "Bilingual content structure",
      "Responsive build",
      "Contact form and email delivery",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
