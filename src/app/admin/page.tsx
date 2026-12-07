import type { Metadata } from "next";
import React from "react";
import { AdminLoginView } from "@/components/admin/AdminLoginView";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAdminSession } from "@/lib/auth";
import {
  getAnnouncements,
  getArticles,
  getDonationData,
  getGalleryItems,
  getInboxData,
  getKajianEvents,
  getOrganizationMembers,
  getPrograms,
  getSiteSettings,
} from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard Admin CMS",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session) {
    return <AdminLoginView />;
  }

  const [
    { profile, contact, rishlah },
    members,
    programs,
    articles,
    kajianEvents,
    announcements,
    galleryItems,
    donationData,
    inboxData,
  ] = await Promise.all([
    getSiteSettings(),
    getOrganizationMembers(),
    getPrograms(),
    getArticles(),
    getKajianEvents(false),
    getAnnouncements(false),
    getGalleryItems(),
    getDonationData(false),
    getInboxData(),
  ]);

  return (
    <AdminShell
      username={session.username}
      profile={profile}
      contact={contact}
      rishlah={rishlah}
      members={members}
      programs={programs}
      articles={articles}
      kajianEvents={kajianEvents}
      announcements={announcements}
      galleryItems={galleryItems}
      channels={donationData.channels}
      campaigns={donationData.campaigns}
      reports={donationData.reports}
      confirmations={donationData.confirmations}
      contacts={inboxData.contacts}
      rishlahApps={inboxData.rishlahApps}
    />
  );
}
