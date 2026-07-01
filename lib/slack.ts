import {
  BUDGET_RANGES,
  PROJECT_TYPES,
  type ContactInput,
} from "@/lib/validation";

/**
 * Best-effort Slack notification for contact submissions. Never throws — Slack
 * is a side channel; failure is logged but must not surface to the visitor or
 * block the response. Also used to raise an alert when the owner email fails so
 * a lead is never silently lost.
 */

export type SlackNotificationKind = "new_inquiry" | "owner_email_failed";

/** Slack mrkdwn reserves `&`, `<`, `>`; escape so user input can't break it. */
function escapeSlack(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function labelFor(
  options: { value: string; label: string }[],
  value: string,
): string {
  return options.find((o) => o.value === value)?.label ?? value;
}

type SlackBlock =
  | { type: "section"; text?: { type: "mrkdwn"; text: string }; fields?: Array<{ type: "mrkdwn"; text: string }> }
  | { type: "divider" }
  | { type: "context"; elements: Array<{ type: "mrkdwn"; text: string }> };

function buildPayload(
  kind: SlackNotificationKind,
  data: ContactInput,
  reason?: string,
): { text: string; blocks: SlackBlock[] } {
  const isFailure = kind === "owner_email_failed";
  const projectType = labelFor(PROJECT_TYPES, data.projectType);
  const budget = labelFor(BUDGET_RANGES, data.budget);

  const blocks: SlackBlock[] = [
    {
      type: "section",
      text: {
        type: "mrkdwn",
        text: isFailure
          ? `:rotating_light: *Owner email FAILED — follow up manually*\nThe visitor below may have seen an error. Reach out directly.`
          : `:wave: *New project inquiry from ${escapeSlack(data.name)}*`,
      },
    },
    { type: "divider" },
    {
      type: "section",
      fields: [
        { type: "mrkdwn", text: `*Name:*\n${escapeSlack(data.name)}` },
        { type: "mrkdwn", text: `*Email:*\n${escapeSlack(data.email)}` },
        {
          type: "mrkdwn",
          text: `*Business:*\n${escapeSlack(data.organization?.trim() || "—")}`,
        },
        { type: "mrkdwn", text: `*Project type:*\n${escapeSlack(projectType)}` },
        { type: "mrkdwn", text: `*Budget:*\n${escapeSlack(budget)}` },
      ],
    },
    {
      type: "section",
      text: { type: "mrkdwn", text: `*Message:*\n${escapeSlack(data.message)}` },
    },
  ];

  if (isFailure && reason) {
    blocks.push({
      type: "section",
      text: {
        type: "mrkdwn",
        text: `:warning: *Error (server-side only):*\n\`\`\`${escapeSlack(reason).slice(0, 500)}\`\`\``,
      },
    });
  }

  blocks.push({
    type: "context",
    elements: [{ type: "mrkdwn", text: `Submitted: ${new Date().toISOString()}` }],
  });

  const fallback = isFailure
    ? `Owner email failed — ${data.name} (${data.email})`
    : `New project inquiry from ${data.name} (${data.email})`;

  return { text: fallback, blocks };
}

export async function sendSlackContactNotification(
  kind: SlackNotificationKind,
  data: ContactInput,
  reason?: string,
): Promise<void> {
  const webhook = process.env.SLACK_WEBHOOK_URL;
  if (!webhook) {
    console.warn("SLACK_WEBHOOK_URL not configured — Slack notification skipped");
    return;
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildPayload(kind, data, reason)),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error(`Slack notification failed: ${res.status} ${body.slice(0, 300)}`);
      return;
    }
    console.log(`Slack [${kind}] posted`);
  } catch (err) {
    console.error("Slack notification error:", err);
  }
}
