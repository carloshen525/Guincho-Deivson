// =============================================================
// PERSONALIZAÇÃO DA PRÉVIA
// -------------------------------------------------------------
// Para adaptar a prévia a um novo cliente, altere apenas os
// valores do bloco "businessInfo" abaixo:
//
//   name          -> nome da empresa
//   city          -> cidade usada nas frases curtas
//   cityState     -> cidade e estado (ex.: "Campinas - SP")
//   phoneDisplay  -> telefone como aparece na tela
//   whatsappNumber-> DDI + DDD + número, somente dígitos
//   areasServed   -> áreas/bairros/rodovias atendidos
//
// O restante do site se atualiza automaticamente.
// =============================================================

const whatsappNumber = "5531995947741"; // DDI + DDD + número, somente dígitos

const whatsappMessage =
  "Olá! Preciso de um guincho. Gostaria de solicitar atendimento.";

export const businessInfo = {
  name: "GUINCHO DEIVSON REBOQUE 24H CARROS E MAQUINAS",
  city: "Betim",
  cityState: "Betim - MG",
  phoneDisplay: "(31) 99594-7741",
  phoneCallUrl: `tel:+${whatsappNumber}`,
  whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`,
  availability: "Atendimento 24 horas, todos os dias da semana",
  address: "Av. Manoel Alves Severo, 247",
  neighborhood: "Bom Retiro",
  postalCode: "CEP 32606-550",
  mapsUrl:
    "https://maps.google.com/?q=Av.+Manoel+Alves+Severo,+247,+Bom+Retiro,+Betim+MG",
  rating: "4,9",
  reviewsCount: "29",
  heroTitleBefore: "Guincho 24 Horas em",
  heroTitleHighlight: "Betim",
  heroTitleAfter: "e Região Metropolitana",
  heroSubtitle:
    "Atendimento rápido para carros, motos e máquinas. Reboque 24 horas com segurança e agilidade.",
  primaryCtaLabel: "Solicitar Guincho Agora",
  secondaryCtaLabel: "Ligar agora",
  about:
    "A Guincho Deivson Reboque 24H atua oferecendo serviços de guincho e reboque para carros, motos e máquinas, com atendimento rápido em Betim e toda a Região Metropolitana de Belo Horizonte. Trabalhamos 24 horas por dia, priorizando segurança, agilidade e um atendimento de qualidade.",
  seoTitle: "Guincho 24 Horas em Betim | Deivson Reboque",
  seoDescription:
    "Guincho 24 horas em Betim, Contagem e região. Reboque para carros, motos e máquinas com atendimento rápido pelo WhatsApp.",
  areasServed: [
    "Betim",
    "Contagem",
    "Belo Horizonte",
    "Ibirité",
    "Sarzedo",
    "Região Metropolitana de BH",
  ],
};

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#beneficios" },
  { label: "Atendimento", href: "#atendimento" },
  { label: "Contato", href: "#contato" },
];

export const benefits = [
  {
    title: "Guincho 24 Horas",
    description:
      "Atendimento emergencial 24 horas por dia, todos os dias da semana, em Betim e região.",
    icon: "Clock",
  },
  {
    title: "Reboque de Carros",
    description:
      "Remoção e transporte de carros com plataforma e equipamentos adequados.",
    icon: "Car",
  },
  {
    title: "Reboque de Motos",
    description:
      "Transporte seguro de motos com fixação correta e cuidado total.",
    icon: "Bike",
  },
  {
    title: "Transporte de Máquinas",
    description:
      "Transporte de máquinas e equipamentos pesados com segurança.",
    icon: "Cog",
  },
  {
    title: "Auto Socorro",
    description:
      "Socorro rápido no local para carros, motos e máquinas.",
    icon: "LifeBuoy",
  },
  {
    title: "Remoção de Veículos",
    description:
      "Remoção ágil de veículos em vias urbanas e rodovias.",
    icon: "Truck",
  },
  {
    title: "Transporte Programado",
    description:
      "Agende o transporte do seu veículo com praticidade e pontualidade.",
    icon: "CalendarClock",
  },
  {
    title: "Atendimento em Rodovias",
    description:
      "Socorro em rodovias e estradas da Região Metropolitana de Belo Horizonte.",
    icon: "Route",
  },
];

export const serviceGallery = [
  {
    src: "/images/preview-caminhao.jpg",
    alt: "Caminhão guincho da Deivson Reboque transportando veículo",
    caption: '⭐⭐⭐⭐⭐ "Atendimento muito rápido. Recomendo."',
  },
  {
    src: "/images/preview-remocao.jpg",
    alt: "Remoção de veículo sobre plataforma com segurança",
    caption: '⭐⭐⭐⭐⭐ "Preço justo e muito cuidadoso com meu carro."',
  },
  {
    src: "/images/preview-detalhe.jpg",
    alt: "Caminhão guincho da Deivson Reboque em atendimento",
    caption: '⭐⭐⭐⭐⭐ "Chegou rapidamente e resolveu meu problema."',
  },
];
