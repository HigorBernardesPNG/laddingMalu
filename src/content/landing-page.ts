export type PracticeArea = {
  image: {
    src: string;
    alt: string;
  };
  title: string;
  description: string;
};

export const practiceAreas: PracticeArea[] = [
  {
    image: {
      src: "/images/direitoCivil.svg",
      alt: "Representação do Direito Civil",
    },
    title: "Direito Civil",
    description:
      "Contratos, cobranças, indenizações e outras demandas patrimoniais.",
  },
  {
    image: {
      src: "/images/direitoDaFamilia.svg",
      alt: "Representação do Direito de Família",
    },
    title: "Direito de Família",
    description:
      "Divórcios, guarda, pensão alimentícia e demais questões familiares.",
  },
  {
    image: {
      src: "/images/direitoDoConsumidor.svg",
      alt: "Representação do Direito do Consumidor",
    },
    title: "Direito do Consumidor",
    description:
      "Defesa em compras com defeito, cobranças indevidas e serviços mal prestados.",
  },
  {
    image: {
      src: "/images/direitoTrabalhista.svg",
      alt: "Representação do Direito Trabalhista",
    },
    title: "Direito Trabalhista",
    description:
      "Ações de vínculo, verbas rescisórias, horas extras e acidentes de trabalho.",
  },
  {
    image: {
      src: "/images/direitoDigitalELGPD.svg",
      alt: "Representação do Direito Digital e da LGPD",
    },
    title: "Direito Digital e LGPD",
    description:
      "Proteção de dados e consultoria sobre privacidade digital e conformidade.",
  },
  {
    image: {
      src: "/images/outrasAreas.svg",
      alt: "Representação de outras áreas do Direito",
    },
    title: "Outras demandas",
    description:
      "Atendimento jurídico em diversas áreas, com soluções personalizadas para cada caso.",
  },
];

export const aboutParagraphs = [
  "Maria Luiza Munhoz é graduada em Direito pela Universidade Estadual de Mato Grosso do Sul (UEMS). Possui formação complementar em Processo Civil pela Fundação Getulio Vargas (FGV), bem como em Direito Digital e Lei Geral de Proteção de Dados (LGPD) pela Pontifícia Universidade Católica do Rio Grande do Sul (PUCRS).",
  "Inscrita na OAB/SP sob o nº 508.008, atua em todo o Brasil com responsabilidade e comprometimento na condução de demandas jurídicas diversas, oferecendo soluções objetivas, seguras e alinhadas à ética profissional.",
];

export const aboutMobileText =
  "Advogada inscrita na OAB/SP 508.008, com formação em Direito e especializações em Direito Digital e LGPD e Processo Civil. Atuação comprometida, ética e alinhada às necessidades de cada cliente.";

export const contactText =
  "Converse diretamente com a advogada para apresentar sua situação e entender os próximos passos.";

export const contactMobileText =
  "Tire dúvidas, agende um horário e receba orientação com segurança.";
