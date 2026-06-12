import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

type WhatsAppButtonProps = {
  label?: string;
  className?: string;
  variant?: "dark" | "light" | "outline";
};

const variants = {
  dark: "bg-brand-wine text-brand-cream hover:bg-brand-dark hover:shadow-soft",
  light: "bg-brand-cream text-brand-wine hover:bg-white hover:shadow-soft",
  outline:
    "border border-brand-gold/60 text-brand-cream hover:border-brand-cream hover:bg-brand-cream hover:text-brand-wine hover:shadow-gold"
};

export default function WhatsAppButton({
  label = site.ctas.whatsapp,
  className,
  variant = "dark"
}: WhatsAppButtonProps) {
  return (
    <Link
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] px-5 text-sm font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]",
        variants[variant],
        className
      )}
    >
      <MessageCircle aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
      {label}
    </Link>
  );
}
