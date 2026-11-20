import type { Metadata } from "next";
import { Suspense } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingForm } from "@/components/booking/BookingForm";
import { BookingFormFromQuery } from "@/components/booking/BookingFormFromQuery";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "จองคิว",
  description: "จองคิวนวดและสปาออนไลน์ เลือกบริการ ระยะเวลา สาขา และนักบำบัดที่คุณต้องการ",
};

export default function BookingPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <SectionHeading
        eyebrow="จองคิวออนไลน์"
        title="เลือกวันเวลาที่สะดวก"
        description={`เปิด${business.openHours[0].day} ${business.openHours[0].hours} · ${business.lastBooking} · หรือโทร ${business.phoneDisplay}`}
      />
      <div className="mt-10">
        <Suspense fallback={<BookingForm />}>
          <BookingFormFromQuery />
        </Suspense>
      </div>
    </div>
  );
}
