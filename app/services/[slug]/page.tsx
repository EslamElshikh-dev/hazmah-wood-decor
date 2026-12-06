import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactActions, ContactLink } from "../../../components/contact-links";
import { Breadcrumbs, FaqList, JsonLd, ServiceCard } from "../../../components/service-content";
import { FloatingContact } from "../../../components/site-chrome";
import { breadcrumbSchema, pageMetadata, serviceSchema } from "../../../lib/seo";
import { business, media, paths, servicePath } from "../../../lib/site";
import { services } from "../../../lib/services";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

async function getService(params: PageProps["params"]) {
  const { slug } = await params;
  const service = services.find((entry) => entry.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: PageProps) {
  const service = await getService(params);
  return pageMetadata(
    service.heading + " | " + business.shortName,
    service.description,
    servicePath(service.slug),
    service.image ? media[service.image].src : undefined,
  );
}

export default async function ServicePage({ params }: PageProps) {
  const service = await getService(params);
  const path = servicePath(service.slug);
  const trail = [
    { label: "الرئيسية", path: paths.home },
    { label: "الخدمات", path: paths.services },
    { label: service.name, path },
  ];
  const photo = service.image ? media[service.image] : undefined;
  const related = services.filter((entry) => entry.group === service.group && entry.slug !== service.slug).slice(0, 3);

  return (
    <div className="wrap">
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd data={serviceSchema(service, path)} />
      <Breadcrumbs items={trail} />
      <section className={"service-hero" + (photo ? "" : " service-hero--text")} aria-labelledby="service-title">
        <div className="service-hero-copy">
          <p className="eyebrow"><i aria-hidden="true" /> ورشة حي المصيف، الرياض</p>
          <h1 id="service-title">{service.heading}</h1>
          <p>{service.summary}</p>
          <ContactActions placement="service-hero" service={service} />
        </div>
        {photo && (
          <figure className="service-visual">
            <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
              sizes="(max-width: 800px) 92vw, 44vw" preload />
            <figcaption>تصوّر تصميمي</figcaption>
          </figure>
        )}
      </section>

      <div className="section service-body">
        <section className="details-copy" aria-labelledby="service-detail-title">
          <h2 id="service-detail-title">{service.detailHeading}</h2>
          {service.detail.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <ul className="option-list">
            {service.options.map((option) => <li key={option}>{option}</li>)}
          </ul>
        </section>
        <aside className="request-card" aria-labelledby="request-title">
          <h2 id="request-title">وش ترسل لنا؟</h2>
          <p>{service.brief}</p>
          <ContactLink kind="whatsapp" placement="service-brief" service={service} className="button button--primary">
            أرسل التفاصيل عبر واتساب
          </ContactLink>
        </aside>
      </div>

      <section className="section faq-section" aria-labelledby="service-faq-title">
        <h2 id="service-faq-title">أسئلة عن {service.name}</h2>
        <FaqList items={service.faqs} />
      </section>

      <section className="section" aria-labelledby="related-services-title">
        <div className="section-heading">
          <h2 id="related-services-title">خدمات مرتبطة</h2>
          <Link className="button button--outline" href={paths.services}>كل الخدمات</Link>
        </div>
        <div className="card-grid">
          {related.map((entry) => <ServiceCard key={entry.slug} service={entry} />)}
        </div>
      </section>
      <FloatingContact service={service} />
    </div>
  );
}
