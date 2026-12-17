# Decisions

Approved, lasting rules that code cannot show. Check new public copy, links and images against them. Ask the owner before reversing one. Security decisions live in `SECURITY.md`.

## Public content (approved 2026-12-16)

- **Clark Spine:** no outbound link; the practice has not approved the deployed site. Screenshots must not show the practice phone, address, doctor portrait or chat avatar.
- **Project years:** omitted for Fork & Flower and Clark Spine until the owner confirms them.
- **Local technology support** (PC builds, repairs) is not offered on the site or in the contact form's interest options.
- **Fork & Flower testimonial:** the client approved public use of her name, business name, testimonial and the project. Use only the approved excerpt in `data/testimonials.ts`, verbatim. Never publish her email.
- **Domain:** sisa.dev. Public email is hello@sisa.dev.

## Open launch blockers

- Confirm hello@sisa.dev and security@sisa.dev receive mail (sisa.dev MX points to Google). Set `NEXT_PUBLIC_SITE_URL` to the sisa.dev URL in production.
