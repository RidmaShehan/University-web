"use client";

import { Trash2 } from "lucide-react";
import { deleteProgramAction } from "@/app/actions/programActions";

export function ProgramDeleteButton({ 
  programId, 
  programTitle, 
  canDelete = true 
}: { 
  programId: string; 
  programTitle: string; 
  canDelete?: boolean;
}) {
  if (!canDelete) {
    return null;
  }

  return (
    <form 
      action={deleteProgramAction} 
      onSubmit={(e) => {
        if (!confirm(`Are you sure you want to delete the program "${programTitle}"? This cannot be undone.`)) {
          e.preventDefault();
        }
      }}
      className="inline"
    >
      <input type="hidden" name="id" value={programId} />
      <button 
        type="submit" 
        className="p-1.5 hover:text-red-600 transition-colors flex items-center justify-center" 
        title="Delete Program"
      >
        <Trash2 size={16} />
      </button>
    </form>
  );
}
