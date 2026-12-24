"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { copy, useI18n } from "@/components/i18n";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export function Hero() {
  const { locale } = useI18n();
  const t = copy[locale].hero;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const logoY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const logoScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const logoRotate = useTransform(scrollYProgress, [0, 1], [0, 4]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[92svh] items-center overflow-hidden bg-grid"
      aria-label={
        locale === "pt" ? "Introdução à Silentra" : "Silentra introduction"
      }
    >
      <motion.div
        aria-hidden="true"
        style={{ y: gridY }}
        className="pointer-events-none absolute inset-0 opacity-70"
      >
        <div className="absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0%,transparent_68%)]" />
        <div className="absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.02)_0%,transparent_68%)]" />
      </motion.div>
      <div className="mx-auto w-full max-w-7xl px-4 pb-14 pt-24 sm:px-6 sm:pb-20 lg:px-8 lg:pt-28">
        <motion.div
          style={{ opacity }}
          className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(360px,0.98fr)] lg:gap-10"
        >
          <motion.div
            style={{ y: contentY }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex max-w-2xl flex-col gap-7"
          >
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.035] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#a0a0a0]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-white/70"
                  aria-hidden="true"
                />
                {t.badge}
              </span>
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-3">
              <h1 className="max-w-3xl text-balance text-[clamp(3.25rem,8vw,6.9rem)] font-semibold leading-[0.93] tracking-[-0.055em] text-white lg:text-[clamp(3.5rem,5.3vw,5.25rem)]">
                {t.title}
              </h1>
              <p className="max-w-xl text-pretty text-base leading-7 text-[#8e8e8e] sm:text-lg sm:leading-8">
                {t.body}
              </p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:px-6"
              >
                {t.contact}
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="https://www.instagram.com/silentra.barbers/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-3 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 sm:px-6"
              >
                <MessageCircle size={16} aria-hidden="true" />
                {t.instagram}
              </a>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="grid max-w-xl grid-cols-3 gap-3 border-t border-white/[0.07] pt-5 sm:gap-7"
            >
              {t.stats.map(([value, label]) => (
                <div key={label} className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-white sm:text-base">
                    {value}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.12em] text-[#656565] sm:text-[10px]">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            style={{ y: logoY, scale: logoScale, rotate: logoRotate }}
            className="hidden justify-center sm:flex lg:justify-end"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 scale-125 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)] blur-2xl"
              />
              <div className="relative h-[clamp(250px,56vw,420px)] w-[clamp(250px,56vw,420px)] overflow-hidden rounded-[2rem] border border-white/[0.07] bg-[#080808] shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
                <Image
                  src="/silentra-logo.png"
                  alt="Silentra"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 56vw, 420px"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      <motion.a
        href="#services"
        onClick={(e) => {
          e.preventDefault();
          document
            .querySelector("#services")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
        style={{ opacity }}
        className="group absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#666] transition hover:text-white sm:flex"
        aria-label={locale === "pt" ? "Ver serviços" : "View services"}
      >
        <span>{locale === "pt" ? "Explorar" : "Explore"}</span>
        <ArrowDown
          size={13}
          className="transition-transform group-hover:translate-y-1"
          aria-hidden="true"
        />
      </motion.a>
    </section>
  );
}
