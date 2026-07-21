"use client";

import { Upload } from "lucide-react";
import { uploadMedia } from "@/app/actions/mediaActions";

export function MediaUploadForm() {
  return (
    <form action={uploadMedia} className="space-y-4">
      <label className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#105e8a] hover:bg-blue-50/20 transition-colors">
        <Upload className="text-gray-400 mb-2" size={24} />
        <span className="text-xs font-bold text-[#105e8a]">Choose File</span>
        <span className="text-[10px] text-gray-400 mt-1">PNG, JPG, WEBP or PDF</span>
        <input 
          type="file" 
          name="file" 
          required
          className="hidden" 
          onChange={(e) => {
            e.target.form?.requestSubmit();
          }}
        />
      </label>
    </form>
  );
}
