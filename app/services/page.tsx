import type { Metadata } from "next";
import { services } from "@/lib/data/services";
import { business } from "@/lib/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServiceFilterList, type FilterableServiceItem } from "@/components/services/ServiceFilterList";

export const metadata: Metadata = {
  title: "บริการทั้งหมด",
  description: "เมนูนวด สปา ทรีตเมนต์ และแพ็กเกจทั้งหมดของร้าน พร้อมราคาและระยะเวลา",
};

export default function ServicesPage() {
  const items: FilterableServiceItem[] = services.map((service) => ({
    slug: service.slug,
    category: service.category,
    card: <ServiceCard service={service} />,
  }));

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <SectionHeading eyebrow="บริการของเรา" title="เลือกบริการที่ใช่สำหรับคุณ" description={business.priceNote} />
      <div className="mt-10">
        <ServiceFilterList items={items} />
      </div>
    </div>
  );
}
