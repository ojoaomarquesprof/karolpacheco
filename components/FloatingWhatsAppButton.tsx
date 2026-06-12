import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export default function FloatingWhatsAppButton() {
  return (
    <Link
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={site.ctas.whatsapp}
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand-gold/35 bg-brand-wine/92 px-4 text-sm font-semibold text-brand-cream shadow-gold backdrop-blur transition-colors hover:bg-brand-dark sm:px-5"
    >
      <MessageCircle aria-hidden="true" className="h-5 w-5" />
      <span className="hidden sm:inline">{site.ctas.whatsapp}</span>
    </Link>
  );
}
