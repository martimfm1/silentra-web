import type { Metadata } from "next";
import Link from "next/link";
import BackButton from "../../components/BackButton";

export const metadata: Metadata = {
  title: "Termos e Condições | Silentra",
  description: "Condições de utilização do website e dos serviços apresentados pela Silentra.",
  alternates: {
    canonical: "/terms-of-service",
  },
};

const sections = [
  { id: "ambito", title: "Âmbito" },
  { id: "servicos", title: "Serviços e propostas" },
  { id: "precos", title: "Preços e pagamentos" },
  { id: "execucao", title: "Execução dos projetos" },
  { id: "responsabilidades", title: "Responsabilidades do cliente" },
  { id: "propriedade", title: "Propriedade intelectual" },
  { id: "terceiros", title: "Serviços de terceiros" },
  { id: "utilizacao", title: "Utilização do website" },
  { id: "disponibilidade", title: "Disponibilidade e responsabilidade" },
  { id: "consumidores", title: "Clientes consumidores" },
  { id: "privacidade", title: "Privacidade" },
  { id: "lei", title: "Lei aplicável e alterações" },
];

export default function TermsOfService() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-24 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.22em] text-[#666]">
            SILENTRA / LEGAL / 02
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            Termos e condições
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
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={"#" + section.id}
                    className="group flex items-center gap-3 text-xs text-[#777] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                  >
                    <span className="font-mono text-[9px] tabular-nums text-[#555] group-hover:text-[#aaa]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div>
          <nav
            aria-label="Secções dos termos"
            className="mb-4 flex flex-wrap gap-2 lg:hidden"
          >
            {sections.map((section) => (
              <a
                key={section.id}
                href={"#" + section.id}
                className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-2 text-[10px] text-[#999] transition hover:border-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              >
                {section.title}
              </a>
            ))}
          </nav>

          <article className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.2)] sm:p-8 lg:p-10">
            <p className="mb-8 max-w-3xl text-sm leading-7 text-[#aaa] sm:text-base">
              Estes Termos e Condições regulam a utilização do website Silentra
              e os contactos relativos aos serviços apresentados. O envio de
              uma mensagem ou a navegação no website não cria, por si só, um
              contrato de prestação de serviços.
            </p>

            <section id="ambito" className="mb-10 scroll-mt-24">
              <h2 className="mb-3 text-lg font-semibold text-white">1. Âmbito</h2>
              <p className="text-sm leading-7 text-[#aaa]">
                A Silentra apresenta serviços de conceção e desenvolvimento de
                websites, landing pages, lojas online, aplicações web e
                software à medida. Estes termos aplicam-se à utilização do
                website. Cada projeto contratado fica também sujeito à proposta,
                orçamento ou contrato escrito aprovado pelas partes.
              </p>
            </section>

            <section id="servicos" className="mb-10 scroll-mt-24">
              <h2 className="mb-3 text-lg font-semibold text-white">2. Serviços e propostas</h2>
              <p className="text-sm leading-7 text-[#aaa]">
                A informação do website tem caráter informativo e não constitui
                uma proposta contratual vinculativa. O âmbito, funcionalidades,
                entregáveis, calendário, preço, revisões, manutenção, alojamento
                e suporte são definidos caso a caso numa proposta escrita. Um
                projeto só se considera aceite após confirmação expressa das
                condições acordadas.
              </p>
            </section>

            <section id="precos" className="mb-10 scroll-mt-24">
              <h2 className="mb-3 text-lg font-semibold text-white">3. Preços e pagamentos</h2>
              <p className="text-sm leading-7 text-[#aaa]">
                Os preços, impostos aplicáveis, calendário de pagamentos e
                eventuais custos recorrentes são indicados na proposta ou
                contrato do projeto. Salvo indicação escrita em contrário, os
                valores não incluem subscrições, licenças, domínios, alojamento
                ou serviços de terceiros. Este website não disponibiliza
                atualmente checkout, subscrições ou processamento de pagamentos.
              </p>
            </section>

            <section id="execucao" className="mb-10 scroll-mt-24">
              <h2 className="mb-3 text-lg font-semibold text-white">4. Execução dos projetos</h2>
              <p className="text-sm leading-7 text-[#aaa]">
                Os prazos dependem da complexidade do projeto e da entrega
                atempada de conteúdos, acessos, aprovações e outras informações
                necessárias pelo cliente. Alterações ao âmbito inicialmente
                aprovado podem exigir novo orçamento e ajuste do calendário.
                Critérios de aceitação, revisões e entregas finais são definidos
                na respetiva proposta.
              </p>
            </section>

            <section id="responsabilidades" className="mb-10 scroll-mt-24">
              <h2 className="mb-3 text-lg font-semibold text-white">5. Responsabilidades do cliente</h2>
              <p className="text-sm leading-7 text-[#aaa]">
                O cliente compromete-se a fornecer informação correta, a
                garantir que possui os direitos e autorizações necessários
                sobre textos, imagens, marcas e outros materiais que entrega,
                e a analisar e aprovar os elementos do projeto dentro dos prazos
                acordados. O cliente é responsável pela legalidade dos conteúdos
                e instruções que fornece.
              </p>
            </section>

            <section id="propriedade" className="mb-10 scroll-mt-24">
              <h2 className="mb-3 text-lg font-semibold text-white">6. Propriedade intelectual</h2>
              <p className="text-sm leading-7 text-[#aaa]">
                A marca Silentra, o conteúdo deste website, os elementos
                gráficos e os materiais próprios permanecem protegidos por
                direitos de propriedade intelectual. A titularidade, licença
                de utilização, entrega de código-fonte e eventuais limitações
                relativas aos materiais produzidos para cada cliente são
                definidas na proposta ou contrato correspondente. Bibliotecas,
                fontes, componentes open source e outros elementos de terceiros
                mantêm as respetivas licenças.
              </p>
            </section>

            <section id="terceiros" className="mb-10 scroll-mt-24">
              <h2 className="mb-3 text-lg font-semibold text-white">7. Serviços de terceiros</h2>
              <p className="text-sm leading-7 text-[#aaa]">
                Um projeto pode depender de serviços externos, como alojamento,
                registo de domínios, APIs, plataformas, gateways de pagamento
                ou licenças. Esses serviços podem ter custos, limites,
                condições e políticas próprias. Salvo acordo escrito em
                contrário, a Silentra não controla a disponibilidade nem as
                alterações efetuadas por esses fornecedores.
              </p>
            </section>

            <section id="utilizacao" className="mb-10 scroll-mt-24">
              <h2 className="mb-3 text-lg font-semibold text-white">8. Utilização do website</h2>
              <p className="mb-3 text-sm leading-7 text-[#aaa]">
                Não podes utilizar o website para fins ilícitos, tentar obter
                acesso não autorizado, interferir com o seu funcionamento,
                introduzir código malicioso, enviar comunicações abusivas ou
                violar direitos de terceiros.
              </p>
              <p className="text-sm leading-7 text-[#aaa]">
                Os links para plataformas externas são disponibilizados por
                conveniência. A utilização dessas plataformas fica sujeita às
                condições dos respetivos fornecedores.
              </p>
            </section>

            <section id="disponibilidade" className="mb-10 scroll-mt-24">
              <h2 className="mb-3 text-lg font-semibold text-white">9. Disponibilidade e responsabilidade</h2>
              <p className="text-sm leading-7 text-[#aaa]">
                Procuramos manter o website disponível, seguro e atualizado,
                mas não garantimos funcionamento ininterrupto ou ausência de
                erros. Na medida permitida por lei, não somos responsáveis por
                danos indiretos ou por falhas imputáveis a fornecedores externos,
                interrupções de rede ou utilização indevida do website. Nada
                nestes termos exclui ou limita responsabilidade que não possa
                ser excluída ou limitada por lei.
              </p>
            </section>

            <section id="consumidores" className="mb-10 scroll-mt-24">
              <h2 className="mb-3 text-lg font-semibold text-white">10. Clientes consumidores</h2>
              <p className="text-sm leading-7 text-[#aaa]">
                Quando o cliente atue como consumidor, aplicam-se as normas
                imperativas de proteção do consumidor. Em contratos celebrados
                à distância, poderá existir um direito de livre resolução no
                prazo legal de 14 dias, contado nos termos da lei e sujeito às
                exceções aplicáveis. Caso seja pedido o início da prestação
                durante esse prazo, serão recolhidas previamente as declarações
                expressas que a lei exigir. Nenhuma disposição destes termos
                reduz direitos legais do consumidor.
              </p>
            </section>

            <section id="privacidade" className="mb-10 scroll-mt-24">
              <h2 className="mb-3 text-lg font-semibold text-white">11. Privacidade</h2>
              <p className="text-sm leading-7 text-[#aaa]">
                O tratamento de dados pessoais é explicado na nossa{" "}
                <a href="/privacy-policy" className="text-white underline decoration-white/25 underline-offset-4 hover:decoration-white">
                  Política de Privacidade
                </a>, que faz parte da informação disponibilizada aos visitantes.
              </p>
            </section>

            <section id="lei" className="mb-2 scroll-mt-24">
              <h2 className="mb-3 text-lg font-semibold text-white">12. Lei aplicável e alterações</h2>
              <p className="text-sm leading-7 text-[#aaa]">
                Estes termos são interpretados de acordo com a lei portuguesa,
                sem prejuízo das normas imperativas que protejam consumidores
                noutros países. Os tribunais legalmente competentes serão
                determinados pelas regras de competência aplicáveis. Podemos
                atualizar estes termos quando necessário; a versão em vigor é
                a publicada nesta página, com a respetiva data de atualização.
              </p>
            </section>

            <section className="mt-10 border-t border-white/[0.07] pt-8">
              <h2 className="mb-3 text-lg font-semibold text-white">Contactos</h2>
              <p className="mb-5 text-sm leading-7 text-[#aaa]">
                Para questões sobre estes termos ou sobre um projeto, contacta-nos
                através de qualquer um dos canais seguintes.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
                <a href="https://wa.me/351965671355" target="_blank" rel="noreferrer" className="text-white underline decoration-white/25 underline-offset-4 hover:decoration-white">
                  WhatsApp
                </a>
                <a href="tel:+351965671355" className="text-white underline decoration-white/25 underline-offset-4 hover:decoration-white">
                  +351 965 671 355
                </a>
                <a href="mailto:support@silentra.me" className="text-white underline decoration-white/25 underline-offset-4 hover:decoration-white">
                  support@silentra.me
                </a>
              </div>
            </section>
          </article>
        </div>
      </div>

      <div className="mt-8 border-t border-white/[0.07] pt-6 text-xs text-[#666]">
        <Link href="/" className="transition hover:text-white">← Voltar à Silentra</Link>
      </div>
    </main>
  );
}
