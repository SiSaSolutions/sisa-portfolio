# SiSa portfolio

[Visit the portfolio](https://sisa-portfolio-seven.vercel.app)

I built this site with Next.js, React and TypeScript to show how I work with local businesses. The case studies follow two projects, an event inquiry form for Fork & Flower Designs and a bilingual patient website for Clark Spine.

## Explore the code

- [Case study content](data/projects.ts) supplies the project descriptions and images for the homepage and individual project pages.
- The [contact endpoint](app/api/contact/route.ts) checks the origin and size of each request, applies [rate limits](lib/rate-limit.ts) and [validates the form](lib/validation.ts) before delivery.
- The [Playwright capture script](scripts/capture-work.mjs) waits for fonts and images to load and crops screenshots to specific sections of each client site. Its header lists the sites and local servers needed to run it.

## Run locally

Use Node.js 20.9 or later and npm. Run these commands from the repository root on a fresh checkout.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open [localhost:3000](http://localhost:3000). You can browse the site without delivery credentials.

## Configure the contact form

Set at least one delivery channel in `.env.local` to receive submissions. Use a test inbox or channel during development.

| Channel | Variables |
| --- | --- |
| Resend | `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` |
| Slack | `SLACK_WEBHOOK_URL` |

For shared rate limits across server instances, set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Otherwise each instance tracks requests in memory.

Keep credentials out of Git and never prefix secrets with `NEXT_PUBLIC_`. See the [environment template](.env.example) and [security notes](SECURITY.md) for configuration details.

## Test and deploy

Run `npm run lint`, `npm test` and `npm run build` before deploying. Use `npm start` to preview the production build locally.

On Vercel, set `NEXT_PUBLIC_SITE_URL` to the canonical site URL and configure delivery credentials in the deployment environment.
