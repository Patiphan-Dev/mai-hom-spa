import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business } from "@/lib/business";
import { branches } from "@/lib/data/branches";
import { Highlights } from "@/components/home/Highlights";
import { MediaImage } from "@/components/ui/MediaImage";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา",
  description: business.description,
};

const MILESTONES = [
  { year: "2562", detail: "เปิดสาขาแรกที่ทองหล่อ 13 ในบ้านไม้สองชั้น 6 ห้องนวด" },
  { year: "2565", detail: "ปรับปรุงห้องคู่พร้อมห้องอาบน้ำในตัว และเริ่มห่อลูกประคบเองทุกเช้า" },
  { year: "2567", detail: "เปิดสาขาอารีย์ ใกล้ BTS สำหรับลูกค้าย่านพหลโยธิน" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading align="left" eyebrow="เกี่ยวกับเรา" title={business.name} />
          <p className="mt-4 text-charcoal/75">{business.description}</p>
          <p className="mt-3 text-charcoal/75">
            ชื่อ &quot;ไม้หอม&quot; มาจากบ้านไม้หลังแรกของเราที่ทองหล่อ ซึ่งยังคงกลิ่นไม้และตะไคร้อ่อนๆ ทุกครั้งที่เปิดประตู
            เราตั้งใจให้เป็นสปาขนาดเล็กที่ลูกค้ากลับมาได้บ่อย ราคาอยู่ระหว่างร้านนวดทั่วไปกับสปาโรงแรม
            แต่ใส่ใจเรื่องความสะอาด ความเป็นส่วนตัว และน้ำหนักมือที่สม่ำเสมอ
          </p>
          <p className="mt-3 text-charcoal/75">
            ผ้าทุกผืนซักและอบความร้อนหลังใช้ 1 ครั้ง ลูกประคบใช้ลูกละ 1 ลูกค้า และน้ำมันอโรมาผสมเองเป็นรอบเล็กทุกสัปดาห์
          </p>
        </div>
        <MediaImage
          id="about-reception"
          alt="เคาน์เตอร์ต้อนรับไม้สักพร้อมชั้นวางสมุนไพร"
          className="h-72 w-full"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-3">
        {MILESTONES.map((item) => (
          <div key={item.year} className="rounded-2xl border border-charcoal/10 bg-white/50 p-6">
            <p className="font-heading text-2xl text-terracotta">พ.ศ. {item.year}</p>
            <p className="mt-2 text-sm text-charcoal/70">{item.detail}</p>
          </div>
        ))}
      </div>

      <p className="mt-8 text-sm text-charcoal/60">
        ปัจจุบันมี {branches.length} สาขา: {branches.map((branch) => `${branch.name} (${branch.rooms})`).join(" และ ")}
      </p>

      <div className="mt-12">
        <Highlights />
      </div>
    </div>
  );
}
