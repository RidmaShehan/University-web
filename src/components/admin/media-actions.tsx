"use client";

import { useState } from "react";
import { Trash2, Link2, Check } from "lucide-react";
import { deleteMedia } from "@/app/actions/mediaActions";

export function MediaActions({ 
  filename, 
  url, 
  canDelete = true 
}: { 
  filename: string; 
  url: string; 
  canDelete?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="flex items-center justify-end gap-1.5 border-t border-gray-100 pt-2.5 mt-2">
      {/* Copy Button */}
      <button
        type="button"
        onClick={handleCopy}
        className={`p-1.5 rounded transition-colors flex items-center justify-center ${
          copied 
            ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100" 
            : "hover:bg-gray-100 text-gray-500 hover:text-gray-900"
        }`}
        title={copied ? "Copied!" : "Copy Link"}
      >
        {copied ? <Check size={16} /> : <Link2 size={16} />}
      </button>

      {/* Delete Form */}
      {canDelete && (
        <form 
          action={deleteMedia}
          onSubmit={(e) => {
            if (!confirm("Are you sure you want to delete this file permanently? This cannot be undone.")) {
              e.preventDefault();
            }
          }}
        >
          <input type="hidden" name="filename" value={filename} />
          <button
            type="submit"
            className="p-1.5 rounded hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors flex items-center justify-center"
            title="Delete File"
          >
            <Trash2 size={16} />
          </button>
        </form>
      )}
    </div>
  );
}
