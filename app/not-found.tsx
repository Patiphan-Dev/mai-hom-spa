import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center">
      <p className="font-heading text-sm uppercase tracking-[0.2em] text-terracotta">404</p>
      <h1 className="font-heading mt-3 text-3xl text-charcoal">ไม่พบหน้าที่คุณต้องการ</h1>
      <p className="mt-3 text-charcoal/70">ลิงก์อาจเปลี่ยนไปแล้ว ลองกลับไปหน้าแรกหรือดูบริการทั้งหมดของเรา</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/">กลับหน้าแรก</Button>
        <Button href="/services" variant="outline">
          ดูบริการ
        </Button>
      </div>
    </div>
  );
}
