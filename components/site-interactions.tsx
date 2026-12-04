"use client";

import { useEffect } from "react";

type ContactEvent = {
  event: string;
  service: string;
  placement: string;
};

declare global {
  interface Window {
    dataLayer?: ContactEvent[];
  }
}

export function SiteInteractions() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a");
      if (!link) return;

      link.closest("details[data-mobile-menu]")?.removeAttribute("open");

      const action = link.dataset.contactAction;
      if (action) {
        window.dataLayer ??= [];
        window.dataLayer.push({
          event: action,
          service: link.dataset.service ?? "general",
          placement: link.dataset.placement ?? "page",
        });
      }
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
  }, []);

  return null;
}
