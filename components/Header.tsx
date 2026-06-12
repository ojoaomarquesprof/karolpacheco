"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 text-brand-cream",
        (scrolled || isOpen)
          ? "bg-[#1f1411]/95 backdrop-blur-md border-b border-brand-gold/15 shadow-soft py-0"
          : "bg-transparent border-b border-transparent py-4"
      )}
    >
      <div className={cn("page-shell flex items-center justify-between gap-6 transition-all duration-500", (scrolled || isOpen) ? "h-20" : "h-24 lg:h-32")}>
        <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <Image
            src={site.logo}
            alt={site.name}
            width={280}
            height={120}
            priority
            className={cn(
              "w-auto rounded-[2px] object-contain transition-all duration-500 hover:scale-[1.02]",
              (scrolled || isOpen) ? "h-14 lg:h-16" : "h-16 lg:h-24"
            )}
          />
        </Link>

        <nav aria-label="Menu principal" className="hidden items-center gap-8 lg:flex">
          {site.nav.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-2 text-sm font-medium text-brand-cream/78 transition-colors hover:text-brand-gold",
                  isActive && "text-brand-gold font-semibold"
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-px bg-brand-gold"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <Link
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden min-h-11 items-center gap-2 rounded-[6px] border border-brand-gold/50 px-4 text-sm font-semibold text-brand-cream transition-all duration-300 hover:bg-brand-gold hover:text-brand-dark hover:border-brand-gold hover:shadow-gold lg:inline-flex"
        >
          {site.ctas.primary}
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </Link>

        <button
          type="button"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-brand-gold/40 text-brand-cream transition-colors hover:border-brand-gold lg:hidden"
        >
          {isOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-brand-gold/15 bg-brand-dark/96 shadow-soft lg:hidden"
          >
            <nav aria-label="Menu principal mobile" className="page-shell flex flex-col py-6">
              {site.nav.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                  animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.3, ease: "easeOut" }}
                >
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block border-b border-brand-gold/10 py-4 font-serif text-3xl text-brand-cream transition-colors hover:text-brand-gold"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ delay: site.nav.length * 0.04 + 0.05 }}
              >
                <Link
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[6px] bg-brand-gold px-5 text-sm font-semibold text-brand-dark transition-transform hover:scale-[1.01]"
                >
                  {site.ctas.primary}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
