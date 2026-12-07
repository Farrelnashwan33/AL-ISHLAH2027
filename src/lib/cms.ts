import { queryAll, queryOne } from "./db";
import {
  DEFAULT_CONTACT_SETTINGS,
  DEFAULT_PROFILE_SETTINGS,
  DEFAULT_RISHLAH_SETTINGS,
} from "./seed";
import type {
  AnnouncementItem,
  ArticleItem,
  ContactMessage,
  DonationCampaign,
  DonationChannel,
  DonationConfirmation,
  GalleryItem,
  KajianEvent,
  OrganizationMember,
  ProgramItem,
  RishlahApplication,
  SiteContactSettings,
  SiteProfileSettings,
  SiteRishlahSettings,
  TransparencyReport,
} from "./types";

async function getSettingJson<T>(key: string, fallback: T): Promise<T> {
  const row = await queryOne<{ value: string }>(
    "SELECT value FROM site_settings WHERE key = ?",
    [key]
  );
  if (!row) return fallback;
  try {
    return { ...fallback, ...JSON.parse(row.value) };
  } catch {
    return fallback;
  }
}

export async function getSiteSettings() {
  const [profile, contact, rishlah] = await Promise.all([
    getSettingJson<SiteProfileSettings>("profile", DEFAULT_PROFILE_SETTINGS),
    getSettingJson<SiteContactSettings>("contact", DEFAULT_CONTACT_SETTINGS),
    getSettingJson<SiteRishlahSettings>("rishlah", DEFAULT_RISHLAH_SETTINGS),
  ]);
  return { profile, contact, rishlah };
}

export async function getOrganizationMembers(): Promise<OrganizationMember[]> {
  return queryAll<OrganizationMember>(
    "SELECT * FROM organization_members ORDER BY sort_order ASC, id ASC"
  );
}

interface RawProgramRow {
  id: number;
  slug: string;
  title: string;
  category: "zis" | "sosial" | "pendidikan" | "layanan";
  summary: string;
  description: string;
  execution_info: string;
  cover_image: string;
  subprograms_json: string;
  is_featured: number;
  sort_order: number;
}

export async function getPrograms(): Promise<ProgramItem[]> {
  const rows = await queryAll<RawProgramRow>(
    "SELECT * FROM programs ORDER BY sort_order ASC, id ASC"
  );
  return rows.map((r) => {
    let subprograms: string[] = [];
    try {
      subprograms = JSON.parse(r.subprograms_json || "[]");
    } catch {
      subprograms = [];
    }
    return {
      id: r.id,
      slug: r.slug,
      title: r.title,
      category: r.category,
      summary: r.summary,
      description: r.description,
      execution_info: r.execution_info,
      cover_image: r.cover_image,
      subprograms,
      is_featured: r.is_featured,
      sort_order: r.sort_order,
    };
  });
}

export async function getArticles(): Promise<ArticleItem[]> {
  return queryAll<ArticleItem>(
    "SELECT * FROM articles ORDER BY published_at DESC, id DESC"
  );
}

export async function getArticleBySlug(
  slug: string
): Promise<ArticleItem | null> {
  return queryOne<ArticleItem>("SELECT * FROM articles WHERE slug = ?", [slug]);
}

export async function getKajianEvents(
  onlyActive = false
): Promise<KajianEvent[]> {
  if (onlyActive) {
    return queryAll<KajianEvent>(
      "SELECT * FROM events_kajian WHERE is_active = 1 ORDER BY id ASC"
    );
  }
  return queryAll<KajianEvent>("SELECT * FROM events_kajian ORDER BY id ASC");
}

export async function getAnnouncements(
  onlyActive = false
): Promise<AnnouncementItem[]> {
  if (onlyActive) {
    return queryAll<AnnouncementItem>(
      "SELECT * FROM announcements WHERE is_active = 1 ORDER BY published_at DESC, id DESC"
    );
  }
  return queryAll<AnnouncementItem>(
    "SELECT * FROM announcements ORDER BY published_at DESC, id DESC"
  );
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  return queryAll<GalleryItem>(
    "SELECT * FROM gallery_items ORDER BY is_featured DESC, event_date DESC, id DESC"
  );
}

export async function getDonationData(onlyActive = false) {
  const [channels, campaigns, reports, confirmations] = await Promise.all([
    queryAll<DonationChannel>(
      onlyActive
        ? "SELECT * FROM donation_channels WHERE is_active = 1 ORDER BY id ASC"
        : "SELECT * FROM donation_channels ORDER BY id ASC"
    ),
    queryAll<DonationCampaign>(
      onlyActive
        ? "SELECT * FROM donation_campaigns WHERE is_active = 1 ORDER BY id ASC"
        : "SELECT * FROM donation_campaigns ORDER BY id ASC"
    ),
    queryAll<TransparencyReport>(
      "SELECT * FROM transparency_reports ORDER BY published_at DESC, id DESC"
    ),
    queryAll<DonationConfirmation>(
      "SELECT * FROM donation_confirmations ORDER BY id DESC"
    ),
  ]);
  return { channels, campaigns, reports, confirmations };
}

export async function getInboxData() {
  const [contacts, rishlahApps] = await Promise.all([
    queryAll<ContactMessage>(
      "SELECT * FROM contact_messages ORDER BY id DESC"
    ),
    queryAll<RishlahApplication>(
      "SELECT * FROM rishlah_applications ORDER BY id DESC"
    ),
  ]);
  return { contacts, rishlahApps };
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
