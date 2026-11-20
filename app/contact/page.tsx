import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business } from "@/lib/business";
import { branches } from "@/lib/data/branches";
import { OpeningHours } from "@/components/layout/OpeningHours";
import { FaqSection } from "@/components/home/FaqSection";

export const metadata: Metadata = {
  title: "ติดต่อเรา",
  description: "เบอร์โทร LINE ที่อยู่สองสาขา การเดินทางจาก BTS เวลาทำการ ที่จอดรถ และคำถามที่พบบ่อย",
};

const LINK_CLASS = "font-medium text-terracotta hover:underline";

export default function ContactPage() {
  return (
    <>
      <div className="mx-auto max-w-5xl px-5 py-16">
        <SectionHeading eyebrow="ติดต่อเรา" title="เปิดทุกวัน 10:00 - 22:00 น." />

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-charcoal/10 bg-white/60 p-6">
            <h2 className="font-heading text-lg text-charcoal">ช่องทางติดต่อ</h2>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-charcoal/80">
              <li>
                โทร (จองคิวทั้งสองสาขา):{" "}
                <a href={`tel:${business.phone}`} className={LINK_CLASS}>
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                LINE:{" "}
                <a href={business.lineUrl} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                  {business.lineId}
                </a>
              </li>
              <li>
                Facebook / Instagram:{" "}
                <a href={business.facebookUrl} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                  maihomspa
                </a>
              </li>
              <li className="break-all">
                อีเมล:{" "}
                <a href={`mailto:${business.email}`} className={LINK_CLASS}>
                  {business.email}
                </a>
              </li>
            </ul>
            <h3 className="font-heading mt-6 text-base text-charcoal">เวลาทำการ</h3>
            <OpeningHours className="mt-2 text-charcoal/80" />
          </div>

          {branches.map((branch) => (
            <div key={branch.id} className="rounded-2xl border border-charcoal/10 bg-white/60 p-6">
              <h2 className="font-heading text-lg text-charcoal">{branch.name}</h2>
              <p className="mt-2 text-sm text-charcoal/70">{branch.address}</p>
              <ul className="mt-3 flex flex-col gap-1 text-sm text-charcoal/80">
                <li>การเดินทาง: {branch.landmark}</li>
                <li>ที่จอดรถ: {branch.parking}</li>
                <li>ห้องบริการ: {branch.rooms}</li>
              </ul>
              <a
                href={branch.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-semibold text-terracotta hover:underline"
              >
                เปิดใน Google Maps →
              </a>
            </div>
          ))}
        </div>
      </div>
      <FaqSection />
    </>
  );
}
