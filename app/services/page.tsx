import { Breadcrumbs, JsonLd, ServiceCard } from "../../components/service-content";
import { FloatingContact } from "../../components/site-chrome";
import { breadcrumbSchema, pageMetadata } from "../../lib/seo";
import { business, paths } from "../../lib/site";
import { groups, services } from "../../lib/services";

const trail = [
  { label: "الرئيسية", path: paths.home },
  { label: "الخدمات", path: paths.services },
];

export const metadata = pageMetadata(
  "خدمات النجارة وتفصيل الخشب بالرياض | حزمه إبراهيم محسن",
  "صفحات خدمات ورشة حزمه إبراهيم محسن في الرياض، من تفصيل الخزائن والدواليب والمطابخ إلى الأبواب والديكور وصيانة الأثاث الخشبي.",
  paths.services,
);

export default function ServicesPage() {
  return (
    <div className="wrap">
      <JsonLd data={breadcrumbSchema(trail)} />
      <Breadcrumbs items={trail} />
      <section className="page-intro" aria-labelledby="services-page-title">
        <p className="eyebrow"><i aria-hidden="true" /> {business.area}، {business.city}</p>
        <h1 id="services-page-title">خدمات النجارة وتفصيل الخشب بالرياض</h1>
        <p>اختر الخدمة المناسبة لمساحتك. في كل صفحة خيارات ومعلومات تساعدك على تجهيز طلبك.</p>
        <nav className="category-nav" aria-label="أقسام الخدمات">
          {groups.map((group) => <a key={group.id} href={"#" + group.id}>{group.label}</a>)}
        </nav>
      </section>
      {groups.map((group) => (
        <section key={group.id} id={group.id} className="section service-directory"
          aria-labelledby={"heading-" + group.id}>
          <div className="section-heading">
            <div>
              <h2 id={"heading-" + group.id}>{group.label}</h2>
              <p>{group.description}</p>
            </div>
          </div>
          <div className="card-grid directory-grid">
            {services.filter((service) => service.group === group.id).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </section>
      ))}
      <FloatingContact />
    </div>
  );
}
