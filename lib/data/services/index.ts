import type { Service } from "@/types";
import { massageServices } from "@/lib/data/services/massage";
import { spaServices } from "@/lib/data/services/spa";
import { packageServices } from "@/lib/data/services/packages";

export const services: Service[] = [...massageServices, ...spaServices, ...packageServices];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(service: Service): Service[] {
  return service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is Service => Boolean(item));
}
