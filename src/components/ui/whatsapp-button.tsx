import * as React from "react";

import { getWhatsAppLink, type WhatsAppTopic } from "@/config/site";
import { Button, type ButtonProps } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps extends Omit<ButtonProps, "asChild"> {
  /** A preset message topic ("appointment", "bridal"…) or a custom string. */
  topic?: WhatsAppTopic | string;
  showIcon?: boolean;
  children: React.ReactNode;
}

/**
 * Primary enquiry CTA. Opens WhatsApp with a pre-filled message.
 * Used everywhere an "Enquire / Book / Design" action is needed — the
 * site is completely frontend-only (no forms, no email service).
 */
export function WhatsAppButton({
  topic,
  showIcon = true,
  variant = "default",
  className,
  children,
  ...props
}: WhatsAppButtonProps) {
  return (
    <Button asChild variant={variant} className={cn(className)} {...props}>
      <a href={getWhatsAppLink(topic)} target="_blank" rel="noopener noreferrer">
        {showIcon ? <WhatsAppIcon className="size-4" /> : null}
        {children}
      </a>
    </Button>
  );
}
