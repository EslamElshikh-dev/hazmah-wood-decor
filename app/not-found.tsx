import Link from "next/link";
import { paths } from "../lib/site";
import { FloatingContact } from "../components/site-chrome";

export default function NotFound() {
  return (
    <section className="wrap page-intro missing-page">
      <h1>الصفحة غير متاحة</h1>
      <p>تقدر ترجع للرئيسية أو تفتح دليل خدمات الورشة.</p>
      <div className="actions">
        <Link href={paths.home} className="button button--primary">الصفحة الرئيسية</Link>
        <Link href={paths.services} className="button button--outline">عرض الخدمات</Link>
      </div>
      <FloatingContact />
    </section>
  );
}
