import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { services } from "../lib/services.ts";
import { business, media, whatsappUrl } from "../lib/site.ts";

test("Search service pages show genuine examples and route each option to the workshop", () => {
  const pages = services.filter((service) => service.quote);
  assert.deepEqual(pages.map(({ slug }) => slug).sort(), ["custom-cabinets", "walk-in-closets", "wardrobes"]);
  for (const page of pages) {
    assert.ok(page.quote);
    const example = media[page.quote.example];
    assert.ok(existsSync("public" + example.src));
    assert.equal(new Set(page.quote.choices).size, 4);
    for (const choice of [...page.quote.choices, undefined]) {
      const link = new URL(whatsappUrl(page.name, choice));
      assert.equal(link.origin, "https://wa.me");
      assert.equal(link.pathname, "/" + business.internationalPhone.slice(1));
      const message = link.searchParams.get("text");
      assert.ok(message?.includes(page.name));
      if (choice) assert.ok(message?.includes(choice));
    }
  }
});
