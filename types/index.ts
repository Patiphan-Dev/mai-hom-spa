import type { MediaId } from "@/lib/media/ids";

export type ServiceCategory = "massage" | "spa" | "treatment" | "package";

export interface ServiceDurationOption {
  minutes: number;
  price: number;
}

export interface Service {
  slug: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  description: string;
  image: MediaId;
  durations: ServiceDurationOption[];
  startingPrice: number;
  /** Extra pricing context, e.g. "ราคาสำหรับ 2 ท่าน". */
  priceNote?: string;
  steps: string[];
  benefits: string[];
  precautions: string[];
  relatedSlugs: string[];
  popular?: boolean;
}

export interface Therapist {
  slug: string;
  name: string;
  photo: MediaId;
  photoAlt: string;
  yearsExperience: number;
  specialties: string[];
  certifications: string[];
  languages: string[];
  bio: string;
  schedule: string;
  branchId: string;
}

export interface Review {
  id: string;
  customerName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  serviceSlug: string;
  date: string;
}

export interface Promotion {
  slug: string;
  title: string;
  description: string;
  discountLabel: string;
  validUntil: string;
  image: MediaId;
  terms: string[];
}

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: BlogSection[];
  coverImage: MediaId;
  publishedAt: string;
  readMinutes: number;
  tags: string[];
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  landmark: string;
  mapUrl: string;
  parking: string;
  rooms: string;
}

export interface GalleryImage {
  id: string;
  category: "atmosphere" | "room" | "facility";
  caption: string;
  image: MediaId;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BookingFormData {
  serviceSlug: string;
  durationMinutes: number;
  date: string;
  time: string;
  branchId: string;
  therapistSlug?: string;
  guests: number;
  note?: string;
}
