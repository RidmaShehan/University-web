import { prisma } from "@/lib/prisma";

export const LOCALES = ["en", "es", "fr"] as const;
export type Locale = typeof LOCALES[number];

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  es: "Español (Spanish)",
  fr: "Français (French)"
};

export const DEFAULT_LOCALE: Locale = "en";

// Seed translations for production feel out-of-the-box
export const SEED_TRANSLATIONS: { key: string; locale: Locale; value: string }[] = [
  { key: "nav.home", locale: "en", value: "Home" },
  { key: "nav.home", locale: "es", value: "Inicio" },
  { key: "nav.home", locale: "fr", value: "Accueil" },

  { key: "nav.about", locale: "en", value: "About Us" },
  { key: "nav.about", locale: "es", value: "Sobre Nosotros" },
  { key: "nav.about", locale: "fr", value: "À Propos" },

  { key: "nav.programs", locale: "en", value: "Programs" },
  { key: "nav.programs", locale: "es", value: "Programas" },
  { key: "nav.programs", locale: "fr", value: "Programmes" },

  { key: "nav.admissions", locale: "en", value: "Admissions" },
  { key: "nav.admissions", locale: "es", value: "Admisiones" },
  { key: "nav.admissions", locale: "fr", value: "Admissions" },

  { key: "nav.contact", locale: "en", value: "Contact" },
  { key: "nav.contact", locale: "es", value: "Contacto" },
  { key: "nav.contact", locale: "fr", value: "Contact" },

  { key: "btn.apply", locale: "en", value: "Apply Now" },
  { key: "btn.apply", locale: "es", value: "Aplicar Ahora" },
  { key: "btn.apply", locale: "fr", value: "Postuler" },

  { key: "btn.learn_more", locale: "en", value: "Learn More" },
  { key: "btn.learn_more", locale: "es", value: "Saber Más" },
  { key: "btn.learn_more", locale: "fr", value: "En savoir plus" },

  { key: "footer.rights", locale: "en", value: "All Rights Reserved." },
  { key: "footer.rights", locale: "es", value: "Todos los derechos reservados." },
  { key: "footer.rights", locale: "fr", value: "Tous droits réservés." }
];

export async function getTranslation(
  locale: string,
  key: string,
  fallbackValue: string
): Promise<string> {
  const activeLocale = LOCALES.includes(locale as Locale) ? (locale as Locale) : DEFAULT_LOCALE;

  try {
    // 1. Try target locale
    const record = await prisma.translation.findUnique({
      where: {
        locale_key: {
          locale: activeLocale,
          key
        }
      }
    });

    if (record && record.value.trim().length > 0) {
      return record.value;
    }

    // 2. Fall back to English if target locale value is empty
    if (activeLocale !== DEFAULT_LOCALE) {
      const fallbackRecord = await prisma.translation.findUnique({
        where: {
          locale_key: {
            locale: DEFAULT_LOCALE,
            key
          }
        }
      });
      if (fallbackRecord && fallbackRecord.value.trim().length > 0) {
        return fallbackRecord.value;
      }
    }
  } catch (err) {
    console.error(`Error querying translation for key ${key}:`, err);
  }

  // 3. Fall back to original mock text
  return fallbackValue;
}

// Seed helper to populate empty translations
export async function seedTranslationsIfNeeded() {
  try {
    const count = await prisma.translation.count();
    if (count === 0) {
      for (const item of SEED_TRANSLATIONS) {
        await prisma.translation.create({
          data: item
        });
      }
      console.log("Seeded translation entries successfully.");
    }
  } catch (e) {
    console.error("Failed to seed translations:", e);
  }
}
