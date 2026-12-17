# Decisions

Approved, lasting rules that code cannot show. Check new public copy, links and images against them. Ask the owner before reversing one. Security decisions live in `SECURITY.md`.

## Public content (approved 2026-12-16)

- **Clark Spine:** no outbound link; the practice has not approved the deployed site. Screenshots must not show the practice phone, address, doctor portrait or chat avatar.
- **Project years:** omitted for Fork & Flower and Clark Spine until the owner confirms them.
- **Local technology support** (PC builds, repairs) is not offered on the site or in the contact form's interest options.
- **Fork & Flower testimonial:** the client approved public use of her name, business name, testimonial and the project. Use only the approved excerpt in `data/testimonials.ts`, verbatim. Never publish her email.
- **Domain:** sisa.dev. Public email is hello@sisa.dev.

## Services and pricing (approved 2026-12-17)

- **Offers:** One-Page Website from $600 and Business Website from $1,500 (typically five to eight pages, depending on scope); Site Care is optional, from $75/month. Change prices only with the owner's approval.
- **Launch fixes:** for 30 days after launch, defects in the original build are fixed at no charge, with or without Site Care.
- **Ownership:** the client's domain, hosting and service accounts are in the client's name; the code is theirs once the project is paid in full.
- **Revisions:** no numbered revision limits and no "unlimited revisions" promise. Larger changes are agreed, with any cost or time, before work starts.

## Open launch blockers

- Confirm hello@sisa.dev and security@sisa.dev receive mail (sisa.dev MX points to Google). Set `NEXT_PUBLIC_SITE_URL` to the sisa.dev URL in production.
