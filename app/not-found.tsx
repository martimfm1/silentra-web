import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center overflow-hidden bg-[#050505] px-5 py-20 text-white sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:56px_56px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(90vw,760px)] w-[min(90vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.075),transparent_68%)] blur-3xl"
      />

      <section
        aria-labelledby="not-found-title"
        className="relative mx-auto w-full max-w-6xl"
      >
        <div className="mb-12 flex items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-xs font-semibold">
              S
            </span>
            <span className="text-sm font-semibold tracking-wide">Silentra</span>
          </Link>
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#666]">
            ERROR / 404
          </span>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#999]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#888]" />
              { "SIGNAL NOT FOUND" }
            </p>
            <div className="relative">
              <p
                aria-hidden="true"
                className="select-none text-[clamp(8rem,27vw,19rem)] font-semibold leading-[0.72] tracking-[-0.12em] text-white/[0.08]"
              >
                404
              </p>
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-white/40 via-white/10 to-transparent" />
            </div>
            <h1
              id="not-found-title"
              className="mt-10 max-w-2xl text-balance text-3xl font-semibold tracking-[-0.05em] text-white sm:text-5xl"
            >
              Esta página saiu do mapa.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#888] sm:text-base">
              O endereço pode estar errado ou a página já não existir. O resto
              continua no sítio — escolhe por onde queres voltar.
            </p>
            <Link
              href="/"
              className="group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Voltar ao início
              <ArrowUpRight size={14} className="ml-1 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          <aside className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#666]">
              Precisas de ajuda?
            </p>
            <h2 className="mt-3 text-xl font-medium tracking-[-0.03em] text-white">
              Falamos diretamente.
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#888]">
              A página não apareceu, mas continuamos deste lado.
            </p>

            <div className="mt-7 flex flex-col gap-2">
              <a
                href="https://wa.me/351965671355"
                target="_blank"
                rel="noreferrer"
                className="flex min-h-12 items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white transition hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              >
                <span className="inline-flex items-center gap-3">
                  <MessageCircle size={16} aria-hidden="true" />
                  WhatsApp
                </span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href="tel:+351965671355"
                className="flex min-h-12 items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white transition hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              >
                <span className="inline-flex items-center gap-3">
                  <Phone size={16} aria-hidden="true" />
                  +351 965 671 355
                </span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href="mailto:support@silentra.me"
                className="flex min-h-12 items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white transition hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              >
                <span className="inline-flex items-center gap-3">
                  <Mail size={16} aria-hidden="true" />
                  support@silentra.me
                </span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>

        <div className="mt-16 border-t border-white/[0.07] pt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#555]">
          Silentra · you think. we do.
        </div>
      </section>
    </main>
  );
}
