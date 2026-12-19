/**
 * Variation 2 (hospitality) feature models. Field names mirror the planned
 * Supabase tables in supabase/schema.sql.
 */

export type Segment = "Luxury" | "Upper upscale" | "Upscale" | "Lifestyle" | "Midscale" | "Resort";
export type ProjectType = "New build" | "Conversion" | "Renovation";
export type OpeningStatus = "Opened" | "Opening soon" | "Under construction" | "Announced";

export interface HotelOpening {
  id: string;
  hotel_name: string;
  group_name: string;
  location: string;
  rooms: number;
  segment: Segment;
  project_type: ProjectType;
  status: OpeningStatus;
  /** Free text, e.g. "Q2 2027" or a date. */
  expected_opening: string;
  /** Optional related story. */
  article_slug: string | null;
}

export interface Appointment {
  id: string;
  person_name: string;
  new_role: string;
  company: string;
  previous_role: string;
  location: string;
  announced_at: string; // ISO date
}

export type SupplierCategory =
  | "Technology & PMS"
  | "Furniture & FF&E"
  | "Linen & Textiles"
  | "F&B Equipment"
  | "Energy & Sustainability"
  | "Guest Amenities"
  | "Design & Architecture"
  | "Consulting & Services";

export interface Supplier {
  id: string;
  name: string;
  slug: string;
  category: SupplierCategory;
  summary: string;
  services: string[];
  headquarters: string;
  contact_email: string;
  is_featured: boolean;
}

export type EventType = "Webinar" | "Conference" | "Awards" | "Roundtable";

export interface HospitalityEvent {
  id: string;
  title: string;
  slug: string;
  type: EventType;
  starts_at: string; // ISO
  ends_at: string; // ISO
  location: string; // "Online" or a venue
  summary: string;
  topics: string[];
}

export interface IssueContentItem {
  title: string;
  section: string;
  page: number;
  article_slug: string | null;
}

export interface MagazineIssue {
  id: string;
  slug: string; // e.g. "december-2026"
  label: string; // e.g. "December 2026"
  theme: string;
  cover_image: string;
  published_at: string; // ISO
  editor_letter: string;
  contents: IssueContentItem[];
}

export type Department =
  | "Front Office"
  | "Food & Beverage"
  | "Housekeeping"
  | "Sales & Marketing"
  | "Revenue"
  | "Management"
  | "Engineering";

export interface JobListing {
  id: string;
  title: string;
  employer: string;
  location: string;
  department: Department;
  contract: "Full-time" | "Part-time" | "Seasonal";
  posted_at: string; // ISO
  summary: string;
  apply_email: string;
}
