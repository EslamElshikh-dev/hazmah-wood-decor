import Image from "next/image";
import { ContactActions, ContactLink } from "../../components/contact-links";
import { Breadcrumbs, JsonLd } from "../../components/service-content";
import { FloatingContact } from "../../components/site-chrome";
import { breadcrumbSchema, pageMetadata } from "../../lib/seo";
import { business, media, paths } from "../../lib/site";

const trail = [
  { label: "الرئيسية", path: paths.home },
  { label: "تواصل معنا", path: paths.contact },
];

export const metadata = pageMetadata(
  "تواصل مع ورشة حزمه إبراهيم محسن | حي المصيف، الرياض",
  "اتصل على " + business.phone + " أو أرسل تفاصيل طلبك عبر واتساب. عنوان الورشة في شارع الحسين بن علي بحي المصيف بالرياض.",
  paths.contact,
  media.workshop.src,
);

export default function ContactPage() {
  return (
    <div className="wrap">
      <JsonLd data={breadcrumbSchema(trail)} />
      <Breadcrumbs items={trail} />
      <section className="contact-page" aria-labelledby="contact-title">
        <div className="page-intro contact-copy">
          <p className="eyebrow"><i aria-hidden="true" /> {business.area}، {business.city}</p>
          <h1 id="contact-title">كلّم الورشة أو زرنا في المصيف</h1>
          <p>لو عندك استفسار عن التفصيل، أرسل نوع الخدمة والحي وصورة المكان والمقاس التقريبي.</p>
          <ContactActions placement="contact-page" />
          <div className="address-card">
            <h2>عنوان الورشة</h2>
            <address>{business.address}</address>
            <ContactLink kind="map" placement="contact-page" className="quiet-link">عرض الاتجاهات على خرائط Google</ContactLink>
          </div>
        </div>
        <figure className="contact-photo">
          <Image src={media.workshop.src} alt={media.workshop.alt} width={media.workshop.width}
            height={media.workshop.height} sizes="(max-width: 800px) 92vw, 44vw" preload />
          <figcaption>واجهة الورشة في شارع الحسين بن علي</figcaption>
        </figure>
      </section>
      <FloatingContact />
    </div>
  );
}
