import { branches } from "@/lib/data/branches";
import { business } from "@/lib/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OpeningHours } from "@/components/layout/OpeningHours";

export function MapSection() {
  return (
    <section className="bg-cream-deep/60 py-16">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="การเดินทาง & เวลาเปิด-ปิด" title="2 สาขา ใกล้ BTS" />
        <div className="mx-auto mt-6 flex max-w-xl flex-col items-center text-center text-charcoal/80">
          <OpeningHours />
          <p className="mt-2 text-sm">
            จองคิว / สอบถาม: {business.phoneDisplay} · LINE {business.lineId}
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {branches.map((branch) => (
            <div key={branch.id} className="rounded-2xl border border-charcoal/10 bg-white/60 p-6">
              <h3 className="font-heading text-xl text-charcoal">{branch.name}</h3>
              <p className="mt-2 text-sm text-charcoal/70">{branch.address}</p>
              <p className="mt-2 text-sm text-charcoal/80">🚆 {branch.landmark}</p>
              <p className="mt-1 text-sm text-charcoal/80">🚗 {branch.parking}</p>
              <a
                href={branch.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold text-terracotta hover:underline"
              >
                เปิดใน Google Maps →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
