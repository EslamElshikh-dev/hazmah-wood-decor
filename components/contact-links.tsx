import type { ReactNode } from "react";
import { business, whatsappUrl } from "../lib/site";
import type { Service } from "../lib/services";

type ContactLinkProps = {
  kind: "whatsapp" | "phone" | "map";
  placement: string;
  service?: Pick<Service, "name" | "slug">;
  className?: string;
  ariaLabel?: string;
  request?: string;
  children: ReactNode;
};

export function ContactLink({ kind, placement, service, className, ariaLabel, request, children }: ContactLinkProps) {
  const target = {
    whatsapp: { href: whatsappUrl(service?.name, request), event: "whatsapp_click" },
    phone: { href: "tel:" + business.internationalPhone, event: "phone_click" },
    map: { href: business.mapsUrl, event: "map_click" },
  }[kind];

  return (
    <a className={className} href={target.href} aria-label={ariaLabel} data-contact-action={target.event}
      data-placement={placement} data-service={service?.slug}
      target={kind === "phone" ? undefined : "_blank"}
      rel={kind === "phone" ? undefined : "noopener noreferrer"}>
      {children}
    </a>
  );
}

export function ContactActions({ placement, service }: Pick<ContactLinkProps, "placement" | "service">) {
  return (
    <div className="actions">
      <ContactLink kind="whatsapp" placement={placement} service={service} className="button button--primary">
        اطلب عرض سعر عبر واتساب
      </ContactLink>
      <ContactLink kind="phone" placement={placement} service={service} className="button button--outline">
        اتصل بالورشة
      </ContactLink>
    </div>
  );
}
