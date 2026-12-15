const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const business = {
  name: "مؤسسة حزمه إبراهيم محسن للديكور وتفصيل الخزاين",
  shortName: "حزمه إبراهيم محسن",
  city: "الرياض",
  area: "حي المصيف",
  street: "7759 الحسين بن علي، حي المصيف، 4093",
  address: "7759 الحسين بن علي، حي المصيف، 4093، الرياض 12466",
  postalCode: "12466",
  phone: "0541023197",
  internationalPhone: "+966541023197",
  mapsUrl: "https://www.google.com/maps?cid=7298109972754069795",
  latitude: 24.7692056,
  longitude: 46.6891101,
  url: "https://" + (productionHost || "hazmah-wood-decor.vercel.app"),
  description: "ورشة نجارة في حي المصيف بالرياض لتفصيل الخزائن والدواليب وغرف الملابس والمطابخ والديكورات الخشبية حسب المقاس.",
} as const;

export const paths = {
  home: "/",
  services: "/services/",
  contact: "/contact/",
} as const;

export function servicePath(slug: string) {
  return paths.services + slug + "/";
}

export function whatsappUrl(service?: string, request?: string) {
  const message = service
    ? "السلام عليكم، أرغب في الاستفسار عن " + service + " في الرياض. أقدر أرسل لكم صورة المساحة والمقاسات التقريبية."
    : "السلام عليكم، عندي طلب تفصيل خشب في الرياض وأرغب في عرض سعر.";

  const text = request && service
    ? "السلام عليكم، أبغى عرض سعر لخدمة " + service + " في الرياض. " + request
    : message;
  return "https://wa.me/" + business.internationalPhone.slice(1) + "?text=" + encodeURIComponent(text);
}

export const media = {
  realStorage: { src: "/media/hazmah-storage.webp", width: 960, height: 951, alt: "خزائن سفلية بواجهات خشبية ورفوف جانبية مضاءة من صور ورشة حزمه" },
  realWardrobe: { src: "/media/hazmah-wardrobe.webp", width: 960, height: 1222, alt: "دولاب بواجهات زجاجية سحّابة ومساحات تعليق وأدراج داخلية من صور ورشة حزمه" },
  realCorner: { src: "/media/hazmah-corner.webp", width: 1140, height: 617, alt: "وحدة أرفف خشبية ورف ممتد على جدارين حول زاوية المكتب من صور ورشة حزمه" },
  hero: { src: "/media/walnut-wardrobe.webp", width: 1536, height: 1024, alt: "تصوّر لخزائن جوز ممتدة على جدار مع رفوف مضاءة" },
  wardrobe: { src: "/media/bedroom-wardrobe.webp", width: 512, height: 512, alt: "تصوّر لدولاب غرفة نوم بواجهات خشبية ووحدة أدراج" },
  dressing: { src: "/media/dressing-room.webp", width: 512, height: 512, alt: "تصوّر لغرفة ملابس بأرفف مفتوحة ومساحة لتعليق الملابس الطويلة" },
  kitchen: { src: "/media/wood-kitchen.webp", width: 512, height: 512, alt: "تصوّر لمطبخ بخزائن خشبية ورفوف في الإضاءة الطبيعية" },
  tv: { src: "/media/media-wall.webp", width: 512, height: 512, alt: "تصوّر لجدار شاشة بشرائح خشبية ورفوف ووحدة تخزين سفلية" },
  door: { src: "/media/wood-door.webp", width: 512, height: 512, alt: "تصوّر لباب خشبي داخلي بمقبض معدني" },
  office: { src: "/media/oak-office.webp", width: 512, height: 512, alt: "تصوّر لمكتب خشبي مع أرفف مدمجة ووحدة تخزين" },
  workshop: { src: "/media/workshop.webp", width: 750, height: 1000, alt: "واجهة ورشة مؤسسة حزمه إبراهيم محسن للديكور وتفصيل الخزاين في حي المصيف" },
} as const;

export type MediaKey = keyof typeof media;
