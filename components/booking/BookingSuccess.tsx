import { Button } from "@/components/ui/Button";
import type { BookingFormData } from "@/types";
import { getBranchById } from "@/lib/data/branches";
import { business } from "@/lib/business";
import { getServiceBySlug } from "@/lib/data/services";
import { formatCurrency, formatThaiDate } from "@/lib/utils";

export function BookingSuccess({
  reference,
  data,
}: {
  reference: string;
  data: BookingFormData;
}) {
  const service = getServiceBySlug(data.serviceSlug);
  const branch = getBranchById(data.branchId);
  const price = service?.durations.find((option) => option.minutes === data.durationMinutes)?.price;

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-moss/30 bg-moss/5 p-8 text-center">
      <span className="font-heading text-4xl text-moss">✓</span>
      <h1 className="font-heading mt-4 text-2xl text-charcoal">ได้รับคำขอจองแล้ว</h1>
      <p className="mt-2 text-sm text-charcoal/70">
        เลขที่คำขอจองของคุณคือ <span className="font-semibold text-terracotta">{reference}</span>
      </p>

      <dl className="mt-6 flex flex-col gap-2 text-left text-sm text-charcoal/80">
        <Row label="บริการ" value={service ? `${service.name} ${data.durationMinutes} นาที` : "-"} />
        <Row label="ราคา" value={price ? `${formatCurrency(price)}${service?.priceNote ? ` (${service.priceNote})` : " / ท่าน"}` : "-"} />
        <Row label="สาขา" value={branch?.name ?? "-"} />
        <Row label="วันที่" value={data.date ? formatThaiDate(data.date) : "-"} />
        <Row label="เวลา" value={data.time} />
        <Row label="จำนวนผู้ใช้บริการ" value={`${data.guests} ท่าน`} />
      </dl>

      <p className="mt-6 text-xs text-charcoal/50">
        เจ้าหน้าที่จะยืนยันคิวทาง LINE {business.lineId} หรือโทรกลับภายใน 30 นาที (ในเวลาทำการ) ชำระเงินที่ร้านในวันใช้บริการ
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button href="/">กลับหน้าแรก</Button>
        <Button href="/member/history" variant="outline">
          ดูประวัติการจอง
        </Button>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-charcoal/10 pb-2">
      <dt className="text-charcoal/60">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
