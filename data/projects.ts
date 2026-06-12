export type Project = {
  title: string;
  slug: string;
  category: string;
  location?: string;
  year?: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  gallery: string[];
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Revitalização no Estádio do Café",
    slug: "revitalizacao-estadio-do-cafe",
    category: "Arquitetura pública",
    location: "Londrina, PR",
    shortDescription:
      "Anteprojeto de revitalização para renovar fluxos, setores, fechamentos e cobertura de uma edificação simbólica da cidade.",
    fullDescription:
      "Este estudo propõe uma reformulação completa do Estádio do Café, com revisão dos setores, fluxos, fechamentos e cobertura. A proposta busca criar uma nova identidade para a edificação sem apagar sua relevância histórica no imaginário dos londrinenses. Na cobertura, a membrana de PTFE traz leveza visual, proteção contra raios UV e conforto térmico e lumínico, preservando a iluminação natural e atualizando a experiência do estádio com uma linguagem mais contemporânea.",
    image: "/assets/imported/019-captura-de-tela-2024-07-31-124237-m5kbv23bb2hzwv3e-2423f81b.avif",
    gallery: [
      "/assets/imported/019-captura-de-tela-2024-07-31-124237-m5kbv23bb2hzwv3e-2423f81b.avif",
      "/assets/imported/022-captura-de-tela-2024-07-31-124237-m5kbv23bb2hzwv3e-85527e8c.avif",
      "/assets/imported/024-captura-de-tela-2024-07-31-124237-m5kbv23bb2hzwv3e-96eff25b.avif"
    ],
    tags: ["Anteprojeto", "Revitalização", "Cobertura", "Fluxos"]
  },
  {
    title: "Suíte Mendonça",
    slug: "suite-mendonca",
    category: "Interiores residenciais",
    shortDescription:
      "Uma suíte elegante que combina referências clássicas e contemporâneas com materiais nobres e iluminação acolhedora.",
    fullDescription:
      "A Suíte Mendonça nasce da união entre dois estilos apreciados pelos clientes: o clássico e o contemporâneo. O mármore, os detalhes dourados, o forro trabalhado com volutas e a cortina ampla criam uma base sofisticada. Já os frisos verticais na cabeceira, a iluminação em LED e o uso do linho trazem leveza e atualidade. O resultado é um ambiente íntimo, refinado e com identidade própria.",
    image: "/assets/imported/036-imagem-do-whatsapp-de-2024-06-10-a-s-21-43-08-432f8037-m7vkpmb8lrikwop4-09f7e570.avif",
    gallery: [
      "/assets/imported/031-imagem-do-whatsapp-de-2024-06-10-a-s-21-43-08-432f8037-m7vkpmb8lrikwop4-403850cd.avif",
      "/assets/imported/036-imagem-do-whatsapp-de-2024-06-10-a-s-21-43-08-432f8037-m7vkpmb8lrikwop4-09f7e570.avif",
      "/assets/imported/041-imagem-do-whatsapp-de-2024-06-10-a-s-21-43-08-432f8037-m7vkpmb8lrikwop4-24c509ab.avif"
    ],
    tags: ["Suíte", "Clássico contemporâneo", "Iluminação", "Interiores"]
  },
  {
    title: "Quarto Sofia",
    slug: "quarto-sofia",
    category: "Interiores infantis",
    shortDescription:
      "Um quarto infantil delicado e funcional, com atmosfera clássica, tons suaves e soluções pensadas para o dia a dia.",
    fullDescription:
      "Para o quarto da Sofia, a proposta foi criar um ambiente infantil com elegância e permanência. O projeto combina referências clássicas e contemporâneas, repetindo elementos como o mármore e o forro trabalhado, mas acrescentando uma leitura mais delicada por meio dos tons rosados, desenhos florais, estofados e lustre de cristal. A marcenaria com portas em arco, a penteadeira e o canto com window seat tornam o espaço mais funcional, acolhedor e encantador.",
    image: "/assets/imported/048-imagem-do-whatsapp-de-2024-06-10-a-s-21-43-39-17fd9ec8-ybn9azedk8tlqo8y-ec094f60.avif",
    gallery: [
      "/assets/imported/043-imagem-do-whatsapp-de-2024-06-10-a-s-21-43-39-17fd9ec8-ybn9azedk8tlqo8y-eb049770.avif",
      "/assets/imported/048-imagem-do-whatsapp-de-2024-06-10-a-s-21-43-39-17fd9ec8-ybn9azedk8tlqo8y-ec094f60.avif",
      "/assets/imported/052-imagem-do-whatsapp-de-2024-06-10-a-s-21-43-39-17fd9ec8-ybn9azedk8tlqo8y-1c431820.avif"
    ],
    tags: ["Quarto infantil", "Marcenaria", "Tons suaves", "Funcionalidade"]
  },
  {
    title: "Empreendimento Rogban",
    slug: "empreendimento-rogban",
    category: "Arquitetura comercial",
    shortDescription:
      "Fachada comercial com linguagem futurista, volumes marcantes e composição entre vidro e pedra.",
    fullDescription:
      "O Empreendimento Rogban explora uma linguagem ligada ao futurismo e à parametria, com liberdade criativa para construir uma fachada de forte presença visual. O corpo da edificação recebe uma leitura envolvente, como se fosse vestido por folhas de vidro e por um invólucro de pedra. A composição angulada, os detalhes precisos e o contraste entre materiais criam uma identidade arquitetônica contemporânea e memorável.",
    image: "/assets/imported/060-imagem-do-whatsapp-de-2024-06-10-a-s-21-43-25-1bbda658-m6ljvdo4ymudrqj7-2e14ef2f.avif",
    gallery: [
      "/assets/imported/055-imagem-do-whatsapp-de-2024-06-10-a-s-21-43-25-1bbda658-m6ljvdo4ymudrqj7-f852b3f8.avif",
      "/assets/imported/060-imagem-do-whatsapp-de-2024-06-10-a-s-21-43-25-1bbda658-m6ljvdo4ymudrqj7-2e14ef2f.avif",
      "/assets/imported/065-imagem-do-whatsapp-de-2024-06-10-a-s-21-43-25-1bbda658-m6ljvdo4ymudrqj7-c68aa680.avif"
    ],
    tags: ["Fachada comercial", "Parametria", "Vidro", "Pedra"]
  },
  {
    title: "Empreendimento Alameda Catuaí",
    slug: "empreendimento-alameda-catuai",
    category: "Arquitetura comercial",
    location: "Santiago do Norte",
    shortDescription:
      "Projeto comercial contemporâneo, pensado para amplitude, vitrines valorizadas e boa permeabilidade visual.",
    fullDescription:
      "O Empreendimento Alameda Catuaí foi desenhado para um conjunto comercial em Santiago do Norte. A proposta cria um espaço amplo, com linguagem contemporânea e composição que favorece a leitura das vitrines. A permeabilidade visual foi tratada como parte central do projeto, contribuindo para aproximar o público dos estabelecimentos e fortalecer a presença do empreendimento na paisagem urbana.",
    image: "/assets/imported/072-captura-de-tela-2024-07-31-125753-mk39d57xx5cgbpjv-58cec8a2.avif",
    gallery: [
      "/assets/imported/067-captura-de-tela-2024-07-31-125753-mk39d57xx5cgbpjv-4326e10a.avif",
      "/assets/imported/072-captura-de-tela-2024-07-31-125753-mk39d57xx5cgbpjv-58cec8a2.avif",
      "/assets/imported/077-captura-de-tela-2024-07-31-125753-mk39d57xx5cgbpjv-25b6b50b.avif"
    ],
    tags: ["Comercial", "Vitrines", "Fachada", "Permeabilidade visual"]
  },
  {
    title: "Farmácia Master Farma",
    slug: "farmacia-master-farma",
    category: "Fachada comercial",
    shortDescription:
      "Fachada comercial que respeita a identidade da marca e acrescenta volume, iluminação e presença urbana.",
    fullDescription:
      "Para a Farmácia Master Farma, o projeto considerou as diretrizes visuais da rede, como paleta de cores e pintura de meia parede. A proposta, no entanto, vai além do painel plano tradicional: a platibanda recebe volumes que avançam sutilmente, permitindo iluminação indireta e criando um cenário mais valorizado para a logomarca. O resultado é uma fachada mais atraente, organizada e alinhada ao posicionamento comercial da marca.",
    image: "/assets/imported/084-captura-de-tela-2024-07-31-130031-yan9bzjy8esnry6g-773da82b.avif",
    gallery: [
      "/assets/imported/079-captura-de-tela-2024-07-31-130031-yan9bzjy8esnry6g-e4ff8c58.avif",
      "/assets/imported/084-captura-de-tela-2024-07-31-130031-yan9bzjy8esnry6g-773da82b.avif",
      "/assets/imported/088-captura-de-tela-2024-07-31-130031-yan9bzjy8esnry6g-3945eae1.avif"
    ],
    tags: ["Farmácia", "Fachada", "Identidade de marca", "Iluminação indireta"]
  },
  {
    title: "Quarto de um Palmeirense",
    slug: "quarto-de-um-palmeirense",
    category: "Interiores infantis",
    shortDescription:
      "Quarto temático que transforma a paixão pelo futebol em uma experiência espacial lúdica e bem integrada.",
    fullDescription:
      "O quarto do Heitor foi pensado para traduzir sua paixão pelo Palmeiras de forma criativa e arquitetônica. O verde remete ao gramado, os elementos cilíndricos fazem referência às traves e a malha quadrangular aplicada na parede e no teto evoca a rede do gol. O painel da TV também recebeu um expositor para a coleção de chuteiras, unindo personalidade, organização e identidade visual em um ambiente funcional.",
    image: "/assets/imported/096-captura-de-tela-2024-07-31-130132-a0xvnrxg9qs1lxdg-574d0b61.avif",
    gallery: [
      "/assets/imported/091-captura-de-tela-2024-07-31-130132-a0xvnrxg9qs1lxdg-de843a72.avif",
      "/assets/imported/096-captura-de-tela-2024-07-31-130132-a0xvnrxg9qs1lxdg-574d0b61.avif",
      "/assets/imported/101-captura-de-tela-2024-07-31-130132-a0xvnrxg9qs1lxdg-53c1adb1.avif"
    ],
    tags: ["Quarto infantil", "Tema esportivo", "Marcenaria", "Personalização"]
  },
  {
    title: "Loja Lurdinha",
    slug: "loja-lurdinha",
    category: "Arquitetura comercial",
    shortDescription:
      "Loja com atmosfera acolhedora, mesclando rusticidade, contemporaneidade e formas arredondadas.",
    fullDescription:
      "A Loja Lurdinha foi criada para uma cliente que desejava unir o rústico ao contemporâneo. Materiais como palha e madeira, combinados à tonalidade terracota, constroem um ambiente acolhedor e intimista. As formas arredondadas aparecem na fachada, nas portas, na marquise e no painel do caixa, reforçando uma identidade visual suave, convidativa e comercialmente marcante.",
    image: "/assets/imported/108-captura-de-tela-2024-07-31-130255-ybg4pyxqa8irpp3o-da6936a6.avif",
    gallery: [
      "/assets/imported/103-captura-de-tela-2024-07-31-130255-ybg4pyxqa8irpp3o-f9ea7a07.avif",
      "/assets/imported/108-captura-de-tela-2024-07-31-130255-ybg4pyxqa8irpp3o-da6936a6.avif",
      "/assets/imported/113-captura-de-tela-2024-07-31-130255-ybg4pyxqa8irpp3o-23fd797c.avif"
    ],
    tags: ["Loja", "Interiores comerciais", "Terracota", "Formas arredondadas"]
  },
  {
    title: "Apartamento VB",
    slug: "apartamento-vb",
    category: "Interiores residenciais",
    location: "Londrina, PR",
    shortDescription:
      "Apartamento compacto para um jovem casal, com layout otimizado, personalidade e linguagem clássica contemporânea.",
    fullDescription:
      "O Apartamento VB foi projetado para um jovem casal de Londrina que buscava aproveitar melhor uma área reduzida. O layout foi pensado para atender às necessidades diárias dos moradores, otimizando circulação, uso e conforto. A escolha do azul naval trouxe autenticidade ao projeto, enquanto os quadros e boiseries adicionam uma camada clássica e sofisticada à composição.",
    image: "/assets/imported/120-captura-de-tela-2024-07-31-130551-m7vkpkgzwdudz3oz-a78c698e.avif",
    gallery: [
      "/assets/imported/115-captura-de-tela-2024-07-31-130551-m7vkpkgzwdudz3oz-232210bb.avif",
      "/assets/imported/120-captura-de-tela-2024-07-31-130551-m7vkpkgzwdudz3oz-a78c698e.avif",
      "/assets/imported/125-captura-de-tela-2024-07-31-130551-m7vkpkgzwdudz3oz-68084740.avif"
    ],
    tags: ["Apartamento", "Layout compacto", "Azul naval", "Boiseries"]
  },
  {
    title: "Escritório RM",
    slug: "escritorio-rm",
    category: "Interiores corporativos",
    shortDescription:
      "Escritório elegante e sóbrio, marcado por iluminação cuidadosa, mármore, couro e tons monocromáticos.",
    fullDescription:
      "O Escritório RM trabalha uma atmosfera de elegância, mistério e sofisticação. A iluminação foi pensada para valorizar materiais e criar profundidade, dialogando com folhas de mármore, couro nos estofados e uma paleta monocromática. O resultado é um ambiente corporativo de presença forte, ideal para transmitir confiança, exclusividade e refinamento.",
    image: "/assets/imported/132-captura-de-tela-2024-07-31-130815-yg29l5obqpigqyv5-5866658c.avif",
    gallery: [
      "/assets/imported/127-captura-de-tela-2024-07-31-130815-yg29l5obqpigqyv5-4c8a7f15.avif",
      "/assets/imported/132-captura-de-tela-2024-07-31-130815-yg29l5obqpigqyv5-5866658c.avif",
      "/assets/imported/137-captura-de-tela-2024-07-31-130815-yg29l5obqpigqyv5-fd12629c.avif"
    ],
    tags: ["Escritório", "Corporativo", "Mármore", "Iluminação"]
  }
];

export const featuredProjects = projects.slice(0, 6);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
