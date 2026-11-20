import type { Metadata } from "next";
import { therapists } from "@/lib/data/therapists";
import { getBranchById } from "@/lib/data/branches";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaImage } from "@/components/ui/MediaImage";

export const metadata: Metadata = {
  title: "นักบำบัดของเรา",
  description: "ทำความรู้จักนักบำบัด ประสบการณ์ หลักสูตรที่ผ่านการอบรม ความถนัด และวันเข้างาน",
};

export default function TherapistsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <SectionHeading
        eyebrow="ทีมงานของเรา"
        title="นักบำบัดประจำร้าน"
        description="ทุกคนผ่านหลักสูตรผู้ให้บริการนวดหรือสปาตามมาตรฐานกรมสนับสนุนบริการสุขภาพ และอบรมซ้ำภายในร้านทุก 6 เดือน"
      />

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {therapists.map((therapist) => (
          <div key={therapist.slug} className="flex flex-col items-center text-center">
            <MediaImage
              id={therapist.photo}
              alt={therapist.photoAlt}
              className="h-40 w-40"
              rounded="rounded-full"
              sizes="160px"
            />
            <h2 className="font-heading mt-4 text-lg text-charcoal">{therapist.name}</h2>
            <p className="text-xs text-charcoal/50">
              {getBranchById(therapist.branchId)?.name} · ประสบการณ์ {therapist.yearsExperience} ปี
            </p>
            <p className="mt-1 text-sm text-charcoal/70">{therapist.specialties.join(" · ")}</p>
            <p className="mt-2 text-sm text-charcoal/60">{therapist.bio}</p>
            <ul className="mt-3 flex flex-col gap-1 text-left text-xs text-charcoal/60">
              {therapist.certifications.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-charcoal/50">ภาษา: {therapist.languages.join(", ")}</p>
            <p className="text-xs text-charcoal/50">เข้างาน: {therapist.schedule}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
