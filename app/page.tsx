import Image from "next/image";
import Link from "next/link";
import { ContactActions, ContactLink } from "../components/contact-links";
import { FaqList, ServiceCard } from "../components/service-content";
import { FloatingContact } from "../components/site-chrome";
import { pageMetadata } from "../lib/seo";
import { business, media, paths } from "../lib/site";
import { featuredSlugs, generalFaqs, services } from "../lib/services";

export const metadata = pageMetadata(
  "نجار بالرياض لتفصيل الخزائن والدواليب | حزمه إبراهيم محسن",
  business.description,
  paths.home,
);

const featured = services.filter((service) => featuredSlugs.some((slug) => slug === service.slug));

const orderSteps = [
  { title: "أرسل صورة المساحة", detail: "شارك صورة المكان والحي ومقاسات تقريبية إن توفرت." },
  { title: "حدّد احتياجك", detail: "نراجع تقسيم التخزين والواجهات والتشطيب معك." },
  { title: "اتفق على التفاصيل", detail: "ننسّق القياس والمواصفات والتكلفة قبل البدء." },
];

export default function HomePage() {
  return (
    <>
      <section className="wrap hero" id="home" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow"><i aria-hidden="true" /> ورشة نجارة في حي المصيف، الرياض</p>
          <h1 id="home-title">خزائن ودواليب<br /><span>على مقاس بيتك.</span></h1>
          <p className="hero-lead">من خزانة تستفيد من الزاوية إلى غرفة ملابس كاملة. نفصّل الخشب حسب أبعاد المكان وطريقة استخدامك.</p>
          <ContactActions placement="home-hero" />
          <ContactLink kind="map" placement="home-hero" className="quiet-link">شوف موقع الورشة على الخريطة</ContactLink>
        </div>
        <figure className="hero-visual">
          <Image src={media.hero.src} alt={media.hero.alt} width={media.hero.width} height={media.hero.height}
            sizes="(max-width: 800px) 92vw, 52vw" preload />
          <figcaption>تصوّر تصميمي لخزائن مدمجة</figcaption>
        </figure>
      </section>

      <section className="wrap section" id="services" aria-labelledby="services-title">
        <div className="section-heading">
          <div>
            <h2 id="services-title">وش تحتاج تفصّل؟</h2>
            <p>اختر الخدمة واطّلع على خياراتها قبل إرسال المقاسات.</p>
          </div>
          <Link href={paths.services} className="button button--outline">عرض كل الخدمات</Link>
        </div>
        <div className="card-grid">
          {featured.map((service) => <ServiceCard key={service.slug} service={service} showImage />)}
        </div>
      </section>

      <section className="workshop-band" id="why-us" aria-labelledby="workshop-title">
        <div className="wrap workshop-grid" id="workshop">
          <figure className="workshop-photo">
            <Image src={media.workshop.src} alt={media.workshop.alt} width={media.workshop.width}
              height={media.workshop.height} sizes="(max-width: 800px) 92vw, 40vw" />
            <figcaption>واجهة الورشة في حي المصيف</figcaption>
          </figure>
          <div className="workshop-copy">
            <p className="eyebrow"><i aria-hidden="true" /> الحسين بن علي، شمال الرياض</p>
            <h2 id="workshop-title">تفضل بزيارة الورشة</h2>
            <p>نراجع معك نوع العمل ومقاس المكان. وإذا ودّك تشوف صور الأعمال وتقييمات الزوار، تلقاها في ملف الورشة على خرائط Google.</p>
            <address>{business.address}</address>
            <div className="actions">
              <ContactLink kind="map" placement="home-workshop" className="button button--primary">الصور والتقييمات والاتجاهات</ContactLink>
              <Link href={paths.contact} className="button button--outline">بيانات التواصل</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section" id="process" aria-labelledby="process-title">
        <div className="section-heading">
          <div>
            <h2 id="process-title">من أول صورة إلى الاتفاق على التفصيل</h2>
            <p>ابدأ بصورة واضحة، والتفاصيل نراجعها معك.</p>
          </div>
        </div>
        <ol className="order-grid">
          {orderSteps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap section faq-section" id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">قبل ما ترسل طلبك</h2>
        <FaqList items={generalFaqs} />
      </section>

      <section className="wrap bottom-contact" id="contact" aria-labelledby="home-contact-title">
        <div className="callout">
          <div>
            <h2 id="home-contact-title">عندك مساحة تحتاج تفصيل؟</h2>
            <p>أرسل صورة لها ونوع الخدمة اللي تحتاجها.</p>
          </div>
          <ContactActions placement="home-bottom" />
        </div>
      </section>
      <FloatingContact />
    </>
  );
}
