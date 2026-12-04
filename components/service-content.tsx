import Image from "next/image";
import Link from "next/link";
import { media, servicePath } from "../lib/site";
import type { FaqItem, Service } from "../lib/services";
import type { TrailItem } from "../lib/seo";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Breadcrumbs({ items }: { items: readonly TrailItem[] }) {
  return (
    <nav className="breadcrumbs" aria-label="مسار التنقل">
      <ol>
        {items.map((item, index) => (
          <li key={item.path}>
            {index === items.length - 1
              ? <span aria-current="page">{item.label}</span>
              : <Link href={item.path}>{item.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ServiceCard({ service, showImage = false }: { service: Service; showImage?: boolean }) {
  const photo = showImage && service.image ? media[service.image] : undefined;
  return (
    <article className="service-card">
      <Link className="service-card-link" href={servicePath(service.slug)} prefetch={false}>
        {photo && (
          <div className="service-card-image">
            <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
              sizes="(max-width: 620px) 92vw, (max-width: 900px) 48vw, 33vw" />
          </div>
        )}
        <div className="service-card-copy">
          <h3>{service.name}</h3>
          <p>{service.summary}</p>
          <span className="card-action">تفاصيل الخدمة</span>
        </div>
      </Link>
    </article>
  );
}

export function FaqList({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="faq-list">
      {items.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}<span aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
