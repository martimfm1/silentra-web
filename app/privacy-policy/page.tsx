import type { Metadata } from "next";
import PrivacyArticleClient from "./ArticleClient";
import BackButton from "../../components/BackButton";

export const metadata: Metadata = {
  title: "Política de Privacidade | Silentra",
  description: "Como a Silentra trata dados pessoais e utiliza serviços técnicos no website.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const toc = [
  { id: "responsavel", label: "Responsável" },
  { id: "dados", label: "Dados tratados" },
  { id: "finalidades", label: "Finalidades" },
  { id: "medicao", label: "Medição e armazenamento" },
  { id: "partilha", label: "Fornecedores externos" },
  { id: "conservacao", label: "Conservação" },
  { id: "direitos", label: "Os teus direitos" },
  { id: "seguranca", label: "Segurança" },
  { id: "alteracoes", label: "Atualizações" },
];

export default function PrivacyPolicy() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-24 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.22em] text-[#666]">
            SILENTRA / LEGAL / 01
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            Política de privacidade
          </h1>
          <p className="mt-2 text-sm text-[#777]">Última atualização: 24 de dezembro de 2026</p>
        </div>
        <BackButton />
      </div>

      <div className="grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start">
        <aside className="hidden lg:sticky lg:top-28 lg:block">
          <nav
            aria-label="Nesta página"
            className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4"
          >
            <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.18em] text-[#666]">
              Nesta página
            </p>
            <ul className="flex flex-col gap-3">
              {toc.map((item, index) => (
                <li key={item.id}>
                  <a
                    href={"#" + item.id}
                    className="group flex items-center gap-3 text-xs text-[#777] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                  >
                    <span className="font-mono text-[9px] tabular-nums text-[#555] group-hover:text-[#aaa]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div>
          <nav
            aria-label="Secções da política"
            className="mb-4 flex flex-wrap gap-2 lg:hidden"
          >
            {toc.map((item) => (
              <a
                key={item.id}
                href={"#" + item.id}
                className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-2 text-[10px] text-[#999] transition hover:border-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <PrivacyArticleClient />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.07] pt-6 text-xs text-[#777]">
        <a href="https://wa.me/351965671355" target="_blank" rel="noreferrer" className="transition hover:text-white">
          WhatsApp
        </a>
        <a href="tel:+351965671355" className="transition hover:text-white">
          +351 965 671 355
        </a>
        <a href="mailto:support@silentra.me" className="transition hover:text-white">
          support@silentra.me
        </a>
      </div>
    </main>
  );
}
