export interface SiteProfileSettings {
  orgName: string;
  shortName: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  identitySummary: string;
  historyText: string;
  vision: string;
  missions: string[];
  values: { title: string; description: string }[];
  communityRoles: { title: string; description: string }[];
  arabicQuote: string;
  quoteTranslation: string;
  quoteSource: string;
}

export interface SiteContactSettings {
  address: string;
  phoneDkm: string;
  phoneAdmin: string;
  phoneRishlah: string;
  emailDkm: string;
  emailRishlah: string;
  instagramMasjid: string;
  instagramRishlah: string;
  googleMapsUrl: string;
  googleMapsEmbed: string;
  driveArchiveUrl: string;
  operationalHours: string;
  latitude: number;
  longitude: number;
}

export interface RishlahProgramItem {
  id: string;
  title: string;
  category: string;
  description: string;
  schedule: string;
}

export interface SiteRishlahSettings {
  name: string;
  fullName: string;
  motto: string;
  intro: string;
  vision: string;
  missions: string[];
  ageRange: string;
  recruitmentOpen: boolean;
  collaborationNote: string;
  programs: RishlahProgramItem[];
}

export interface OrganizationMember {
  id: number;
  role_title: string;
  division: string;
  person_name: string;
  photo_url: string;
  sort_order: number;
}

export interface ProgramItem {
  id: number;
  slug: string;
  title: string;
  category: "zis" | "sosial" | "pendidikan" | "layanan";
  summary: string;
  description: string;
  execution_info: string;
  cover_image: string;
  subprograms: string[];
  is_featured: number;
  sort_order: number;
}

export interface ArticleItem {
  id: number;
  slug: string;
  title: string;
  category:
    | "Kajian"
    | "Pendidikan"
    | "Sosial"
    | "Ramadhan"
    | "Hari Besar Islam"
    | "Materi Dakwah";
  excerpt: string;
  content: string;
  author: string;
  cover_image: string;
  published_at: string;
  is_featured: number;
}

export interface KajianEvent {
  id: number;
  title: string;
  speaker: string;
  category:
    | "Kajian Rutin"
    | "Ramadhan"
    | "Hari Besar Islam"
    | "Pendidikan Al-Quran"
    | "Sosial";
  schedule_day: string;
  schedule_time: string;
  event_date: string;
  location: string;
  description: string;
  is_active: number;
}

export interface AnnouncementItem {
  id: number;
  title: string;
  content: string;
  priority: "penting" | "informasi" | "agenda";
  published_at: string;
  is_active: number;
}

export interface GalleryItem {
  id: number;
  title: string;
  category:
    | "Arsitektur Masjid"
    | "Pendidikan Al-Quran"
    | "Kajian & Dakwah"
    | "Sosial Keumatan"
    | "Rishlah Corps";
  media_type: "image" | "video";
  media_url: string;
  thumbnail_url: string;
  description: string;
  event_date: string;
  is_featured: number;
}

export interface DonationChannel {
  id: number;
  bank_name: string;
  account_number: string;
  account_holder: string;
  category_note: string;
  qris_image_url: string;
  is_active: number;
}

export interface DonationCampaign {
  id: number;
  title: string;
  category: string;
  description: string;
  distribution_info: string;
  has_target: number;
  target_amount: number;
  collected_amount: number;
  is_active: number;
}

export interface TransparencyReport {
  id: number;
  period_label: string;
  category: string;
  inflow_amount: number;
  outflow_amount: number;
  balance_amount: number;
  summary: string;
  document_url: string;
  published_at: string;
}

export interface DonationConfirmation {
  id: number;
  donor_name: string;
  donor_phone: string;
  category: string;
  amount: number;
  transfer_date: string;
  notes: string;
  proof_url: string;
  status: "menunggu" | "terverifikasi" | "ditolak";
  created_at: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  created_at: string;
}

export interface RishlahApplication {
  id: number;
  applicant_type: "anggota" | "kolaborasi";
  full_name: string;
  age_or_org: string;
  phone: string;
  email: string;
  interest_area: string;
  message: string;
  status: "baru" | "dihubungi" | "diterima";
  created_at: string;
}
