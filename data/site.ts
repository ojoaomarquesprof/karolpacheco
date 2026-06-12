const whatsappNumber = "554391081175";

export const site = {
  name: "Karol Pacheco Arquitetura",
  shortName: "Karol Pacheco",
  description:
    "Projetos arquitetônicos e de interiores com estética, funcionalidade e acompanhamento em cada etapa da construção.",
  keywords: [
    "Karol Pacheco Arquitetura",
    "arquiteta em Londrina",
    "arquitetura residencial",
    "projeto arquitetônico",
    "projeto de interiores",
    "fachadas comerciais",
    "regularização de imóveis",
    "consultoria de obra"
  ],
  url: "https://www.karolpachecoarquitetura.com.br",
  logo: "/assets/imported/001-captura-de-tela-2024-06-16-122746-agbgkeqbbjhlvxle-6d9b101d.avif",
  whatsappNumber,
  whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Olá, Karol. Gostaria de agendar uma reunião sobre um projeto."
  )}`,
  email: "contato@karolpachecoarquitetura.com.br",
  location: "Londrina, PR",
  headline: "Arquitetura que transforma sonhos em espaços memoráveis.",
  subtitle:
    "Projetos arquitetônicos e de interiores com estética, funcionalidade e acompanhamento em cada etapa da construção.",
  ctas: {
    primary: "Agendar reunião",
    secondary: "Conhecer projetos",
    whatsapp: "Falar pelo WhatsApp"
  },
  nav: [
    { label: "Início", href: "/" },
    { label: "Projetos", href: "/projetos" },
    { label: "Serviços", href: "/servicos" },
    { label: "Sobre", href: "/#sobre" },
    { label: "Contato", href: "/#contato" }
  ],
  hero: {
    eyebrow: "Arquitetura e interiores",
    title: "Arquitetura que transforma sonhos em espaços memoráveis.",
    text:
      "Projetos arquitetônicos e de interiores com estética, funcionalidade e acompanhamento em cada etapa da construção.",
    image: "/assets/imported/002-imagem-do-whatsapp-de-2024-06-10-a-s-21-45-19-205c8491-yg29lag1opf2kjpp-e90198f7.avif",
    secondaryImage:
      "/assets/imported/003-imagem-do-whatsapp-de-2024-06-10-a-s-21-43-39-17fd9ec8-ybn9azedk8tlqo8y-d138f19b.avif",
    indicators: ["Arquitetura", "Interiores", "Regularização"]
  },
  stats: [
    { value: "360°", label: "olhar integrado entre estética, técnica e obra" },
    { value: "10", label: "projetos selecionados no portfólio" },
    { value: "PR", label: "base em Londrina, atendimento sob consulta" }
  ],
  about: {
    eyebrow: "Sobre Karol Pacheco",
    title: "Uma atuação que une sensibilidade estética, precisão técnica e acompanhamento próximo.",
    text:
      "Karol Pacheco é Arquiteta e Urbanista pela Unifil e graduanda em Engenharia Civil pela UEL. Seu trabalho abrange projetos arquitetônicos, interiores, regularização junto à prefeitura e suporte durante o processo de construção, conduzindo cada etapa com clareza, cuidado e atenção aos detalhes.",
    image: "/assets/imported/007-imagem-do-whatsapp-de-2024-06-10-a-s-21-41-59-db597da1-amq4nxgkzqfk3elo-61656e94.avif",
    highlights: ["Arquitetura e Urbanismo", "Engenharia Civil", "Projetos e acompanhamento"]
  },
  process: [
    {
      title: "Reunião e briefing",
      text: "O primeiro encontro organiza desejos, necessidades, prioridades, orçamento e contexto do imóvel para orientar as decisões do projeto."
    },
    {
      title: "Estudo e conceito",
      text: "São desenvolvidas propostas de planta, interiores, fachada e linguagem estética para validar o caminho antes do aprofundamento técnico."
    },
    {
      title: "Desenvolvimento do projeto",
      text: "As decisões aprovadas ganham detalhamento, organização técnica e compatibilização para facilitar aprovação, orçamento e execução."
    },
    {
      title: "Suporte até a execução",
      text: "Acompanhamento consultivo para orientar documentação, custos, mão de obra especializada e escolhas que reduzem erros na obra."
    }
  ],
  testimonials: [
    {
      author: "Dra. Carolina Mendonça (Suíte Mendonça)",
      quote:
        "A Karol conseguiu unir o clássico e o contemporâneo no nosso quarto de forma impecável. O projeto de iluminação e a escolha dos mármores e acabamentos superaram todas as nossas expectativas."
    },
    {
      author: "Roberto Gouveia (Empreendimento Rogban)",
      quote:
        "Buscávamos uma fachada comercial de forte impacto visual e leitura moderna. O trabalho parametrizado e a composição entre vidro e pedra superaram o briefing inicial. Excelente condução técnica."
    },
    {
      author: "Vanessa & Bruno (Apartamento VB)",
      quote:
        "Nosso apartamento compacto foi completamente otimizado. A Karol planejou cada centímetro da marcenaria e do layout integrado para nossa rotina com muito profissionalismo e clareza de custos."
    }
  ],
  footerLinks: [
    { label: "Instagram", href: "https://www.instagram.com/arq.karol" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61560639924871" }
  ]
} as const;
