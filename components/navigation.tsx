"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Code2,
  Cpu,
  Globe,
  Layers,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import Image from "next/image";
import { copy, useI18n } from "@/components/i18n";

export function Navigation() {
  const { locale, toggleLocale } = useI18n();
  const t = copy[locale].nav;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollY } = useScroll();
  const headerScale = useSpring(useTransform(scrollY, [0, 120], [1, 0.985]), {
    stiffness: 170,
    damping: 26,
  });

  const navItems = [
    {
      id: "home",
      number: "01",
      label: t.home,
      detail: locale === "pt" ? "O ponto de partida" : "The starting point",
      icon: Globe,
      position: "left-1/2 top-[11%] -translate-x-1/2",
    },
    {
      id: "services",
      number: "02",
      label: t.services,
      detail: locale === "pt" ? "O que construímos" : "What we build",
      icon: Layers,
      position: "left-[7%] top-[34%]",
    },
    {
      id: "work",
      number: "03",
      label: t.work,
      detail: locale === "pt" ? "Trabalho selecionado" : "Selected work",
      icon: Code2,
      position: "right-[7%] top-[34%]",
    },
    {
      id: "about",
      number: "04",
      label: t.about,
      detail: locale === "pt" ? "A forma como pensamos" : "How we think",
      icon: Cpu,
      position: "left-[16%] bottom-[10%]",
    },
    {
      id: "contact",
      number: "05",
      label: t.contact,
      detail: locale === "pt" ? "Vamos falar sobre a tua ideia" : "Let's talk about your idea",
      icon: Bot,
      position: "right-[16%] bottom-[10%]",
    },
  ];

  const activeIndex = Math.max(
    0,
    navItems.findIndex((item) => item.id === activeSection),
  );

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 16));

  useEffect(() => {
    const targets = navItems
      .map((item) => document.getElementById(item.id))
      .filter((target): target is HTMLElement => target !== null);

    if (!("IntersectionObserver" in window) || targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveSection(visible.target.id);
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
    // The section IDs are static; locale changes only affect their labels.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    const target = document.getElementById(id);
    setMenuOpen(false);
    window.requestAnimationFrame(() => {
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ scale: headerScale }}
        className={
          "fixed inset-x-0 top-0 z-50 origin-top transition-all duration-300 " +
          (scrolled || menuOpen
            ? "border-b border-white/[0.07] bg-[#050505]/90 shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-xl"
            : "bg-transparent")
        }
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex min-h-16 items-center justify-between gap-3">
            <a
              href="#home"
              onClick={(event) => {
                event.preventDefault();
                handleNavClick("home");
              }}
              className="group flex min-w-0 items-center gap-2.5 rounded-full py-2 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label="Silentra — início"
            >
              <motion.div
                whileHover={{ rotate: -5, scale: 1.06 }}
                className="relative h-7 w-7 shrink-0 overflow-hidden rounded-md"
              >
                <Image
                  src="/silentra-logo.png"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="28px"
                />
              </motion.div>
              <span className="text-sm font-semibold tracking-wide text-white transition-colors group-hover:text-[#b8b8b8]">
                Silentra
              </span>
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLocale}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/10 px-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#888] transition hover:border-white/20 hover:text-white sm:px-3"
                aria-label={locale === "pt" ? "Mudar idioma para inglês" : "Switch language to Portuguese"}
              >
                <span className={locale === "pt" ? "text-white" : ""}>PT</span>
                <span className="text-[#444]">/</span>
                <span className={locale === "en" ? "text-white" : ""}>EN</span>
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                className="group inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 text-white transition hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                aria-label={menuOpen ? (locale === "pt" ? "Fechar índice" : "Close index") : (locale === "pt" ? "Abrir índice de navegação" : "Open navigation index")}
                aria-expanded={menuOpen}
                aria-controls="site-index"
              >
                <span className="hidden text-[9px] font-semibold uppercase tracking-[0.18em] text-[#888] transition group-hover:text-white sm:inline">
                  {locale === "pt" ? "Índice" : "Index"}
                </span>
                <span className="font-mono text-xs tabular-nums text-white">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-[#555]">/</span>
                <span className="font-mono text-[10px] tabular-nums text-[#777]">05</span>
                <AnimatePresence initial={false} mode="wait">
                  <motion.span
                    key={menuOpen ? "close" : "open"}
                    initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex"
                  >
                    {menuOpen ? <X size={15} /> : <Menu size={15} />}
                  </motion.span>
                </AnimatePresence>
              </button>

              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  handleNavClick("contact");
                }}
                className="group hidden items-center gap-2 rounded-full border border-white/15 bg-white px-4 py-2.5 text-xs font-semibold text-black transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 sm:inline-flex"
              >
                {t.talk}
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-index"
            role="dialog"
            aria-modal="true"
            aria-labelledby="site-index-heading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#050505] px-4 pb-8 pt-24 sm:px-6 md:overflow-hidden lg:px-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(255,255,255,0.07),transparent_42%),linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[length:auto,56px_56px,56px_56px]"
            />
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto flex min-h-[calc(100dvh-8rem)] max-w-7xl flex-col"
            >
              <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.24em] text-[#666]">
                    SILENTRA / FIELD INDEX
                  </p>
                  <h2
                    id="site-index-heading"
                    className="text-balance text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl"
                  >
                    {locale === "pt" ? "Escolhe o próximo destino." : "Choose your next destination."}
                  </h2>
                </div>
                <span className="hidden font-mono text-[10px] tabular-nums text-[#666] sm:block">
                  {String(activeIndex + 1).padStart(2, "0")} — 05
                </span>
              </div>

              <div className="flex flex-1 items-center py-8 md:py-2">
                <div className="relative hidden min-h-[min(70vh,620px)] w-full md:block">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 1000 640"
                    preserveAspectRatio="xMidYMid meet"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <circle cx="500" cy="320" r="205" fill="none" stroke="rgba(255,255,255,0.07)" strokeDasharray="2 10" />
                    <circle cx="500" cy="320" r="145" fill="none" stroke="rgba(255,255,255,0.05)" />
                    {[
                      "M500 320 L500 72",
                      "M500 320 L145 225",
                      "M500 320 L855 225",
                      "M500 320 L250 545",
                      "M500 320 L750 545",
                    ].map((path, index) => (
                      <motion.path
                        key={path}
                        d={path}
                        fill="none"
                        stroke="rgba(255,255,255,0.18)"
                        strokeWidth="1"
                        strokeDasharray="4 7"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.65, delay: index * 0.08 }}
                      />
                    ))}
                    <circle cx="500" cy="320" r="5" fill="white" />
                  </svg>

                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/20 bg-[#090909]/90 shadow-[0_0_90px_rgba(255,255,255,0.06)]"
                  >
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#666]">S / 01</span>
                    <span className="mt-2 text-sm font-semibold tracking-[0.16em] text-white">SILENTRA</span>
                    <span className="mt-1 text-[8px] uppercase tracking-[0.22em] text-[#666]">Think · Design · Build</span>
                  </div>

                  {navItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.id}
                        href={"#" + item.id}
                        onClick={(event) => {
                          event.preventDefault();
                          handleNavClick(item.id);
                        }}
                        aria-current={activeSection === item.id ? "location" : undefined}
                        className={
                          "group absolute z-10 inline-flex min-w-[205px] items-center gap-3 rounded-2xl border px-4 py-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 " +
                          item.position +
                          (activeSection === item.id
                            ? " border-white/35 bg-white/[0.12] shadow-[0_10px_45px_rgba(255,255,255,0.08)]"
                            : " border-white/10 bg-[#090909]/85 hover:border-white/25 hover:bg-white/[0.07]")
                        }
                      >
                        <span className="font-mono text-[10px] tabular-nums text-[#777]">{item.number}</span>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#aaa] transition group-hover:text-white">
                          <Icon size={16} aria-hidden="true" />
                        </span>
                        <span className="flex min-w-0 flex-col">
                          <span className="text-sm font-medium text-white">{item.label}</span>
                          <span className="mt-0.5 text-[10px] text-[#777]">{item.detail}</span>
                        </span>
                        <ArrowUpRight size={13} className="ml-auto shrink-0 text-[#666] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>

                <div className="grid w-full grid-cols-2 gap-3 md:hidden">
                  {navItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.id}
                        href={"#" + item.id}
                        onClick={(event) => {
                          event.preventDefault();
                          handleNavClick(item.id);
                        }}
                        aria-current={activeSection === item.id ? "location" : undefined}
                        className={
                          "group flex min-h-32 flex-col justify-between rounded-2xl border p-4 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 " +
                          (item.id === "contact" ? "col-span-2" : "") +
                          (activeSection === item.id
                            ? " border-white/30 bg-white/[0.1]"
                            : " border-white/10 bg-white/[0.025] active:bg-white/[0.07]")
                        }
                      >
                        <span className="flex items-center justify-between">
                          <span className="font-mono text-[10px] text-[#777]">{item.number}</span>
                          <Icon size={17} className="text-[#aaa]" aria-hidden="true" />
                        </span>
                        <span className="mt-5 flex items-end justify-between gap-2">
                          <span>
                            <span className="block text-base font-medium text-white">{item.label}</span>
                            <span className="mt-1 block text-[10px] text-[#777]">{item.detail}</span>
                          </span>
                          <ArrowUpRight size={14} className="shrink-0 text-[#777]" aria-hidden="true" />
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a
                    href="https://wa.me/351965671355"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-[#aaa] transition hover:text-white"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a
                    href="tel:+351965671355"
                    className="inline-flex items-center gap-2 text-xs text-[#aaa] transition hover:text-white"
                  >
                    <Phone size={14} aria-hidden="true" />
                    +351 965 671 355
                  </a>
                  <a
                    href="mailto:support@silentra.me"
                    className="inline-flex items-center gap-2 text-xs text-[#aaa] transition hover:text-white"
                  >
                    <Mail size={14} aria-hidden="true" />
                    support@silentra.me
                  </a>
                </div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#555]">
                  {locale === "pt" ? "ESC para fechar" : "ESC to close"}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
