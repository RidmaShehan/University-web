import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import "./globals.css";
import { Providers } from "@/components/providers";
import { prisma } from "@/lib/prisma";
import { university as defaultUniversity } from "@/lib/data";
import Script from "next/script";
import { PrivacyGateways } from "@/components/privacy-gateways";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Northbridge International University",
  description:
    "A clean, modern university website and admin panel built with Next.js.",
};

const fetchSettingsMap = unstable_cache(
  async () => {
    const settings = await prisma.setting.findMany();
    return settings.reduce((acc: Record<string, string>, s: any) => {
      acc[s.key] = s.value;
      return acc;
    }, {} as Record<string, string>);
  },
  ["site-settings-map"],
  { revalidate: 3600, tags: ["settings"] }
);

const fetchTranslationsMap = cache(async (locale: string) => {
  return unstable_cache(
    async () => {
      const translations = await prisma.translation.findMany({
        where: { locale }
      });
      return translations.reduce((acc: Record<string, string>, t: any) => {
        acc[t.key] = t.value;
        return acc;
      }, {} as Record<string, string>);
    },
    [`site-translations-map-${locale}`],
    { revalidate: 3600, tags: ["translations"] }
  )();
});


async function getSettings() {
  const cookieStore = await cookies();
  const locale = cookieStore.get("lang")?.value || "en";

  let universitySettings: any = defaultUniversity;
  let translationsMap: Record<string, string> = {};

  try {
    const settingsMap = await fetchSettingsMap();
    
    universitySettings = {
      name: settingsMap["name"] || defaultUniversity.name,
      shortName: settingsMap["shortName"] || defaultUniversity.shortName,
      tagline: settingsMap["tagline"] || defaultUniversity.tagline || "",
      email: settingsMap["email"] || defaultUniversity.email,
      phone: settingsMap["phone"] || defaultUniversity.phone,
      address: settingsMap["address"] || defaultUniversity.address,
      applyUrl: settingsMap["apply_url"] || "/apply",
      applyEnabled: settingsMap["apply_enabled"] !== "false",
      currencyCode: settingsMap["currency_code"] || "LKR",
      roadblock_enabled: settingsMap["roadblock_enabled"] || "false",
      roadblock_title: settingsMap["roadblock_title"] || "Important Notice",
      roadblock_message: settingsMap["roadblock_message"] || "",
      roadblock_link: settingsMap["roadblock_link"] || "",
      roadblock_display_mode: settingsMap["roadblock_display_mode"] || "once",
      privacy_cookie_banner_enabled: settingsMap["privacy_cookie_banner_enabled"] || "true",
      privacy_cookie_banner_title: settingsMap["privacy_cookie_banner_title"] || "Cookie Preferences",
      privacy_cookie_banner_message: settingsMap["privacy_cookie_banner_message"] || "",
      privacy_cookie_banner_policy_url: settingsMap["privacy_cookie_banner_policy_url"] || "/about",
    };

    translationsMap = await fetchTranslationsMap(locale);

  } catch (error) {
    console.error("Layout settings fetch failed:", error);
  }
  
  return {
    ...universitySettings,
    locale,
    translations: translationsMap
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSettings();

  return (
    <html
      lang={settings.locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Google Analytics & Advanced Consent Mode v2 setup */}
        <Script id="google-consent-init" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            
            var consent = {
              ad_storage: 'denied',
              analytics_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              functionality_storage: 'denied',
              personalization_storage: 'denied',
              security_storage: 'granted'
            };
            
            try {
              var cookies = document.cookie.split(';');
              for (var i = 0; i < cookies.length; i++) {
                var parts = cookies[i].split('=');
                if (parts[0].trim() === 'cookie_consent_preferences') {
                  var saved = JSON.parse(decodeURIComponent(parts[1]));
                  if (saved) {
                    consent.ad_storage = saved.marketing ? 'granted' : 'denied';
                    consent.ad_user_data = saved.marketing ? 'granted' : 'denied';
                    consent.ad_personalization = saved.marketing ? 'granted' : 'denied';
                    consent.analytics_storage = saved.analytics ? 'granted' : 'denied';
                    consent.functionality_storage = saved.preferences ? 'granted' : 'denied';
                    consent.personalization_storage = saved.preferences ? 'granted' : 'denied';
                  }
                  break;
                }
              }
            } catch (e) {
              console.error("Error reading initial consent", e);
            }
            
            gtag('consent', 'default', consent);
            gtag('js', new Date());
            gtag('config', 'G-BV6WWBLKPG');
          `}
        </Script>
        <Script 
          src="https://www.googletagmanager.com/gtag/js?id=G-BV6WWBLKPG"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers settings={settings}>
          {children}
          <PrivacyGateways />
        </Providers>
      </body>
    </html>
  );
}

