export type Service = {
  title: string;
  slug: string;
  kicker: string;
  description: string;
  includes: string[];
};

export const services: Service[] = [
  {
    title: "Projeto arquitetônico",
    slug: "projeto-arquitetonico",
    kicker: "Da ideia ao projeto com direção técnica",
    description:
      "Desenvolvimento de projetos para residências e edificações, com estudo de necessidades, planta baixa, volumetria, fachada e soluções pensadas para unir estética, funcionalidade e viabilidade construtiva.",
    includes: ["Estudo de necessidades", "Planta baixa", "Volumetria", "Anteprojeto"]
  },
  {
    title: "Projeto de interiores",
    slug: "projeto-de-interiores",
    kicker: "Ambientes autorais, funcionais e bem resolvidos",
    description:
      "Criação de interiores que traduzem a rotina e o estilo de cada cliente, integrando layout, marcenaria, iluminação, acabamentos e detalhes para construir espaços elegantes, confortáveis e duradouros.",
    includes: ["Layout", "Marcenaria", "Iluminação", "Materiais e acabamentos"]
  },
  {
    title: "Fachadas comerciais",
    slug: "fachadas-comerciais",
    kicker: "Arquitetura como presença de marca",
    description:
      "Projetos de fachadas para lojas, farmácias e empreendimentos comerciais, com atenção à visibilidade, identidade, iluminação e leitura urbana do negócio.",
    includes: ["Conceito de fachada", "Volumes", "Vitrines", "Identidade aplicada"]
  },
  {
    title: "Regularização junto à prefeitura",
    slug: "regularizacao-de-imoveis",
    kicker: "Segurança para aprovar, ajustar e formalizar",
    description:
      "Apoio na leitura das exigências municipais, adequação ao plano diretor e regularização de imóveis já construídos, considerando as particularidades de cada lote e município.",
    includes: ["Análise legal", "Adequações técnicas", "Prefeitura", "Imóveis existentes"]
  },
  {
    title: "Consultoria de obra",
    slug: "consultoria-para-construcao",
    kicker: "Clareza antes de investir na obra",
    description:
      "Orientação para quem não sabe por onde começar, precisa organizar prioridades, estimar custos ou entender quais decisões devem ser tomadas antes da execução.",
    includes: ["Diagnóstico inicial", "Definição de escopo", "Prioridades", "Estimativa de caminhos"]
  },
  {
    title: "Compatibilização e suporte técnico",
    slug: "acompanhamento-e-suporte-tecnico",
    kicker: "Apoio para decisões mais seguras",
    description:
      "Suporte durante o processo de construção, com orientação sobre documentação, custos, mão de obra especializada, fornecedores e etapas essenciais para reduzir erros, desperdícios e retrabalho.",
    includes: ["Documentação", "Custos", "Mão de obra", "Orientação técnica"]
  }
];
