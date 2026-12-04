import type { MetadataRoute } from "next";
import { business, paths, servicePath } from "../lib/site";
import { services } from "../lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [paths.home, paths.services, paths.contact, ...services.map((service) => servicePath(service.slug))];
  return pages.map((path) => ({ url: business.url + path }));
}
