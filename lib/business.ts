/**
 * Single source of truth for brand + contact details. Every page reads from
 * here (and from lib/data/branches.ts for branch addresses), so phone, LINE
 * and opening hours never drift between pages.
 */
export const business = {
  name: "ไม้หอม สปา",
  nameEn: "Mai Hom Spa & Wellness",
  tagline: "ผ่อนคลายทุกสัมผัส ด้วยหัวใจของการดูแล",
  description:
    "เดย์สปาเล็กๆ ในซอยทองหล่อและอารีย์ ให้บริการนวดแผนไทย นวดน้ำมันอโรมา ลูกประคบสมุนไพร และทรีตเมนต์ผิว โดยนักบำบัดที่ผ่านหลักสูตรตามมาตรฐานกรมสนับสนุนบริการสุขภาพ",
  phone: "0894172650",
  phoneDisplay: "089-417-2650",
  lineId: "@maihomspa",
  lineUrl: "https://line.me/R/ti/p/@maihomspa",
  facebookUrl: "https://facebook.com/maihomspa",
  instagramUrl: "https://instagram.com/maihomspa",
  email: "patiphan.dev@gmail.com",
  /** Shared by both branches. */
  openHours: [{ day: "ทุกวัน (รวมวันหยุดนักขัตฤกษ์)", hours: "10:00 - 22:00 น." }],
  lastBooking: "รับคิวสุดท้าย 20:00 น.",
  priceNote: "ราคารวม VAT แล้ว ไม่มีค่าบริการเพิ่ม",
} as const;
