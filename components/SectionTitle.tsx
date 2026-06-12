import { cn } from "@/lib/utils";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionTitle({ eyebrow, title, text, align = "left", className }: SectionTitleProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-4 font-serif text-4xl font-medium leading-[0.98] text-brand-dark sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {text && <p className="mt-5 text-base leading-8 text-brand-muted sm:text-lg">{text}</p>}
    </div>
  );
}
