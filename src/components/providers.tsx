"use client";

import { createContext, useContext } from "react";
import { SessionProvider } from "next-auth/react";

export interface UniversitySettings {
  name: string;
  shortName: string;
  email: string;
  phone: string;
  address: string;
  locale: string;
  translations: Record<string, string>;
  applyUrl?: string;
  applyEnabled?: boolean;
  currencyCode?: string;
  roadblock_enabled?: string;
  roadblock_title?: string;
  roadblock_message?: string;
  roadblock_link?: string;
  roadblock_display_mode?: string;
  privacy_cookie_banner_enabled?: string;
  privacy_cookie_banner_title?: string;
  privacy_cookie_banner_message?: string;
  privacy_cookie_banner_policy_url?: string;
}

const SettingsContext = createContext<UniversitySettings | null>(null);

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  
  const t = (key: string, fallback: string) => {
    return context.translations?.[key] || fallback;
  };

  const formatPrice = (val: string | number) => {
    const currency = context.currencyCode || "LKR";
    const symbolMap: Record<string, string> = {
      USD: "$",
      LKR: "Rs. ",
      EUR: "€",
      GBP: "£",
      INR: "₹",
      AED: "AED ",
      AUD: "A$",
      CAD: "C$",
      SGD: "S$"
    };
    const symbol = symbolMap[currency] || "$";
    return `${symbol}${val}`;
  };

  return {
    ...context,
    t,
    formatPrice
  };
}

export function Providers({ 
  children,
  settings 
}: { 
  children: React.ReactNode;
  settings: UniversitySettings;
}) {
  return (
    <SessionProvider>
      <SettingsContext.Provider value={settings}>
        {children}
      </SettingsContext.Provider>
    </SessionProvider>
  );
}
