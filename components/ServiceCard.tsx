import {
  Building2,
  Check,
  ClipboardCheck,
  Compass,
  Hammer,
  Home,
  PanelsTopLeft
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import AnimatedReveal from "@/components/AnimatedReveal";
import type { Service } from "@/data/services";

type ServiceCardProps = {
  service: Service;
  index: number;
};

const iconMap: Record<string, LucideIcon> = {
  "projeto-arquitetonico": Compass,
  "projeto-de-interiores": Home,
  "fachadas-comerciais": PanelsTopLeft,
  "regularizacao-de-imoveis": ClipboardCheck,
  "consultoria-para-construcao": Building2,
  "acompanhamento-e-suporte-tecnico": Hammer
};

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = iconMap[service.slug] ?? Compass;

  return (
    <AnimatedReveal delay={Math.min(index * 0.05, 0.25)}>
      <article className="flex h-full flex-col rounded-[6px] border border-brand-dark/10 bg-white/58 p-6 shadow-soft sm:p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-wine text-brand-cream">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </div>
        <p className="mt-7 text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">{service.kicker}</p>
        <h3 className="mt-4 font-serif text-3xl font-medium leading-tight text-brand-dark">{service.title}</h3>
        <p className="mt-4 text-sm leading-7 text-brand-muted">{service.description}</p>
        <div className="mt-8 grid gap-3 border-t border-brand-dark/10 pt-6">
          {service.includes.map((item) => (
            <div key={item} className="flex items-center gap-3 text-sm text-brand-dark/78">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-gold/15 text-brand-wine">
                <Check aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
              {item}
            </div>
          ))}
        </div>
      </article>
    </AnimatedReveal>
  );
}
