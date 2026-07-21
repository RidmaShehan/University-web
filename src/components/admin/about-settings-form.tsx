"use client";

import { useState } from "react";
import { Save, Info, Users, Compass, Eye, Image as ImageIcon } from "lucide-react";

export function AboutSettingsForm({ initialSettings }: { initialSettings: any }) {
  const [activeTab, setActiveTab] = useState("hero");

  return (
    <div className="bg-white border border-[var(--line)] rounded-lg shadow-sm">
      {/* Tabs */}
      <div className="flex border-b border-[var(--line)] overflow-x-auto">
        {[
          { id: "hero", label: "Hero Banner", icon: ImageIcon },
          { id: "md", label: "MD Message", icon: Info },
          { id: "history", label: "History & Values", icon: Compass },
          { id: "leadership", label: "Leadership", icon: Users },
          { id: "facilities", label: "Facilities", icon: ImageIcon },
          { id: "cta", label: "CTA Banner", icon: Save },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-4 border-b-2 font-semibold text-sm transition-colors shrink-0 ${
                activeTab === tab.id
                  ? "border-[var(--brand-blue)] text-[var(--brand-blue)]"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200"
              }`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="p-6">
        {/* Tab: Hero Banner */}
        {activeTab === "hero" && (
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 text-base mb-2">Hero Section Settings</h3>
            
            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Hero Section Title
              <input
                name="about_hero_title"
                defaultValue={initialSettings.about_hero_title}
                className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                placeholder="e.g. Empowering global citizens..."
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Hero Section Subtitle
              <textarea
                name="about_hero_subtitle"
                defaultValue={initialSettings.about_hero_subtitle}
                rows={3}
                className="rounded-md border border-[var(--line)] p-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                placeholder="e.g. TSHE Campus is dedicated to..."
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Hero Background Image URL
              <input
                name="about_hero_image"
                defaultValue={initialSettings.about_hero_image}
                className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                placeholder="Image URL or local path"
              />
            </label>
          </div>
        )}

        {/* Tab: MD Message */}
        {activeTab === "md" && (
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 text-base mb-2">MD Message Settings</h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <label className="grid gap-2 text-sm font-semibold text-gray-700">
                Managing Director Name
                <input
                  name="about_md_name"
                  defaultValue={initialSettings.about_md_name}
                  className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                  placeholder="e.g. Sujee Wijewardhana"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-gray-700">
                MD Job Role / Designation
                <input
                  name="about_md_role"
                  defaultValue={initialSettings.about_md_role}
                  className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                  placeholder="e.g. Managing Director, TSHE Campus"
                />
              </label>
            </div>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              MD Image URL
              <input
                name="about_md_image"
                defaultValue={initialSettings.about_md_image}
                className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                placeholder="MD profile photo URL"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Academic Excellence Badge Text (blue card on MD picture)
              <input
                name="about_md_experience"
                defaultValue={initialSettings.about_md_experience}
                className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                placeholder="e.g. 15+ Years of Academic Excellence"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              MD Message Section Title
              <input
                name="about_md_title"
                defaultValue={initialSettings.about_md_title}
                className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                placeholder="e.g. Message from the Managing Director"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Message Paragraph 1
              <textarea
                name="about_md_message_1"
                defaultValue={initialSettings.about_md_message_1}
                rows={3}
                className="rounded-md border border-[var(--line)] p-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Message Paragraph 2
              <textarea
                name="about_md_message_2"
                defaultValue={initialSettings.about_md_message_2}
                rows={3}
                className="rounded-md border border-[var(--line)] p-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Message Paragraph 3
              <textarea
                name="about_md_message_3"
                defaultValue={initialSettings.about_md_message_3}
                rows={3}
                className="rounded-md border border-[var(--line)] p-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
              />
            </label>
          </div>
        )}

        {/* Tab: History & Core Values */}
        {activeTab === "history" && (
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 text-base mb-2">History & Core Values Settings</h3>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              History Section Title
              <input
                name="about_history_title"
                defaultValue={initialSettings.about_history_title}
                className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                placeholder="e.g. Institutional History"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              History Text Paragraph 1
              <textarea
                name="about_history_text_1"
                defaultValue={initialSettings.about_history_text_1}
                rows={3}
                className="rounded-md border border-[var(--line)] p-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              History Text Paragraph 2
              <textarea
                name="about_history_text_2"
                defaultValue={initialSettings.about_history_text_2}
                rows={3}
                className="rounded-md border border-[var(--line)] p-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Core Values Section Title
              <input
                name="about_values_title"
                defaultValue={initialSettings.about_values_title}
                className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                placeholder="e.g. Core Values"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Core Values Items (JSON List format)
              <textarea
                name="about_values_list"
                defaultValue={initialSettings.about_values_list}
                rows={8}
                className="rounded-md border border-[var(--line)] p-3 text-xs font-mono text-gray-600 outline-none focus:border-[var(--brand-blue)] bg-gray-50"
              />
            </label>
            <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">
              Format: <code>[{"{"} "title": "Integrity", "text": "Upholding high standards..." {"}"}]</code>
            </p>
          </div>
        )}

        {/* Tab: University Leadership */}
        {activeTab === "leadership" && (
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 text-base mb-2">Leadership Section Settings</h3>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Leadership Section Title
              <input
                name="about_leadership_title"
                defaultValue={initialSettings.about_leadership_title}
                className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                placeholder="e.g. University Leadership"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Leadership Section Subtitle
              <textarea
                name="about_leadership_subtitle"
                defaultValue={initialSettings.about_leadership_subtitle}
                rows={2}
                className="rounded-md border border-[var(--line)] p-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                placeholder="Section subtitle..."
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Leadership Members (JSON List format)
              <textarea
                name="about_leadership_members"
                defaultValue={initialSettings.about_leadership_members}
                rows={12}
                className="rounded-md border border-[var(--line)] p-3 text-xs font-mono text-gray-600 outline-none focus:border-[var(--brand-blue)] bg-gray-50"
              />
            </label>
            <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">
              Format: <code>[{"{"} "name": "Dr. Elizabeth", "role": "Principal", "desc": "Expert...", "avatar": "URL" {"}"}]</code>
            </p>
          </div>
        )}

        {/* Tab: Facilities */}
        {activeTab === "facilities" && (
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 text-base mb-2">Facilities Section Settings</h3>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Facilities Section Title
              <input
                name="about_facilities_title"
                defaultValue={initialSettings.about_facilities_title}
                className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                placeholder="e.g. World-Class Facilities"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Facilities Section Subtitle
              <textarea
                name="about_facilities_subtitle"
                defaultValue={initialSettings.about_facilities_subtitle}
                rows={2}
                className="rounded-md border border-[var(--line)] p-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                placeholder="Section subtitle..."
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Facilities Cards List (JSON format)
              <textarea
                name="about_facilities_list"
                defaultValue={initialSettings.about_facilities_list}
                rows={10}
                className="rounded-md border border-[var(--line)] p-3 text-xs font-mono text-gray-600 outline-none focus:border-[var(--brand-blue)] bg-gray-50"
              />
            </label>
            <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">
              Format: <code>[{"{"} "title": "Central Library", "image": "URL" {"}"}]</code>
            </p>
          </div>
        )}

        {/* Tab: CTA Banner */}
        {activeTab === "cta" && (
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 text-base mb-2">CTA Banner Settings</h3>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Banner Title
              <input
                name="about_cta_title"
                defaultValue={initialSettings.about_cta_title}
                className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                placeholder="e.g. Start Your Journey Today"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              Banner Subtext
              <textarea
                name="about_cta_text"
                defaultValue={initialSettings.about_cta_text}
                rows={2}
                className="rounded-md border border-[var(--line)] p-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                placeholder="CTA description..."
              />
            </label>

            <div className="grid sm:grid-cols-2 gap-4">
              <label className="grid gap-2 text-sm font-semibold text-gray-700">
                Prospectus Button Label
                <input
                  name="about_cta_prospectus_label"
                  defaultValue={initialSettings.about_cta_prospectus_label}
                  className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                  placeholder="e.g. Download Prospectus 2026"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-gray-700">
                Prospectus Redirect Link
                <input
                  name="about_cta_prospectus_url"
                  defaultValue={initialSettings.about_cta_prospectus_url}
                  className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                  placeholder="File path or URL"
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <label className="grid gap-2 text-sm font-semibold text-gray-700">
                Request Info Button Label
                <input
                  name="about_cta_info_label"
                  defaultValue={initialSettings.about_cta_info_label}
                  className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                  placeholder="e.g. Request Information"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-gray-700">
                Request Info Link
                <input
                  name="about_cta_info_url"
                  defaultValue={initialSettings.about_cta_info_url}
                  className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-gray-650 outline-none focus:border-[var(--brand-blue)]"
                  placeholder="e.g. /contact"
                />
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
