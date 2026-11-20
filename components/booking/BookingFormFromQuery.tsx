"use client";

import { useSearchParams } from "next/navigation";
import { BookingForm } from "@/components/booking/BookingForm";

/** Reads `?service=<slug>` on the client so the booking page can stay static. */
export function BookingFormFromQuery() {
  const searchParams = useSearchParams();
  const serviceSlug = searchParams.get("service") ?? undefined;
  return <BookingForm key={serviceSlug ?? "default"} defaultServiceSlug={serviceSlug} />;
}
