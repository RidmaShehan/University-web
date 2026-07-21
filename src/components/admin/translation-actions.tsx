"use client";

import { Trash2 } from "lucide-react";
import { deleteTranslation } from "@/app/actions/translationActions";

export function TranslationActions({ 
  translationKey, 
  canDelete = true 
}: { 
  translationKey: string; 
  canDelete?: boolean;
}) {
  if (!canDelete) {
    return null;
  }

  return (
    <div className="flex items-center justify-end">
      <form 
        action={deleteTranslation}
        onSubmit={(e) => {
          if (!confirm(`Are you sure you want to delete all translations for key "${translationKey}"? This cannot be undone.`)) {
            e.preventDefault();
          }
        }}
      >
        <input type="hidden" name="key" value={translationKey} />
        <button
          type="submit"
          className="p-1.5 rounded hover:bg-red-50 text-gray-450 hover:text-red-600 transition-colors flex items-center justify-center"
          title="Delete Translations"
        >
          <Trash2 size={16} />
        </button>
      </form>
    </div>
  );
}
