"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/libs/utils";

interface CopyButtonProps {
  textToCopy: string;
  className?: string;
}

export default function CopyButton({ textToCopy, className }: CopyButtonProps) {
  const { language } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const label = copied
    ? language === "es"
      ? "Copiado"
      : "Copied"
    : language === "es"
      ? "Copiar al portapapeles"
      : "Copy to clipboard";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer",
        copied
          ? "border-success/30 bg-success-soft text-success"
          : "border-border bg-muted/60 text-muted-foreground hover:border-primary/40 hover:bg-primary-soft hover:text-primary-text",
        className
      )}
    >
      {copied ? (
        <Check className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
