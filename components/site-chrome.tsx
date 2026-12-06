import Image from "next/image";
import Link from "next/link";
import { business, paths, servicePath } from "../lib/site";
import type { Service } from "../lib/services";
import { ContactLink } from "./contact-links";
import { PhoneIcon, WhatsAppIcon } from "./contact-icons";

const nav = [
  { label: "الرئيسية", path: paths.home },
  { label: "الخدمات", path: paths.services },
  { label: "الورشة", path: "/#workshop" },
  { label: "تواصل معنا", path: paths.contact },
];

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link href={paths.home} className={"brand" + (footer ? " brand--footer" : "")}>
      <span className="brand-mark" aria-hidden="true"><i /></span>
      <span className="brand-name">
        <strong>{business.shortName}</strong>
        <span>للديكور وتفصيل الخزاين</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <ContactLink kind="map" placement="topbar">شارع الحسين بن علي، حي المصيف، الرياض</ContactLink>
          <ContactLink kind="phone" placement="topbar"><bdi>{business.phone}</bdi></ContactLink>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="القائمة الرئيسية">
            {nav.map((item) => <Link key={item.path} href={item.path}>{item.label}</Link>)}
          </nav>
          <ContactLink kind="whatsapp" placement="header" className="button button--primary header-cta">
            أرسل تفاصيل طلبك
          </ContactLink>
          <details className="mobile-menu" data-mobile-menu>
            <summary aria-label="القائمة الرئيسية"><span /><span /></summary>
            <nav aria-label="قائمة الجوال">
              {nav.map((item) => <Link key={item.path} href={item.path}>{item.label}</Link>)}
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand footer />
            <p>نجارة وتفصيل خزائن وديكورات خشبية حسب المقاس في الرياض.</p>
          </div>
          <nav aria-label="روابط الخدمات">
            <h2>الخدمات</h2>
            <Link href={servicePath("custom-cabinets")}>تفصيل خزائن</Link>
            <Link href={servicePath("wardrobes")}>تفصيل دواليب</Link>
            <Link href={servicePath("walk-in-closets")}>تفصيل غرف ملابس</Link>
            <Link href={paths.services}>كل الخدمات</Link>
          </nav>
          <div className="footer-contact">
            <h2>زيارة الورشة</h2>
            <address>{business.address}</address>
            <ContactLink kind="phone" placement="footer"><bdi>{business.phone}</bdi></ContactLink>
            <ContactLink kind="map" placement="footer">عرض الاتجاهات</ContactLink>
          </div>
        </div>
        <div className="footer-credit">
          <span>© {business.shortName}</span>
          <a href="https://www.eslam-elshikh.com/" target="_blank" rel="noopener noreferrer"
            aria-label="تصميم وتطوير إسلام الشيخ">
            <Image src="/media/eslam-signature.webp" alt="" width={24} height={24} unoptimized />
            <span>تطوير إسلام الشيخ</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export function FloatingContact({ service }: { service?: Pick<Service, "name" | "slug"> }) {
  return (
    <nav className="floating-contact" aria-label="التواصل السريع">
      <ContactLink kind="phone" placement="floating-contact" service={service}
        className="floating-contact__button floating-contact__button--phone" ariaLabel="اتصل بورشة حزمه">
        <PhoneIcon />
        <span className="floating-contact__label" aria-hidden="true">اتصل بالورشة</span>
      </ContactLink>
      <ContactLink kind="whatsapp" placement="floating-contact" service={service}
        className="floating-contact__button floating-contact__button--whatsapp" ariaLabel="تواصل مع الورشة عبر واتساب">
        <WhatsAppIcon />
        <span className="floating-contact__label" aria-hidden="true">راسلنا على واتساب</span>
      </ContactLink>
    </nav>
  );
}
