"use client";

import { useState } from "react";
import { Plus, Trash2, Globe, Building2, Mail, Phone, MapPin } from "lucide-react";

interface ContactCard {
  title: string;
  desc: string;
  phone: string;
  email: string;
}

interface IntlOffice {
  region: string;
  city: string;
}

interface ContactSettingsFormProps {
  initialSettings: {
    contact_hero_title: string;
    contact_hero_subtitle: string;
    contact_cards: string;
    contact_intl_offices: string;
    contact_tech_support_phone: string;
    contact_map_query: string;
  };
}

export function ContactSettingsForm({ initialSettings }: ContactSettingsFormProps) {
  // Parse initial values safely
  const parseJson = (str: string, fallback: any) => {
    try {
      return JSON.parse(str);
    } catch (e) {
      return fallback;
    }
  };

  const [heroTitle, setHeroTitle] = useState(initialSettings.contact_hero_title);
  const [heroSubtitle, setHeroSubtitle] = useState(initialSettings.contact_hero_subtitle);
  const [techSupportPhone, setTechSupportPhone] = useState(initialSettings.contact_tech_support_phone);
  const [mapQuery, setMapQuery] = useState(initialSettings.contact_map_query || "");

  const [cards, setCards] = useState<ContactCard[]>(() => parseJson(initialSettings.contact_cards, []));
  const [intlOffices, setIntlOffices] = useState<IntlOffice[]>(() => parseJson(initialSettings.contact_intl_offices, []));

  // Add Card State
  const [newCard, setNewCard] = useState<ContactCard>({ title: "", desc: "", phone: "", email: "" });
  // Add Office State
  const [newOffice, setNewOffice] = useState<IntlOffice>({ region: "", city: "" });

  const handleAddCard = () => {
    if (!newCard.title || !newCard.phone || !newCard.email) {
      alert("Please fill in Title, Phone, and Email");
      return;
    }
    setCards([...cards, newCard]);
    setNewCard({ title: "", desc: "", phone: "", email: "" });
  };

  const handleDeleteCard = (index: number) => {
    setCards(cards.filter((_, i) => i !== index));
  };

  const handleAddOffice = () => {
    if (!newOffice.region || !newOffice.city) {
      alert("Please fill in Region and City");
      return;
    }
    setIntlOffices([...intlOffices, newOffice]);
    setNewOffice({ region: "", city: "" });
  };

  const handleDeleteOffice = (index: number) => {
    setIntlOffices(intlOffices.filter((_, i) => i !== index));
  };

  return (
    <div className="rounded-lg border border-[var(--line)] bg-white p-5 xl:col-span-2 space-y-6">
      <h2 className="font-semibold text-[var(--ink)] text-lg border-b border-[var(--line)] pb-3">Contact Page Content</h2>
      
      {/* Hidden inputs to serialize data back to the server action */}
      <input type="hidden" name="contact_cards" value={JSON.stringify(cards)} />
      <input type="hidden" name="contact_intl_offices" value={JSON.stringify(intlOffices)} />

      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-[var(--ink)]">
          Contact Hero Title
          <input 
            name="contact_hero_title"
            value={heroTitle}
            onChange={(e) => setHeroTitle(e.target.value)}
            className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]" 
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-[var(--ink)]">
          Tech Support Phone Number
          <input 
            name="contact_tech_support_phone"
            value={techSupportPhone}
            onChange={(e) => setTechSupportPhone(e.target.value)}
            className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]" 
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-[var(--ink)] md:col-span-2">
          Contact Hero Subtitle
          <textarea 
            name="contact_hero_subtitle"
            rows={2}
            value={heroSubtitle}
            onChange={(e) => setHeroSubtitle(e.target.value)}
            className="rounded-md border border-[var(--line)] p-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]" 
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-[var(--ink)] md:col-span-2">
          Google Maps Pinned Location (Address, Coordinates, or Embed Link)
          <input 
            name="contact_map_query"
            value={mapQuery}
            onChange={(e) => setMapQuery(e.target.value)}
            placeholder="e.g. 1600 Amphitheatre Pkwy, Mountain View, CA or paste map URL / iframe"
            className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]" 
          />
        </label>
      </div>

      {/* Contact Cards Section */}
      <div className="space-y-4 border-t border-[var(--line)] pt-6">
        <h3 className="text-sm font-bold text-[var(--ink)] uppercase tracking-wider">Department Contacts</h3>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((card, i) => (
            <div key={i} className="border border-[var(--line)] rounded-lg p-4 bg-[var(--soft)] relative group">
              <button 
                type="button"
                onClick={() => handleDeleteCard(i)}
                className="absolute top-2 right-2 text-gray-400 hover:text-red-600 transition-colors p-1"
                title="Delete Department"
              >
                <Trash2 size={16} />
              </button>
              <div className="font-bold text-sm text-[var(--ink)] pr-6 mb-1">{card.title}</div>
              <div className="text-xs text-[var(--muted)] leading-relaxed mb-3">{card.desc || "No description provided."}</div>
              <div className="space-y-1 text-xs text-[var(--ink)] font-semibold border-t border-[var(--line)] pt-2 mt-2">
                <div className="flex items-center gap-1.5"><Phone size={12} className="text-[var(--brand-red)]" /> {card.phone}</div>
                <div className="flex items-center gap-1.5"><Mail size={12} className="text-[var(--brand-red)]" /> {card.email}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Card Form */}
        <div className="bg-gray-50 border border-[var(--line)] rounded-lg p-4 space-y-4">
          <div className="text-xs font-bold text-[var(--ink)] uppercase">Add New Department Contact</div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <input 
              type="text" 
              placeholder="Department Name (e.g. Finance)" 
              value={newCard.title}
              onChange={(e) => setNewCard({...newCard, title: e.target.value})}
              className="h-10 rounded border border-[var(--line)] px-3 text-xs outline-none bg-white focus:border-[var(--brand-blue)]"
            />
            <input 
              type="text" 
              placeholder="Short Description" 
              value={newCard.desc}
              onChange={(e) => setNewCard({...newCard, desc: e.target.value})}
              className="h-10 rounded border border-[var(--line)] px-3 text-xs outline-none bg-white focus:border-[var(--brand-blue)]"
            />
            <input 
              type="text" 
              placeholder="Phone (e.g. +1 555-0199)" 
              value={newCard.phone}
              onChange={(e) => setNewCard({...newCard, phone: e.target.value})}
              className="h-10 rounded border border-[var(--line)] px-3 text-xs outline-none bg-white focus:border-[var(--brand-blue)]"
            />
            <input 
              type="email" 
              placeholder="Email (e.g. finance@uni.edu)" 
              value={newCard.email}
              onChange={(e) => setNewCard({...newCard, email: e.target.value})}
              className="h-10 rounded border border-[var(--line)] px-3 text-xs outline-none bg-white focus:border-[var(--brand-blue)]"
            />
          </div>
          <button 
            type="button" 
            onClick={handleAddCard}
            className="flex items-center gap-1.5 bg-[var(--brand-blue)] text-white px-3.5 py-1.5 rounded text-xs font-bold hover:bg-blue-800 transition-colors"
          >
            <Plus size={14} /> Add Department
          </button>
        </div>
      </div>

      {/* International Offices Section */}
      <div className="space-y-4 border-t border-[var(--line)] pt-6">
        <h3 className="text-sm font-bold text-[var(--ink)] uppercase tracking-wider">International Offices</h3>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {intlOffices.map((office, i) => (
            <div key={i} className="border border-[var(--line)] rounded-lg p-4 bg-[var(--soft)] relative group flex items-center justify-between">
              <div>
                <div className="font-bold text-xs text-[var(--brand-blue)]">{office.region}</div>
                <div className="text-xs text-[var(--ink)] flex items-center gap-1 mt-1 font-semibold">
                  <MapPin size={12} className="text-gray-400" /> {office.city}
                </div>
              </div>
              <button 
                type="button"
                onClick={() => handleDeleteOffice(i)}
                className="text-gray-400 hover:text-red-600 transition-colors p-1"
                title="Delete Office"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Add Office Form */}
        <div className="bg-gray-50 border border-[var(--line)] rounded-lg p-4 space-y-4">
          <div className="text-xs font-bold text-[var(--ink)] uppercase">Add New International Office</div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <input 
              type="text" 
              placeholder="Region (e.g. East Asia)" 
              value={newOffice.region}
              onChange={(e) => setNewOffice({...newOffice, region: e.target.value})}
              className="h-10 rounded border border-[var(--line)] px-3 text-xs outline-none bg-white focus:border-[var(--brand-blue)]"
            />
            <input 
              type="text" 
              placeholder="City, Country (e.g. Tokyo, Japan)" 
              value={newOffice.city}
              onChange={(e) => setNewOffice({...newOffice, city: e.target.value})}
              className="h-10 rounded border border-[var(--line)] px-3 text-xs outline-none bg-white focus:border-[var(--brand-blue)]"
            />
            <button 
              type="button" 
              onClick={handleAddOffice}
              className="h-10 flex items-center justify-center gap-1.5 bg-[var(--brand-blue)] text-white rounded text-xs font-bold hover:bg-blue-800 transition-colors px-4"
            >
              <Plus size={14} /> Add Office
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
