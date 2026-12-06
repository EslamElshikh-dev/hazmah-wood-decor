import type { GoogleAdsConfiguration } from "./google-ads.ts";

type ContactAction = "phone_click" | "whatsapp_click" | "map_click";
type ContactEvent = { event: ContactAction; service: string; placement: string };

export type MeasurementWindow = {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

type TrackingConfiguration = GoogleAdsConfiguration & { phone: string };

function contactAction(link: HTMLAnchorElement, phone: string): ContactAction | undefined {
  const action = link.dataset.contactAction;
  if (action === "map_click") return action;
  if (action === "phone_click" && link.href.startsWith("tel:")
      && link.href.slice(4).replace(/\D/g, "") === phone) return action;
  if (action === "whatsapp_click") {
    const url = new URL(link.href);
    if (url.protocol === "https:" && url.hostname === "wa.me" && url.pathname === "/" + phone) return action;
  }
}

/** Delegated listeners cover shared chrome and all service pages, including client navigation. */
export function bindSiteInteractions(document: Document, measurement: MeasurementWindow, config: TrackingConfiguration) {
  function onClick(event: MouseEvent) {
    const ElementType = document.defaultView?.Element;
    if (!ElementType || !(event.target instanceof ElementType)) return;
    const link = event.target.closest<HTMLAnchorElement>("a");
    if (!link) return;
    link.closest("details[data-mobile-menu]")?.removeAttribute("open");
    if (event.defaultPrevented || event.button !== 0) return;

    const action = contactAction(link, config.phone);
    if (!action) return;
    const contact: ContactEvent = {
      event: action,
      service: link.dataset.service ?? "general",
      placement: link.dataset.placement ?? "page",
    };
    measurement.dataLayer ??= [];
    measurement.dataLayer.push(contact);

    const label = action === "phone_click" ? config.phoneLabel
      : action === "whatsapp_click" ? config.whatsappLabel : undefined;
    if (!label || !/^AW-\d+$/.test(config.id) || !/^[\w-]+$/.test(label) || !measurement.gtag) return;

    // A click is an intent signal, not proof of a completed call or message.
    // Keep the native phone/WhatsApp action immediate, even when Google is blocked.
    measurement.gtag("event", "conversion", {
      send_to: config.id + "/" + label,
      transaction_id: "contact-" + (globalThis.crypto?.randomUUID?.()
        ?? Date.now().toString(36) + Math.random().toString(36).slice(2)),
    });
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "Escape") return;
    const menu = document.querySelector<HTMLDetailsElement>("details[data-mobile-menu][open]");
    if (menu) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  }

  document.addEventListener("click", onClick);
  document.addEventListener("keydown", onKeyDown);
  return () => {
    document.removeEventListener("click", onClick);
    document.removeEventListener("keydown", onKeyDown);
  };
}
