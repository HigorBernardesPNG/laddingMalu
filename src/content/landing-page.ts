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
      "Divórcios, guarda, pensão, união estável e regulamentação de visitas.",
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
      "Proteção de dados e consultoria sobre privacidade digital.",
  },
  {
    image: {
      src: "/images/outrasAreas.svg",
      alt: "Representação de outras áreas do Direito",
    },
    title: "Outras Áreas",
    description:
      "Atuação em outras áreas do Direito. Consulte para avaliar seu caso.",
  },
];

export const aboutText =
  "Maria Luiza Munhoz é graduada em Direito pela Universidade Estadual de Mato Grosso do Sul (UEMS). Possui formação complementar em Processo Civil pela Fundação Getulio Vargas (FGV), bem como em Direito Digital e Lei Geral de Proteção de Dados (LGPD) pela Pontifícia Universidade Católica do Rio Grande do Sul (PUCRS). Inscrita na OAB/SP sob o nº 508.008, atua em todo o Brasil com responsabilidade e comprometimento na condução de demandas jurídicas diversas, oferecendo soluções objetivas, seguras e alinhadas à ética profissional.";

export const contactText =
  "Para dúvidas iniciais, agendamento de consultas ou início do atendimento jurídico, entre em contato diretamente pelo WhatsApp. O primeiro passo para a solução do seu caso pode começar com uma conversa segura e orientada.";
