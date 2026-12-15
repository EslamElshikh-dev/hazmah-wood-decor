"use client";

import { useState } from "react";
import { ContactLink } from "./contact-links";
import { WhatsAppIcon } from "./contact-icons";

type QuoteProps = {
  name: string;
  slug: string;
  question: string;
  choices: readonly string[];
  hint: string;
};

export function WorkshopQuote({ name, slug, question, choices, hint }: QuoteProps) {
  const [selection, setSelection] = useState("");
  const request = selection
    ? "طلبي هو «" + selection + "». وش المقاسات المطلوبة للتسعير؟"
    : "وش المقاسات المطلوبة للتسعير؟";

  return (
    <aside className="request-card quote-picker" id="quote" aria-labelledby="request-title">
      <h2 id="request-title">{question}</h2>
      <p>{hint}</p>
      <div className="quote-options" role="group" aria-labelledby="request-title">
        {choices.map((item) => (
          <button type="button" key={item} aria-pressed={selection === item}
            onClick={() => setSelection(item === selection ? "" : item)}>
            {item}
          </button>
        ))}
      </div>
      <ContactLink kind="whatsapp" placement="service-brief" service={{ name, slug }}
        request={request} className="button button--whatsapp">
        <WhatsAppIcon /> افتح الطلب في واتساب
      </ContactLink>
      <small aria-live="polite">{selection ? "أضفنا «" + selection + "» للرسالة. " : "ما تحتاج تختار الآن. "}تقدر تعدّل الرسالة قبل الإرسال.</small>
    </aside>
  );
}
