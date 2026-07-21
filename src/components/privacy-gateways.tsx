"use client";

import { useState, useEffect } from "react";
import { X, ShieldAlert, AlertTriangle, ShieldCheck, CheckCircle2, ChevronRight, Settings } from "lucide-react";
import Link from "next/link";
import { useSettings } from "@/components/providers";

export function PrivacyGateways() {
  const settings = useSettings();

  // Settings mapping
  const roadblockEnabled = settings.roadblock_enabled === "true";
  const roadblockTitle = settings.roadblock_title || "Important Notice";
  const roadblockMessage = settings.roadblock_message || "";
  const roadblockLink = settings.roadblock_link || "";
  const roadblockDisplayMode = settings.roadblock_display_mode || "once";

  const cookieBannerEnabled = settings.privacy_cookie_banner_enabled === "true";
  const cookieBannerTitle = settings.privacy_cookie_banner_title || "Cookie Preferences";
  const cookieBannerMessage = settings.privacy_cookie_banner_message || "";
  const cookieBannerPolicyUrl = settings.privacy_cookie_banner_policy_url || "/about";

  // Client States
  const [showRoadblock, setShowRoadblock] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  const [showCookieCustomizer, setShowCookieCustomizer] = useState(false);

  // Cookie States
  const [essential, setEssential] = useState(true); // Always true
  const [analytics, setAnalytics] = useState(true);
  const [preferences, setPreferences] = useState(true);
  const [marketing, setMarketing] = useState(false);

  // Trigger effect on load
  useEffect(() => {
    // 1. Evaluate Roadblock Popup Display
    if (roadblockEnabled) {
      const storageKey = "tshe_roadblock_viewed";
      if (roadblockDisplayMode === "once") {
        const hasViewed = sessionStorage.getItem(storageKey);
        if (!hasViewed) {
          setShowRoadblock(true);
        }
      } else {
        setShowRoadblock(true);
      }
    }

    // 2. Evaluate Cookie Consent Banner
    if (cookieBannerEnabled) {
      const consentCookie = getCookie("cookie_consent_preferences");
      if (!consentCookie) {
        setShowCookieBanner(true);
      }
    }
  }, [roadblockEnabled, roadblockDisplayMode, cookieBannerEnabled]);

  // Cookie helper methods
  const getCookie = (name: string) => {
    if (typeof document === "undefined") return null;
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";").shift();
    return null;
  };

  const setConsentCookie = (prefs: {
    essential: boolean;
    analytics: boolean;
    preferences: boolean;
    marketing: boolean;
  }) => {
    document.cookie = `cookie_consent_preferences=${encodeURIComponent(
      JSON.stringify(prefs)
    )}; path=/; max-age=31536000; SameSite=Lax`;
  };

  // Google Consent Update
  const updateGoogleConsent = (prefs: {
    analytics: boolean;
    preferences: boolean;
    marketing: boolean;
  }) => {
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("consent", "update", {
        ad_storage: prefs.marketing ? "granted" : "denied",
        analytics_storage: prefs.analytics ? "granted" : "denied",
        ad_user_data: prefs.marketing ? "granted" : "denied",
        ad_personalization: prefs.marketing ? "granted" : "denied",
        functionality_storage: prefs.preferences ? "granted" : "denied",
        personalization_storage: prefs.preferences ? "granted" : "denied",
      });
    }
  };

  // Action Handlers
  const handleCloseRoadblock = () => {
    setShowRoadblock(false);
    if (roadblockDisplayMode === "once") {
      sessionStorage.setItem("tshe_roadblock_viewed", "true");
    }
  };

  const handleAcceptAllCookies = () => {
    const prefs = { essential: true, analytics: true, preferences: true, marketing: true };
    setConsentCookie(prefs);
    updateGoogleConsent(prefs);
    setShowCookieBanner(false);
    setShowCookieCustomizer(false);
  };

  const handleRejectAllCookies = () => {
    const prefs = { essential: true, analytics: false, preferences: false, marketing: false };
    setConsentCookie(prefs);
    updateGoogleConsent(prefs);
    setShowCookieBanner(false);
    setShowCookieCustomizer(false);
  };

  const handleSaveCustomCookies = () => {
    const prefs = { essential: true, analytics, preferences, marketing };
    setConsentCookie(prefs);
    updateGoogleConsent(prefs);
    setShowCookieBanner(false);
    setShowCookieCustomizer(false);
  };

  return (
    <>
      {/* 1. Roadblock Announcement Modal */}
      {showRoadblock && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-lg bg-white rounded-2xl border border-[var(--line)] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Header Accent */}
            <div className="h-2 bg-gradient-to-r from-[var(--brand-red)] to-amber-500" />
            
            <div className="p-6 sm:p-8 space-y-6">
              {/* Icon & Title */}
              <div className="flex items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                  <AlertTriangle size={24} />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-[var(--ink)] tracking-tight">
                    {roadblockTitle}
                  </h3>
                  <span className="text-[10px] text-[var(--muted)] font-bold uppercase tracking-widest">
                    Announcement
                  </span>
                </div>
              </div>

              {/* Message */}
              <p className="text-sm leading-relaxed text-[var(--muted)] whitespace-pre-line font-medium bg-gray-50 border border-[var(--line)] p-4 rounded-xl">
                {roadblockMessage}
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                {roadblockLink && (
                  <Link
                    href={roadblockLink}
                    onClick={handleCloseRoadblock}
                    className="flex-1 text-center bg-[var(--brand-blue)] hover:bg-blue-800 text-white py-3 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    Take Action <ChevronRight size={16} />
                  </Link>
                )}
                <button
                  onClick={handleCloseRoadblock}
                  className="flex-1 text-center bg-gray-100 hover:bg-gray-200 text-[var(--ink)] py-3 rounded-xl text-sm font-bold transition-colors"
                >
                  Close Notice
                </button>
              </div>
            </div>
            
            {/* Floating absolute close button */}
            <button
              onClick={handleCloseRoadblock}
              className="absolute top-4 right-4 p-1.5 bg-gray-50 hover:bg-gray-100 rounded-full border border-gray-200 text-gray-400 hover:text-gray-600 transition-colors"
              title="Close modal"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* 2. Privacy Cookie Consent Banner */}
      {showCookieBanner && !showCookieCustomizer && (
        <div className="fixed bottom-0 inset-x-0 z-40 p-4 sm:p-6 bg-white border-t border-[var(--line)] shadow-[0_-10px_30px_rgba(0,0,0,0.08)] animate-in slide-in-from-bottom duration-300">
          <div className="mx-auto max-w-7xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-4xl">
              <div className="flex items-center gap-2">
                <ShieldAlert className="text-[var(--brand-blue)]" size={18} />
                <h4 className="font-extrabold text-sm text-[var(--ink)] uppercase tracking-wider">{cookieBannerTitle}</h4>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted)] font-medium">
                {cookieBannerMessage}{" "}
                <Link href={cookieBannerPolicyUrl} className="text-[var(--brand-blue)] font-bold hover:underline">
                  Privacy Policy & Terms
                </Link>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0 w-full lg:w-auto">
              <button
                onClick={() => setShowCookieCustomizer(true)}
                className="flex-1 lg:flex-none text-center bg-gray-50 hover:bg-gray-100 border border-[var(--line)] text-[var(--ink)] px-5 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
              >
                <Settings size={14} /> Customize
              </button>
              <button
                onClick={handleRejectAllCookies}
                className="flex-1 lg:flex-none text-center bg-gray-100 hover:bg-gray-200 text-[var(--ink)] px-5 py-2.5 rounded-xl text-xs font-bold transition-colors"
              >
                Reject All
              </button>
              <button
                onClick={handleAcceptAllCookies}
                className="w-full lg:w-auto text-center bg-[var(--brand-blue)] hover:bg-blue-800 text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-colors shadow-sm"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Advanced Cookie Customization Modal */}
      {showCookieCustomizer && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-lg bg-white rounded-2xl border border-[var(--line)] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-5 border-b border-[var(--line)] bg-[var(--soft)] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-[var(--brand-blue)]" size={20} />
                <h3 className="font-extrabold text-sm text-[var(--ink)] uppercase tracking-wider">Customize Preferences</h3>
              </div>
              <button
                onClick={() => setShowCookieCustomizer(false)}
                className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Cookie Categories Details */}
            <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
              <p className="text-xs text-[var(--muted)] leading-relaxed font-medium">
                Configure your cookies preference. The choices made directly control Google Consent Mode v2 and user analytic storage parameters in compliance with PDPA (Sri Lanka) and ePrivacy directives.
              </p>

              <div className="space-y-4">
                {/* 1. Essential */}
                <div className="flex items-start justify-between gap-4 p-4 border border-[var(--line)] rounded-xl bg-gray-50">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                      Strictly Necessary <CheckCircle2 size={12} className="text-emerald-500" />
                    </span>
                    <p className="text-[10px] text-[var(--muted)] leading-normal font-semibold">
                      Required for website operations, routing, secure login sessions, and firewall systems. Cannot be disabled.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-not-allowed">
                    <input type="checkbox" disabled checked className="sr-only peer" />
                    <div className="w-9 h-5 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[var(--brand-blue)]"></div>
                  </label>
                </div>

                {/* 2. Analytics */}
                <div className="flex items-start justify-between gap-4 p-4 border border-[var(--line)] rounded-xl">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-[var(--ink)]">Performance & Analytics</span>
                    <p className="text-[10px] text-[var(--muted)] leading-normal font-semibold">
                      Enables page load measurement and Google Analytics trackers (G-BV6WWBLKPG) to study aggregate campus traffic.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={analytics}
                      onChange={(e) => setAnalytics(e.target.checked)}
                      className="sr-only peer" 
                    />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[var(--brand-blue)]"></div>
                  </label>
                </div>

                {/* 3. Functionality/Preferences */}
                <div className="flex items-start justify-between gap-4 p-4 border border-[var(--line)] rounded-xl">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-[var(--ink)]">Functional Preferences</span>
                    <p className="text-[10px] text-[var(--muted)] leading-normal font-semibold">
                      Remembers options like chosen language translation, settings filters, and panel toggles.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={preferences}
                      onChange={(e) => setPreferences(e.target.checked)}
                      className="sr-only peer" 
                    />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[var(--brand-blue)]"></div>
                  </label>
                </div>

                {/* 4. Marketing */}
                <div className="flex items-start justify-between gap-4 p-4 border border-[var(--line)] rounded-xl">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-[var(--ink)]">Targeting & Marketing</span>
                    <p className="text-[10px] text-[var(--muted)] leading-normal font-semibold">
                      Enables tracking across platforms for optimized advertisements and social media integrations.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={marketing}
                      onChange={(e) => setMarketing(e.target.checked)}
                      className="sr-only peer" 
                    />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[var(--brand-blue)]"></div>
                  </label>
                </div>
              </div>
            </div>

            {/* Customizer Actions */}
            <div className="p-4 border-t border-[var(--line)] bg-[var(--soft)] flex items-center justify-between gap-3 shrink-0">
              <button
                onClick={handleRejectAllCookies}
                className="text-xs font-bold text-[var(--muted)] hover:text-[var(--ink)] py-2 px-3 transition-colors"
              >
                Reject All
              </button>
              
              <div className="flex gap-2">
                <button
                  onClick={handleSaveCustomCookies}
                  className="bg-gray-100 hover:bg-gray-200 text-[var(--ink)] px-4 py-2 rounded-xl text-xs font-bold transition-colors"
                >
                  Save Selection
                </button>
                <button
                  onClick={handleAcceptAllCookies}
                  className="bg-[var(--brand-blue)] hover:bg-blue-800 text-white px-5 py-2 rounded-xl text-xs font-bold transition-colors shadow-sm"
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
