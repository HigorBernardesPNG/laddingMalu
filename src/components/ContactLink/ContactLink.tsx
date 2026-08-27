import type { ReactNode } from "react";

import WhatsAppIcon from "@/assets/icons/whatsapp.svg";

type ContactLinkProps = {
  children: ReactNode;
  className: string;
  href: string;
  external?: boolean;
};

export function ContactLink({
  children,
  className,
  href,
  external = false,
}: ContactLinkProps) {
  return (
    <a
      className={className}
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : undefined)}
    >
      <WhatsAppIcon aria-hidden="true" focusable="false" />
      {children}
    </a>
  );
}
