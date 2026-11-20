import { SectionHeading } from "@/components/ui/SectionHeading";

const HIGHLIGHTS = [
  { title: "นักบำบัดผ่านหลักสูตรมาตรฐาน", detail: "อบรมตามเกณฑ์กรม สบส. ประสบการณ์เฉลี่ย 10 ปี และอบรมซ้ำในร้านทุก 6 เดือน" },
  { title: "สมุนไพรและน้ำมันผสมเอง", detail: "ลูกประคบห่อสดทุกเช้า น้ำมันอโรมาผสมเป็นรอบเล็กทุกสัปดาห์" },
  { title: "ราคาชัดเจน ไม่มีบวกเพิ่ม", detail: "ราคาบนเว็บรวม VAT แล้ว ไม่มี service charge ทิปไม่บังคับ" },
  { title: "ห้องส่วนตัว สะอาด", detail: "ผ้าใช้ครั้งเดียวแล้วซักอบ ทุกห้องปิดมิดชิด มีห้องอาบน้ำให้ใช้" },
];

export function Highlights() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <SectionHeading eyebrow="จุดเด่นของร้าน" title="ทำไมลูกค้าถึงกลับมาใช้บริการซ้ำ" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map((item) => (
          <div key={item.title} className="rounded-2xl border border-charcoal/10 bg-white/50 p-6">
            <h3 className="font-heading text-lg text-terracotta">{item.title}</h3>
            <p className="mt-2 text-sm text-charcoal/70">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
