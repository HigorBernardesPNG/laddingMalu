const WHATSAPP_MESSAGE =
  "Olá, encontrei seu site e gostaria de mais informações sobre o atendimento jurídico.";

export const siteConfig = {
  name: "Maria Luiza Munhoz",
  professionalTitle: "Advogada",
  oab: "OAB/SP 508.008",
  url: "https://mlmunhoz.adv.br",
  email: "marialuizamunhoz@hotmail.com",
  secondaryEmail: "jlmvendas@hotmail.com",
  phone: {
    display: "(67) 98118-2850",
    international: "+55 67 98118-2850",
    digits: "5567981182850",
  },
  location: {
    city: "Aparecida do Taboado",
    state: "MS",
    country: "BR",
  },
  social: {
    instagram: "https://www.instagram.com/marialumunhoz",
    linkedin: "https://www.linkedin.com/in/marialumunhoz",
  },
} as const;

export const whatsappUrl = `https://wa.me/${siteConfig.phone.digits}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;
