export const demoMember = {
  name: "คุณสุพัตรา ใจดี",
  email: "supattra.j@mail.com",
  phone: "086-552-3918",
  memberSince: "2025-03-14",
  points: 1250,
  tier: "Gold Member",
  tierNote: "ทุก 100 บาท = 1 แต้ม · ครบ 1,000 แต้ม แลกนวดเท้า 60 นาที",
};

export const demoCoupons = [
  { code: "BDAY300", label: "ส่วนลด 300 บาท เดือนเกิด (บริการ 1,000 บาทขึ้นไป)", expiresAt: "2026-12-31" },
  { code: "GOLDFOOT", label: "แลกนวดเท้า 60 นาที ฟรี (ใช้ 1,000 แต้ม)", expiresAt: "2027-03-31" },
];

export const demoBookingHistory = [
  {
    reference: "MH6KQ2",
    serviceName: "นวดน้ำมันอโรมา 90 นาที",
    date: "2026-10-18",
    time: "14:00",
    branchName: "สาขาทองหล่อ",
    status: "เสร็จสิ้น" as const,
  },
  {
    reference: "MH5TX8",
    serviceName: "นวดคลายออฟฟิศซินโดรม 60 นาที",
    date: "2026-11-06",
    time: "12:00",
    branchName: "สาขาอารีย์",
    status: "เสร็จสิ้น" as const,
  },
  {
    reference: "MH7BR4",
    serviceName: "แพ็กเกจ Mai Hom Signature",
    date: "2026-12-05",
    time: "13:00",
    branchName: "สาขาทองหล่อ",
    status: "รอเข้ารับบริการ" as const,
  },
];
