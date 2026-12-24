const updatedAt = "24 de dezembro de 2026";

export default function PrivacyArticleClient() {
  return (
    <article className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.2)] sm:p-8 lg:p-10">
      <p className="mb-8 max-w-3xl text-sm leading-7 text-[#aaa] sm:text-base">
        Esta Política explica como a Silentra trata dados pessoais quando
        visitas o website, pedes informações ou nos contactas. Foi preparada
        tendo em conta as funcionalidades e integrações atualmente presentes
        neste website.
      </p>
      <p className="mb-10 font-mono text-[10px] uppercase tracking-[0.16em] text-[#666]">
        Última atualização: {updatedAt}
      </p>

      <section id="responsavel" className="mb-10 scroll-mt-24">
        <h2 className="mb-3 text-lg font-semibold text-white">1. Responsável pelo tratamento</h2>
        <p className="text-sm leading-7 text-[#aaa]">
          O website é explorado sob a marca Silentra. Para questões sobre
          privacidade ou para exercer os teus direitos, utiliza{" "}
          <a href="mailto:support@silentra.me" className="text-white underline decoration-white/25 underline-offset-4 hover:decoration-white">
            support@silentra.me
          </a>{" "}
          ou liga para{" "}
          <a href="tel:+351965671355" className="text-white underline decoration-white/25 underline-offset-4 hover:decoration-white">
            +351 965 671 355
          </a>.
        </p>
      </section>

      <section id="dados" className="mb-10 scroll-mt-24">
        <h2 className="mb-3 text-lg font-semibold text-white">2. Que dados podem ser tratados</h2>
        <div className="space-y-4 text-sm leading-7 text-[#aaa]">
          <p>
            <strong className="font-semibold text-white">Dados que nos envias:</strong>{" "}
            quando nos contactas por email, telefone ou WhatsApp, podemos tratar
            o teu nome, endereço de email, número de telefone, conteúdo da
            mensagem e informação que decidas partilhar sobre o teu negócio ou
            projeto. O fornecimento destes dados é voluntário, mas alguns podem
            ser necessários para responder ao pedido.
          </p>
          <p>
            <strong className="font-semibold text-white">Dados técnicos e de desempenho:</strong>{" "}
            o website utiliza Vercel Speed Insights para medir o desempenho e
            estabilidade. De acordo com a documentação do fornecedor, os registos
            podem incluir endereço/rota da página, velocidade da rede, browser,
            tipo de dispositivo, sistema operativo, país, métricas Web Vitals,
            respetiva atribuição, versão do SDK e momento do evento. O serviço
            utiliza um identificador pseudónimo, baseado num hash, que roda
            diariamente e é específico do website; não foi concebido para
            identificar uma pessoa nem para a seguir entre websites ou dias.
          </p>
          <p>
            <strong className="font-semibold text-white">Preferência de idioma:</strong>{" "}
            guardamos no armazenamento local do teu browser a preferência PT/EN
            através da chave <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[#ddd]">silentra-locale</code>.
            Serve apenas para manter o idioma escolhido e não é usada para
            publicidade ou perfilização.
          </p>
          <p>
            O website não disponibiliza atualmente criação de contas, formulários
            de submissão, newsletter ou checkout/pagamentos. Não introduzas
            informação sensível nas mensagens, salvo se for estritamente
            necessária para o pedido.
          </p>
        </div>
      </section>

      <section id="finalidades" className="mb-10 scroll-mt-24">
        <h2 className="mb-3 text-lg font-semibold text-white">3. Finalidades e fundamentos jurídicos</h2>
        <ul className="list-disc space-y-3 pl-5 text-sm leading-7 text-[#aaa] marker:text-[#777]">
          <li>
            <strong className="font-semibold text-white">Responder a contactos e preparar propostas:</strong>{" "}
            diligências pré-contratuais realizadas a teu pedido, nos termos do
            artigo 6.º, n.º 1, alínea b), do RGPD.
          </li>
          <li>
            <strong className="font-semibold text-white">Prestar e acompanhar serviços contratados:</strong>{" "}
            execução do contrato e cumprimento de obrigações legais aplicáveis.
          </li>
          <li>
            <strong className="font-semibold text-white">Manter o website funcional, seguro e rápido:</strong>{" "}
            interesse legítimo em garantir a disponibilidade, diagnosticar
            problemas técnicos e melhorar o desempenho, ponderado com os teus
            direitos e expectativas.
          </li>
        </ul>
      </section>

      <section id="medicao" className="mb-10 scroll-mt-24">
        <h2 className="mb-3 text-lg font-semibold text-white">4. Medição de desempenho e armazenamento local</h2>
        <p className="text-sm leading-7 text-[#aaa]">
          O Vercel Speed Insights recolhe métricas técnicas através de APIs do
          browser e transmite-as à Vercel para apresentar relatórios de
          desempenho. Não utilizamos esta integração para publicidade,
          remarketing ou criação de perfis comerciais. Podes consultar a{" "}
          <a
            href="https://vercel.com/docs/speed-insights/privacy-policy"
            target="_blank"
            rel="noreferrer"
            className="text-white underline decoration-white/25 underline-offset-4 hover:decoration-white"
          >
            informação de privacidade do Vercel Speed Insights
          </a>.
          <br />
          <br />
          A preferência de idioma é guardada no armazenamento local do browser,
          não num cookie publicitário. Na implementação atual não instalamos
          cookies de publicidade nem pixels de marketing.
        </p>
      </section>

      <section id="partilha" className="mb-10 scroll-mt-24">
        <h2 className="mb-3 text-lg font-semibold text-white">5. Fornecedores e serviços externos</h2>
        <div className="space-y-4 text-sm leading-7 text-[#aaa]">
          <p>
            A Vercel disponibiliza a infraestrutura de alojamento e o Speed
            Insights. Os dados técnicos necessários a estes serviços podem ser
            tratados pela Vercel nos termos da sua documentação e condições de
            privacidade.
          </p>
          <p>
            Os botões de WhatsApp, email, telefone e Instagram encaminham-te
            para a aplicação ou serviço correspondente. Quando os utilizas,
            esses fornecedores passam a tratar os dados de acordo com as suas
            próprias políticas. O website não incorpora uma caixa de conversa
            do WhatsApp nem recebe automaticamente o conteúdo das mensagens.
          </p>
          <p>
            Dependendo da infraestrutura dos fornecedores, poderá existir
            tratamento de dados fora do Espaço Económico Europeu. Quando tal
            aconteça e o RGPD o exija, deverão ser aplicados os mecanismos de
            transferência e garantias legalmente previstos.
          </p>
        </div>
      </section>

      <section id="conservacao" className="mb-10 scroll-mt-24">
        <h2 className="mb-3 text-lg font-semibold text-white">6. Conservação dos dados</h2>
        <p className="text-sm leading-7 text-[#aaa]">
          As mensagens e os dados que partilhares são conservados nos canais de
          comunicação utilizados pelo período necessário para responder ao
          pedido, gerir uma eventual relação contratual, cumprir obrigações
          legais ou defender direitos. As métricas de desempenho seguem os
          períodos e controlos definidos pela Vercel. Não definimos um prazo
          único para todos os dados: a conservação depende da finalidade e das
          obrigações aplicáveis.
        </p>
      </section>

      <section id="direitos" className="mb-10 scroll-mt-24">
        <h2 className="mb-3 text-lg font-semibold text-white">7. Os teus direitos</h2>
        <p className="mb-4 text-sm leading-7 text-[#aaa]">
          Nos termos do RGPD, e quando aplicável, podes solicitar acesso,
          retificação, apagamento, limitação do tratamento, portabilidade ou
          opor-te ao tratamento baseado em interesse legítimo. Quando o
          tratamento se basear em consentimento, podes retirá-lo sem afetar a
          licitude do tratamento anterior.
        </p>
        <p className="text-sm leading-7 text-[#aaa]">
          Para exercer estes direitos, contacta-nos através de{" "}
          <a href="mailto:support@silentra.me" className="text-white underline decoration-white/25 underline-offset-4 hover:decoration-white">
            support@silentra.me
          </a>. Podes também apresentar reclamação à Comissão Nacional de
          Proteção de Dados (
          <a href="https://www.cnpd.pt/" target="_blank" rel="noreferrer" className="text-white underline decoration-white/25 underline-offset-4 hover:decoration-white">
            CNPD
          </a>), autoridade de controlo em Portugal.
        </p>
      </section>

      <section id="seguranca" className="mb-10 scroll-mt-24">
        <h2 className="mb-3 text-lg font-semibold text-white">8. Segurança</h2>
        <p className="text-sm leading-7 text-[#aaa]">
          São adotadas medidas técnicas e organizativas adequadas à natureza
          dos dados e aos riscos do tratamento. Nenhum sistema de transmissão ou
          armazenamento pode, ainda assim, ser garantido como totalmente
          infalível.
        </p>
      </section>

      <section id="alteracoes" className="mb-2 scroll-mt-24">
        <h2 className="mb-3 text-lg font-semibold text-white">9. Alterações a esta política</h2>
        <p className="text-sm leading-7 text-[#aaa]">
          Esta política pode ser atualizada quando o website, os serviços ou as
          obrigações legais se alterarem. A versão publicada nesta página
          identifica a data da última atualização.
        </p>
      </section>
    </article>
  );
}
