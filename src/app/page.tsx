import React from "react";
import { ImmersiveHomeExperience } from "@/components/home/ImmersiveHomeExperience";
import {
  getAnnouncements,
  getArticles,
  getDonationData,
  getGalleryItems,
  getKajianEvents,
  getPrograms,
  getSiteSettings,
} from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [
    { profile, contact, rishlah },
    programs,
    articles,
    kajianEvents,
    announcements,
    galleryItems,
    donationData,
  ] = await Promise.all([
    getSiteSettings(),
    getPrograms(),
    getArticles(),
    getKajianEvents(true),
    getAnnouncements(true),
    getGalleryItems(),
    getDonationData(true),
  ]);

  return (
    <ImmersiveHomeExperience
      profile={profile}
      contact={contact}
      rishlah={rishlah}
      programs={programs}
      articles={articles}
      kajianEvents={kajianEvents}
      announcements={announcements}
      galleryItems={galleryItems}
      primaryBank={donationData.channels[0] ?? null}
    />
  );
}
