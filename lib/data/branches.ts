import type { Branch } from "@/types";

export const branches: Branch[] = [
  {
    id: "thonglor",
    name: "สาขาทองหล่อ",
    address: "48/7 ซอยสุขุมวิท 55 (ทองหล่อ 13) แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพฯ 10110",
    landmark: "เดินจาก BTS ทองหล่อ ทางออก 3 ประมาณ 10 นาที หรือนั่งวินมอเตอร์ไซค์ปากซอย",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Thong+Lo+13+Bangkok",
    parking: "จอดได้ 4 คัน หน้าร้าน (ฟรี) หากเต็ม แนะนำลานจอดรถในซอยทองหล่อ 13",
    rooms: "ห้องเดี่ยว 6 ห้อง · ห้องคู่ 2 ห้อง (มีห้องอาบน้ำในตัว)",
  },
  {
    id: "ari",
    name: "สาขาอารีย์",
    address: "19 ซอยพหลโยธิน 7 (อารีย์ 4) แขวงพญาไท เขตพญาไท กรุงเทพฯ 10400",
    landmark: "เดินจาก BTS อารีย์ ทางออก 1 ประมาณ 6 นาที",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Ari+Soi+4+Bangkok",
    parking: "ไม่มีที่จอดของร้าน แนะนำจอดที่อาคารจอดรถในซอยอารีย์ (มีค่าบริการ)",
    rooms: "ห้องเดี่ยว 4 ห้อง · ห้องคู่ 1 ห้อง",
  },
];

export function getBranchById(id: string): Branch | undefined {
  return branches.find((branch) => branch.id === id);
}
