import { useState } from "react";

export default function CopyButton({ text, className = "" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback pour navigateurs sans Clipboard API
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border transition-all ${
        copied
          ? "border-emerald-500 bg-emerald-50 text-emerald-700"
          : "border-slate-200 hover:border-slate-300 text-slate-500 hover:text-slate-700"
      } ${className}`}
    >
      {copied ? "✓ Copié" : "📋 Copier"}
    </button>
  );
}
