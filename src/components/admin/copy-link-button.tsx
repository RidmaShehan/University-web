"use client";

import { useState } from "react";
import { Link2, Check } from "lucide-react";

export function CopyLinkButton({ url }: { url: string }) {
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
  );
}
