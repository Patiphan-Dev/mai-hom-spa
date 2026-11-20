"use client";

import { useMemo, useState } from "react";
import { services, getServiceBySlug } from "@/lib/data/services";
import { branches } from "@/lib/data/branches";
import { therapists } from "@/lib/data/therapists";
import { getAvailableTimeSlots, generateBookingReference } from "@/lib/booking";
import { formatCurrency } from "@/lib/utils";
import { TimeSlotPicker } from "@/components/booking/TimeSlotPicker";
import { BookingSuccess } from "@/components/booking/BookingSuccess";
import { FormField, INPUT_CLASS } from "@/components/booking/FormField";
import type { BookingFormData } from "@/types";

const MAX_GUESTS = 4;

function createInitialForm(serviceSlug?: string): BookingFormData {
  const service = (serviceSlug && getServiceBySlug(serviceSlug)) || services[0];
  return {
    serviceSlug: service.slug,
    durationMinutes: service.durations[0].minutes,
    date: "",
    time: "",
    branchId: branches[0].id,
    therapistSlug: "",
    guests: 1,
    note: "",
  };
}

export function BookingForm({ defaultServiceSlug }: { defaultServiceSlug?: string }) {
  const [form, setForm] = useState<BookingFormData>(() => createInitialForm(defaultServiceSlug));
  const [reference, setReference] = useState<string | null>(null);

  const selectedService = getServiceBySlug(form.serviceSlug) ?? services[0];
  const timeSlots = useMemo(() => getAvailableTimeSlots(form.date, form.branchId), [form.date, form.branchId]);
  const branchTherapists = therapists.filter((therapist) => therapist.branchId === form.branchId);

  function update<K extends keyof BookingFormData>(key: K, value: BookingFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleServiceChange(slug: string) {
    const service = getServiceBySlug(slug) ?? services[0];
    setForm((prev) => ({ ...prev, serviceSlug: service.slug, durationMinutes: service.durations[0].minutes }));
  }

  function handleBranchChange(branchId: string) {
    setForm((prev) => ({ ...prev, branchId, therapistSlug: "", time: "" }));
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!form.date || !form.time) return;
    setReference(generateBookingReference());
  }

  if (reference) {
    return <BookingSuccess reference={reference} data={form} />;
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex max-w-2xl flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-[2fr_1fr]">
        <FormField label="เลือกบริการ">
          <select className={INPUT_CLASS} value={form.serviceSlug} onChange={(e) => handleServiceChange(e.target.value)}>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="ระยะเวลา">
          <select
            className={INPUT_CLASS}
            value={form.durationMinutes}
            onChange={(e) => update("durationMinutes", Number(e.target.value))}
          >
            {selectedService.durations.map((option) => (
              <option key={option.minutes} value={option.minutes}>
                {option.minutes} นาที · {formatCurrency(option.price)}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="สาขา">
          <select className={INPUT_CLASS} value={form.branchId} onChange={(e) => handleBranchChange(e.target.value)}>
            {branches.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="วันที่">
          <input
            type="date"
            className={INPUT_CLASS}
            value={form.date}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => update("date", e.target.value)}
          />
        </FormField>
      </div>

      <FormField label="เวลาที่ว่าง">
        <TimeSlotPicker slots={timeSlots} selected={form.time} onSelect={(time) => update("time", time)} />
      </FormField>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="นักบำบัด (ถ้าต้องการเลือก)">
          <select
            className={INPUT_CLASS}
            value={form.therapistSlug}
            onChange={(e) => update("therapistSlug", e.target.value)}
          >
            <option value="">ไม่ระบุ (ให้ทางร้านจัดให้)</option>
            {branchTherapists.map((therapist) => (
              <option key={therapist.slug} value={therapist.slug}>
                {therapist.name} · {therapist.specialties[0]}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="จำนวนผู้ใช้บริการ">
          <input
            type="number"
            min={1}
            max={MAX_GUESTS}
            className={INPUT_CLASS}
            value={form.guests}
            onChange={(e) => update("guests", Number(e.target.value))}
          />
        </FormField>
      </div>

      <FormField label="หมายเหตุ">
        <textarea
          className={INPUT_CLASS}
          rows={3}
          placeholder="เช่น ขอนักบำบัดหญิง / แพ้น้ำมันกลิ่นดอกไม้ / ปวดบ่าขวาเป็นพิเศษ"
          value={form.note}
          onChange={(e) => update("note", e.target.value)}
        />
      </FormField>

      <button
        type="submit"
        disabled={!form.date || !form.time}
        className="rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-40"
      >
        ส่งคำขอจองคิว
      </button>
    </form>
  );
}
