export type ServiceSection = {
  heading: string;
  paragraphs: string[];
};

export type Service = {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  sections: ServiceSection[];
  timeline: string;
};

export const services: Service[] = [
  {
    slug: "websites",
    name: "Websites",
    title: "Criação de websites para empresas",
    description:
      "Criamos websites rápidos, adaptados a telemóveis e pensados para apresentar o teu negócio e gerar contactos. Projetos a partir de 75 €.",
    intro:
      "O teu website é muitas vezes o primeiro contacto que alguém tem com o teu negócio. Deve explicar o que fazes, mostrar o valor dos teus serviços e tornar simples o passo seguinte. Na Silentra criamos websites à medida, com um design pensado para a identidade do teu negócio e uma estrutura que ajuda os visitantes a encontrar a informação de que precisam.",
    sections: [
      {
        heading: "Um website que representa o teu negócio",
        paragraphs: [
          "Cada projeto começa por perceber o que fazes, quem queres alcançar e qual é o objetivo do website. A partir daí definimos a estrutura, a organização da informação e a experiência visual.",
          "Não queremos criar apenas uma página bonita. Queremos que o website explique o teu negócio de forma clara e facilite o contacto com potenciais clientes.",
        ],
      },
      {
        heading: "Rápido, adaptado a telemóveis e fácil de utilizar",
        paragraphs: [
          "Desenvolvemos websites responsivos, preparados para computadores, tablets e telemóveis. Damos atenção à velocidade, acessibilidade, estrutura de conteúdos e otimização para motores de pesquisa.",
          "Consoante o projeto, podemos incluir páginas de serviços, portefólio, formulários de contacto, integrações e outras funcionalidades necessárias.",
        ],
      },
      {
        heading: "Feito à medida do que precisas",
        paragraphs: [
          "Não tens de chegar com uma especificação técnica pronta. Explica-nos o teu negócio e aquilo que pretendes resolver. Ajudamos a definir uma solução adequada e apresentamos o âmbito antes de começar.",
          "Os projetos começam nos 75 €. O prazo típico de referência é de 3 dias, dependendo do âmbito, dos conteúdos e dos materiais necessários.",
        ],
      },
    ],
    timeline: "Prazo típico: 3 dias, dependendo do âmbito e dos materiais necessários.",
  },
  {
    slug: "landing-pages",
    name: "Landing pages",
    title: "Criação de landing pages orientadas à conversão",
    description:
      "Criamos landing pages rápidas e focadas numa ação: receber contactos, apresentar serviços, gerar pedidos ou promover campanhas.",
    intro:
      "Uma landing page tem um objetivo principal: levar o visitante a realizar uma ação. Pode ser pedir um orçamento, marcar uma chamada, comprar um produto ou demonstrar interesse num serviço. Na Silentra criamos landing pages à medida, com uma estrutura pensada para comunicar a tua proposta de valor sem distrações desnecessárias.",
    sections: [
      {
        heading: "Uma página, um objetivo claro",
        paragraphs: [
          "Começamos por perceber a ação que queres que o visitante realize. Depois organizamos a informação para apresentar o problema, explicar a solução, responder às dúvidas e conduzir à ação.",
          "Cada secção deve ajudar a pessoa a perceber rapidamente o que ofereces e porque deve avançar.",
        ],
      },
      {
        heading: "Design e conteúdo orientados à conversão",
        paragraphs: [
          "Trabalhamos a hierarquia visual, os títulos, os argumentos, os elementos de confiança e os botões de contacto. A página é preparada para funcionar em telemóveis e computadores.",
          "Também podemos integrar ferramentas externas e sistemas de medição, quando fizerem sentido para o projeto.",
        ],
      },
      {
        heading: "Para campanhas e serviços específicos",
        paragraphs: [
          "Uma landing page pode complementar o teu website, apoiar uma campanha publicitária ou apresentar um serviço de forma independente.",
          "Os projetos começam nos 75 €. O prazo típico de referência é de 3 dias, dependendo do conteúdo, das integrações e do âmbito.",
        ],
      },
    ],
    timeline: "Prazo típico: 3 dias, dependendo do conteúdo e do âmbito.",
  },
  {
    slug: "aplicacoes-web",
    name: "Aplicações web",
    title: "Desenvolvimento de aplicações web à medida",
    description:
      "Desenvolvemos aplicações web para gerir clientes, reservas, equipas, processos e ferramentas internas, adaptadas às necessidades do teu negócio.",
    intro:
      "Quando as folhas de cálculo e as ferramentas que já utilizas deixam de ser suficientes, uma aplicação web pode ajudar a centralizar processos e tornar o trabalho mais simples. A Silentra desenvolve aplicações web à medida, acessíveis através do browser e pensadas para resolver necessidades específicas.",
    sections: [
      {
        heading: "Ferramentas construídas para o teu fluxo de trabalho",
        paragraphs: [
          "Podemos desenvolver aplicações para gestão de informação, reservas, clientes, equipas, operações ou outras tarefas do dia a dia.",
          "Em vez de adaptares o teu negócio a uma ferramenta genérica, definimos uma solução com base na forma como trabalhas.",
        ],
      },
      {
        heading: "Uma experiência simples para quem utiliza",
        paragraphs: [
          "Planeamos a navegação, os ecrãs e as funcionalidades de acordo com os utilizadores da aplicação. O objetivo é reduzir passos desnecessários e tornar as tarefas mais fáceis de executar.",
          "A arquitetura e as tecnologias são escolhidas de acordo com os requisitos do projeto.",
        ],
      },
      {
        heading: "Preparada para evoluir",
        paragraphs: [
          "Uma aplicação pode começar com as funcionalidades essenciais e crescer à medida que as necessidades mudam. Antes do desenvolvimento, definimos o âmbito inicial, as prioridades e as possibilidades de evolução.",
          "Os projetos começam nos 75 €. Aplicações mais extensas podem exigir um orçamento e um calendário próprios.",
        ],
      },
    ],
    timeline: "Prazo de referência: 3 dias para projetos de âmbito reduzido; aplicações maiores têm calendário próprio.",
  },
  {
    slug: "saas",
    name: "SaaS",
    title: "Desenvolvimento de produtos SaaS à medida",
    description:
      "Desenvolvemos produtos SaaS desde a ideia inicial até à aplicação que os teus utilizadores podem utilizar online.",
    intro:
      "Tens uma ideia para um produto digital que outras pessoas ou empresas possam utilizar? A Silentra ajuda a transformar essa ideia num produto SaaS. Trabalhamos na definição do produto, na experiência de utilização e no desenvolvimento da aplicação.",
    sections: [
      {
        heading: "Da ideia à primeira versão",
        paragraphs: [
          "Começamos por perceber o problema que o produto pretende resolver, quem o vai utilizar e quais são as funcionalidades essenciais.",
          "Com essa informação, definimos uma primeira versão com prioridades claras, evitando desenvolver funcionalidades que ainda não são necessárias.",
        ],
      },
      {
        heading: "Um produto pensado para os utilizadores",
        paragraphs: [
          "O produto deve ser simples de compreender e utilizar. Planeamos a experiência, organizamos as funcionalidades e desenvolvemos a interface de acordo com o objetivo do SaaS.",
          "A componente técnica é definida conforme as necessidades de cada produto.",
        ],
      },
      {
        heading: "Evoluir sem perder o foco",
        paragraphs: [
          "Depois da primeira versão, o produto pode receber novas funcionalidades, melhorias e integrações. A arquitetura deve acompanhar essa evolução sem acrescentar complexidade desnecessária.",
          "O valor e o prazo dependem das funcionalidades e da dimensão do produto. O âmbito e o orçamento são definidos antes do desenvolvimento.",
        ],
      },
    ],
    timeline: "O calendário é definido após a análise das funcionalidades e da dimensão do produto.",
  },
  {
    slug: "automacoes-e-bots",
    name: "Automações e bots",
    title: "Desenvolvimento de automações e bots",
    description:
      "Automatizamos tarefas repetitivas e desenvolvemos bots para simplificar processos, organizar operações e poupar tempo ao teu negócio.",
    intro:
      "Há tarefas que se repetem todos os dias e que consomem tempo sem acrescentarem grande valor ao trabalho da tua equipa. A Silentra desenvolve automações e bots para reduzir tarefas manuais, organizar processos e ajudar o teu negócio a funcionar de forma mais eficiente.",
    sections: [
      {
        heading: "Menos tarefas manuais",
        paragraphs: [
          "Primeiro identificamos o processo que queres simplificar. Depois definimos que passos podem ser automatizados, que informação é necessária e como deve funcionar a solução.",
          "O objetivo não é automatizar tudo. É resolver tarefas concretas de forma fiável.",
        ],
      },
      {
        heading: "Bots adaptados à tua utilização",
        paragraphs: [
          "Podemos desenvolver bots para plataformas como o Discord, de acordo com as funcionalidades necessárias. Um bot pode ajudar a organizar interações, gerir pedidos ou executar tarefas dentro de um servidor.",
          "Cada solução é desenvolvida de acordo com o contexto em que será utilizada.",
        ],
      },
      {
        heading: "Integrações e processos",
        paragraphs: [
          "Quando necessário, podemos ligar diferentes ferramentas e criar fluxos de trabalho que reduzem a necessidade de intervenção manual. As integrações são definidas de acordo com as plataformas e os acessos disponíveis.",
          "Os projetos começam nos 75 €. O prazo típico de referência é de 3 dias, dependendo das integrações e da complexidade.",
        ],
      },
    ],
    timeline: "Prazo típico: 3 dias, dependendo das integrações e da complexidade.",
  },
  {
    slug: "software-a-medida",
    name: "Software à medida",
    title: "Desenvolvimento de software à medida para empresas",
    description:
      "Criamos software personalizado para negócios que precisam de funcionalidades específicas e soluções que as ferramentas existentes não oferecem.",
    intro:
      "Nem sempre existe uma ferramenta pronta que resolva exatamente o problema que tens. Quando as soluções disponíveis não chegam, desenvolver software à medida pode ser a melhor opção. A Silentra cria soluções digitais personalizadas, definidas a partir dos processos, objetivos e necessidades de cada negócio.",
    sections: [
      {
        heading: "Primeiro, percebemos o problema",
        paragraphs: [
          "Antes de escrever código, analisamos aquilo que precisas de resolver. Procuramos compreender o processo atual, as limitações das ferramentas existentes e o resultado que pretendes alcançar.",
          "Com essa informação, definimos o âmbito e as funcionalidades essenciais.",
        ],
      },
      {
        heading: "Uma solução construída para ti",
        paragraphs: [
          "Desenvolvemos a solução de acordo com os requisitos definidos. Pode ser uma ferramenta interna, uma aplicação, uma integração entre sistemas ou uma plataforma com funcionalidades específicas.",
          "O design e a experiência de utilização também fazem parte do desenvolvimento.",
        ],
      },
      {
        heading: "Clareza antes de começar",
        paragraphs: [
          "Cada projeto tem necessidades diferentes. Por isso, apresentamos o que será desenvolvido, quais são os entregáveis, o prazo previsto e o respetivo valor antes de avançar.",
          "Os projetos começam nos 75 €. Projetos de maior dimensão têm orçamento e calendário próprios.",
        ],
      },
    ],
    timeline: "O prazo típico de referência é de 3 dias; projetos de maior dimensão têm calendário próprio.",
  },
];
