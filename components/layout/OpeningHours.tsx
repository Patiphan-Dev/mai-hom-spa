import { business } from "@/lib/business";

/** Opening hours list shared by footer, map section and contact page. */
export function OpeningHours({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-col gap-1 text-sm ${className}`}>
      {business.openHours.map((slot) => (
        <li key={slot.day}>
          {slot.day}: {slot.hours}
        </li>
      ))}
      <li>{business.lastBooking}</li>
    </ul>
  );
}
