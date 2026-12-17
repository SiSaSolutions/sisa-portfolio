"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/Button";

/** Window event the Contact form listens for to preselect its interest field. */
export const INTEREST_EVENT = "sisa:interest";

type InterestLinkProps = {
  href: string;
  /** One of INTEREST_OPTIONS' values in lib/validation.ts. */
  interest: string;
  variant?: ComponentProps<typeof Button>["variant"];
  size?: ComponentProps<typeof Button>["size"];
  className?: string;
  children: React.ReactNode;
};

/**
 * A link to the contact form that also preselects what the visitor is
 * interested in. Without JavaScript it is a plain link to #contact.
 */
export function InterestLink({ interest, ...props }: InterestLinkProps) {
  return (
    <Button
      {...props}
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent(INTEREST_EVENT, { detail: interest }),
        );
      }}
    />
  );
}
