import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { cn } from "../utils/cn";

export function CopyButton({ textToCopy, className, text = "Copy", variant = "default" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!textToCopy) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const baseStyles = "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-700 disabled:pointer-events-none disabled:opacity-50";
  const variants = {
    default: "bg-indigo-600 text-white shadow hover:bg-indigo-700 h-9 px-4 py-2",
    outline: "border border-zinc-700 light:border-zinc-300 bg-zinc-900/50 light:bg-zinc-100 hover:bg-zinc-800 light:hover:bg-zinc-200 hover:text-zinc-50 light:hover:text-zinc-900 h-9 px-4 py-2 text-zinc-300 light:text-zinc-600",
    icon: "h-8 w-8 text-zinc-400 light:text-zinc-600 hover:bg-zinc-800 light:hover:bg-zinc-200 hover:text-zinc-50 light:hover:text-zinc-900 rounded"
  };

  return (
    <button
      onClick={handleCopy}
      className={cn(baseStyles, variants[variant], className)}
      title="Copy to clipboard"
    >
      {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
      {variant !== "icon" && <span className={copied ? "text-emerald-500" : ""}>{copied ? "Copied!" : text}</span>}
    </button>
  );
}
