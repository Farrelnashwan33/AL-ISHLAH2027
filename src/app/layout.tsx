import type { Metadata } from "next";
import "./globals.css";
import { GlobalFooter } from "@/components/global/GlobalFooter";
import { GlobalNavbar } from "@/components/global/GlobalNavbar";
import { GlobalThemeProvider } from "@/components/global/GlobalThemeProvider";
import { PageTransition } from "@/components/global/PageTransition";
import { IlshaAssistantWidget } from "@/components/ilsha/IlshaAssistantWidget";
import { IntroController } from "@/components/intro/IntroController";
import { FormAriaSync } from "@/components/ui/FormAriaSync";
import { getSiteSettings } from "@/lib/cms";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      "https://ruang-islami-creative-alishlah.vercel.app"
  ),
  title: {
    default: "Masjid Al-Ishlah Soreang Indah | Pusat Pendidikan, Dakwah & Pemberdayaan Umat",
    template: "%s | Masjid Al-Ishlah Soreang Indah",
  },
  description:
    "Website resmi Masjid Al-Ishlah Soreang Indah, Kabupaten Bandung. Pusat pendidikan Al-Qur'an (KOBER/PAUD, DTA, Tahsin), dakwah, ZIS amanah, sosial keumatan Beras Perelek, dan Rishlah Corps.",
  keywords: [
    "Masjid Al-Ishlah Soreang Indah",
    "Masjid Al-Ishlah Bandung",
    "DKM Masjid Al-Ishlah",
    "Beras Perelek Soreang",
    "Rishlah Corps",
    "Jadwal Shalat Soreang Bandung",
    "ZIS Masjid Al-Ishlah",
  ],
  openGraph: {
    title: "Masjid Al-Ishlah Soreang Indah",
    description:
      "Membangun Umat, Menguatkan Peradaban. Pusat pendidikan, dakwah, kepedulian sosial, dan tumbuhnya generasi Islami di Soreang Indah.",
    type: "website",
    locale: "id_ID",
    images: ["/images/masjid-eksterior.jpg"],
  },
  icons: {
    icon: "/images/logo-alishlah.jpg",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { profile, contact } = await getSiteSettings();

  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        {/* MANDATORY FOUC-free color-scheme declaration + inline override sync (modern-web-guidance) */}
        <meta name="color-scheme" content="light dark" />
        {/* Critical initial visual preload (Modern Web Guidance: optimize-preload-priority) */}
        <link
          rel="preload"
          href="/images/masjid-eksterior.jpg"
          as="image"
          fetchPriority="high"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){document.querySelector('meta[name="color-scheme"]').content=s;}if(!sessionStorage.getItem("alishlah_grand_entrance_seen_v1")&&!location.pathname.startsWith("/admin")){document.documentElement.dataset.introPending="1";setTimeout(function(){delete document.documentElement.dataset.introPending;},1200);}}catch(e){}`,
          }}
        />
      </head>
      <body className="flex min-h-[100svh] flex-col antialiased">
        <GlobalThemeProvider>
          <IntroController>
            <FormAriaSync />
            <GlobalNavbar />
            <main id="main-content" className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <GlobalFooter profile={profile} contact={contact} />
            <IlshaAssistantWidget />
          </IntroController>
        </GlobalThemeProvider>
      </body>
    </html>
  );
}
