import assert from "node:assert/strict";
import test from "node:test";
import vm from "node:vm";
import { JSDOM } from "jsdom";
import { bindSiteInteractions, type MeasurementWindow } from "../lib/contact-tracking.ts";
import { googleAdsBootstrap, isGoogleAdsConfigured } from "../lib/google-ads.ts";

const config = {
  id: "AW-123456789", phoneLabel: "fixturePhone", whatsappLabel: "fixtureWhatsapp", phone: "966541023197",
};
const phone = '<a href="tel:+966541023197" data-contact-action="phone_click" data-service="wardrobes" data-placement="hero"><bdi>اتصل</bdi></a>';
const whatsapp = '<a href="https://wa.me/966541023197?text=hello" target="_blank" data-contact-action="whatsapp_click"><span>واتساب</span></a>';

function fixture(html = phone + whatsapp, overrides: Partial<typeof config> = {}, ready = true) {
  const dom = new JSDOM(html, { url: "https://hazmah-wood-decor.vercel.app/" });
  const calls: unknown[][] = [];
  const measurement: MeasurementWindow = ready ? { gtag: (...args) => { calls.push(args); } } : {};
  const detach = bindSiteInteractions(dom.window.document, measurement, { ...config, ...overrides });
  function click(selector: string) {
    let preventedByTracking = false;
    dom.window.document.addEventListener("click", (event) => {
      preventedByTracking = event.defaultPrevented;
      event.preventDefault(); // jsdom has no phone or WhatsApp app to open.
    }, { once: true });
    const event = new dom.window.MouseEvent("click", { bubbles: true, cancelable: true, button: 0 });
    dom.window.document.querySelector(selector)!.dispatchEvent(event);
    return preventedByTracking;
  }
  return { dom, measurement, calls, detach, click };
}

test("one nested phone click sends only the phone conversion and preserves native navigation", (t) => {
  const f = fixture(); t.after(() => f.dom.window.close());
  assert.equal(f.click("bdi"), false);
  assert.deepEqual(f.measurement.dataLayer, [{ event: "phone_click", service: "wardrobes", placement: "hero" }]);
  assert.equal(f.calls.length, 1);
  assert.deepEqual(f.calls[0].slice(0, 2), ["event", "conversion"]);
  assert.equal((f.calls[0][2] as { send_to: string }).send_to, "AW-123456789/fixturePhone");
});

test("WhatsApp uses its own conversion and leaves target and href intact", (t) => {
  const f = fixture(); t.after(() => f.dom.window.close());
  assert.equal(f.click("a[target] span"), false);
  assert.equal(f.calls.length, 1);
  assert.equal((f.calls[0][2] as { send_to: string }).send_to, "AW-123456789/fixtureWhatsapp");
  assert.equal(f.dom.window.document.querySelector("a[target]")!.getAttribute("target"), "_blank");
  assert.match(f.dom.window.document.querySelector("a[target]")!.getAttribute("href")!, /text=hello$/);
});

test("page load, ordinary links, Maps and mismatched contact destinations never become conversions", (t) => {
  const f = fixture('<a id="normal" href="/services/">خدمات</a>'
    + '<a id="map" href="https://maps.google.com/" data-contact-action="map_click">خريطة</a>'
    + '<a id="wrong-phone" href="tel:+966500000000" data-contact-action="phone_click">هاتف آخر</a>'
    + '<a id="wrong-wa" href="https://wa.me/966500000000" data-contact-action="whatsapp_click">واتساب آخر</a>');
  t.after(() => f.dom.window.close());
  assert.equal(f.calls.length, 0);
  for (const selector of ["#normal", "#map", "#wrong-phone", "#wrong-wa"]) f.click(selector);
  assert.equal(f.calls.length, 0);
  assert.deepEqual(f.measurement.dataLayer, [{ event: "map_click", service: "general", placement: "page" }]);
});

test("effect cleanup and remount do not duplicate the next click", (t) => {
  const f = fixture(); t.after(() => f.dom.window.close());
  f.detach();
  const detachAgain = bindSiteInteractions(f.dom.window.document, f.measurement, config);
  f.click("bdi");
  assert.equal(f.calls.length, 1);
  detachAgain();
  f.click("bdi");
  assert.equal(f.calls.length, 1);
});

test("the delegated listener still tracks new links after client navigation", (t) => {
  const f = fixture(); t.after(() => f.dom.window.close());
  f.dom.window.document.body.innerHTML = whatsapp;
  f.click("span");
  assert.equal(f.calls.length, 1);
  assert.equal((f.calls[0][2] as { send_to: string }).send_to, "AW-123456789/fixtureWhatsapp");
});

test("a blocked or absent Google tag cannot delay the contact link", (t) => {
  const f = fixture(phone, {}, false); t.after(() => f.dom.window.close());
  assert.equal(f.click("bdi"), false);
  assert.equal(f.calls.length, 0);
  assert.equal(f.measurement.dataLayer?.length, 1);
});

test("missing conversion configuration never guesses an Ads destination", (t) => {
  const f = fixture(phone, { phoneLabel: "" }); t.after(() => f.dom.window.close());
  f.click("bdi");
  assert.equal(f.calls.length, 0);
  assert.equal(f.measurement.dataLayer?.length, 1);
});

test("cancelled links are not recorded as contact intent", (t) => {
  const dom = new JSDOM(phone, { url: "https://hazmah-wood-decor.vercel.app/" });
  t.after(() => dom.window.close());
  dom.window.document.addEventListener("click", (event) => event.preventDefault());
  const measurement: MeasurementWindow = { gtag: () => assert.fail("cancelled conversion") };
  bindSiteInteractions(dom.window.document, measurement, config);
  dom.window.document.querySelector("bdi")!.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true, cancelable: true }));
  assert.equal(measurement.dataLayer, undefined);
});

test("mobile menu still closes on contact click and Escape returns focus to its control", (t) => {
  const f = fixture('<details data-mobile-menu open><summary tabindex="0">قائمة</summary>' + phone + '</details>');
  t.after(() => f.dom.window.close());
  const menu = f.dom.window.document.querySelector("details")!;
  f.click("bdi");
  assert.equal(menu.open, false);
  menu.open = true;
  f.dom.window.document.dispatchEvent(new f.dom.window.KeyboardEvent("keydown", { key: "Escape" }));
  assert.equal(menu.open, false);
  assert.equal(f.dom.window.document.activeElement, menu.querySelector("summary"));
});

test("the Google bootstrap queues configuration, disables personalization, and creates no conversion on page view", () => {
  const window: MeasurementWindow = {};
  vm.runInNewContext(googleAdsBootstrap(config), { window, Date });
  const queued = Array.from(window.dataLayer!, (item) => Array.from(item as ArrayLike<unknown>));
  assert.deepEqual(queued.map((item) => item[0]), ["js", "config"]);
  assert.equal(queued[1][1], config.id);
  assert.equal((queued[1][2] as { allow_ad_personalization_signals: boolean }).allow_ad_personalization_signals, false);
  window.gtag!("event", "conversion", { send_to: config.id + "/" + config.phoneLabel });
  assert.equal(window.dataLayer!.length, 3);
});

test("invalid or shared labels fail closed before loading Google", () => {
  assert.equal(isGoogleAdsConfigured(config), true);
  assert.equal(googleAdsBootstrap({ ...config, id: "1513388899" }), "");
  assert.equal(googleAdsBootstrap({ ...config, whatsappLabel: config.phoneLabel }), "");
  assert.equal(googleAdsBootstrap({ ...config, phoneLabel: "" }), "");
});
