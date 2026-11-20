import Link from "next/link";
import { business } from "@/lib/business";
import { footerNav } from "@/lib/nav";
import { OpeningHours } from "@/components/layout/OpeningHours";

function FooterColumn({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-heading text-sm uppercase tracking-[0.15em] text-cream/70">{title}</h3>
      <ul className="mt-4 flex flex-col gap-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-sm text-cream/80 hover:text-gold">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-heading text-xl font-semibold">{business.name}</p>
          <p className="mt-3 text-sm text-cream/70">{business.tagline}</p>
          <div className="mt-4 flex gap-3 text-sm">
            <a href={business.facebookUrl} className="hover:text-gold">Facebook</a>
            <a href={business.instagramUrl} className="hover:text-gold">Instagram</a>
            <a href={business.lineUrl} className="hover:text-gold">LINE</a>
          </div>
        </div>

        <FooterColumn title="เกี่ยวกับ" items={footerNav.about} />
        <FooterColumn title="บริการ" items={footerNav.services} />

        <div>
          <h3 className="font-heading text-sm uppercase tracking-[0.15em] text-cream/70">เวลาทำการ</h3>
          <OpeningHours className="mt-4 text-cream/80" />
          <p className="mt-3 text-sm text-cream/80">
            โทร <a href={`tel:${business.phone}`} className="hover:text-gold">{business.phoneDisplay}</a>
          </p>
          <p className="text-sm text-cream/80">LINE {business.lineId}</p>
        </div>
      </div>

      <div className="border-t border-cream/10 px-5 py-5 text-center text-xs text-cream/50">
        <p>
          © {new Date().getFullYear()} {business.name} · เว็บไซต์ตัวอย่างผลงาน — ข้อมูลธุรกิจเป็นข้อมูลสมมติ
        </p>
        <p className="mt-1">พัฒนาเว็บไซต์โดย Patiphan Dev</p>
      </div>
    </footer>
  );
}
