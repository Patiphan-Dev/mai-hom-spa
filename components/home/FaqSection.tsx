import { faqItems } from "@/lib/data/faq";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <SectionHeading eyebrow="คำถามที่พบบ่อย" title="ก่อนมาใช้บริการ" />
      <div className="mt-10 flex flex-col gap-3">
        {faqItems.map((item) => (
          <details key={item.question} className="group rounded-2xl border border-charcoal/10 bg-white/60 p-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-medium text-charcoal">
              {item.question}
              <span aria-hidden="true" className="text-terracotta transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm text-charcoal/70">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
