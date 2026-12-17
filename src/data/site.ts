export const SITE_CONFIG = {
  name: "Gabriel Locher",
  tagline: "O Novo Crooner Brasileiro",
  url: "https://www.gabriellocher.com.br",
  locale: "pt_BR",
  coverage: "Atendemos todo o Brasil",
  baseCity: "Ribeirão Preto, SP",
  // Substituir pelos contatos oficiais na Fase 3/5
  whatsappNumber: "5516999999999",
  email: "contato@gabriellocher.com.br",
  social: {
    instagram: "https://www.instagram.com/gabriellocher",
    youtube: "https://www.youtube.com/@gabriellocher",
    spotify: "https://open.spotify.com",
  },
} as const;

export const MAIN_NAV = [
  { label: "Início", href: "/" },
  { label: "Casamentos", href: "/casamentos" },
  { label: "Corporativo", href: "/corporativo" },
  { label: "Formatos", href: "/formatos" },
  { label: "Depoimentos", href: "/depoimentos" },
  { label: "Sobre", href: "/sobre" },
] as const;

export const FOOTER_LINKS = {
  eventos: [
    { label: "Casamentos", href: "/casamentos" },
    { label: "Eventos Corporativos", href: "/corporativo" },
    { label: "Aniversários Adultos e Bodas", href: "/aniversarios-e-bodas" },
  ],
  formatos: [
    { label: "Todos os Formatos", href: "/formatos" },
    { label: "Solo", href: "/formatos/solo" },
    { label: "Duo Acústico", href: "/formatos/duo-acustico" },
    { label: "Four Jazz — Quarteto", href: "/formatos/four-jazz" },
    { label: "De Volta aos Grandes Bailes — Banda", href: "/formatos/de-volta-aos-grandes-bailes" },
  ],
  institucional: [
    { label: "Sobre Gabriel Locher", href: "/sobre" },
    { label: "Depoimentos", href: "/depoimentos" },
    { label: "Guias de Contratação", href: "/guias" },
    { label: "Área do Contratante e Imprensa", href: "/sobre#imprensa" },
    { label: "Política de Privacidade", href: "/privacidade" },
  ],
} as const;

export type FormatItem = {
  slug: string;
  name: string;
  subtitle: string;
  formation: string;
  duration: string;
  idealFor: string;
  scale: string;
  summary: string;
  featured?: boolean;
  aspectHint: string;
  mediaNote: string;
};

export const SHOW_FORMATS: FormatItem[] = [
  {
    slug: "solo",
    name: "Solo",
    subtitle: "Voz, guitarra/violão e pedaleiras",
    formation: "Gabriel Locher (voz, guitarra/violão e pedaleiras)",
    duration: "Até 2 horas (geralmente sem intervalo)",
    idealFor: "Eventos intimistas, receptivos, coquetéis e celebrações menores",
    scale: "Intimista",
    summary:
      "Elegância na medida certa para receber convidados com sofisticação, timbres refinados e estrutura enxuta.",
    aspectHint: "4:3",
    mediaNote: "Foto do Gabriel em formato Solo com guitarra/violão em ambiente acolhedor",
  },
  {
    slug: "duo-acustico",
    name: "Duo Acústico",
    subtitle: "Voz, violão/guitarra e percussão/bateria",
    formation: "Gabriel Locher + percussionista/baterista",
    duration: "Até 2 horas (geralmente sem intervalo)",
    idealFor: "Receptivos, coquetéis, aniversários, bodas e eventos médios",
    scale: "Pequeno a Médio",
    summary:
      "Mais presença rítmica e balanço que o formato Solo, mantendo montagem ágil e perfeita para ambientes sofisticados.",
    aspectHint: "4:3",
    mediaNote: "Foto do Duo Acústico em apresentação (Gabriel + percussão/bateria)",
  },
  {
    slug: "four-jazz",
    name: "Four Jazz",
    subtitle: "Quarteto clássico de jazz e bailes",
    formation: "Gabriel Locher, piano, baixo e bateria",
    duration: "Até 2 horas (geralmente sem intervalo)",
    idealFor: "Casamentos, eventos corporativos e celebrações de médio porte",
    scale: "Médio a Grande",
    summary:
      "Sonoridade encorpada de banda, elegante e dançante — transita com naturalidade do jantar sofisticado à pista animada.",
    aspectHint: "4:3",
    mediaNote: "Foto do quarteto Four Jazz no palco (voz, piano, baixo e bateria)",
  },
  {
    slug: "de-volta-aos-grandes-bailes",
    name: "De Volta aos Grandes Bailes",
    subtitle: "Banda completa com trio de metais",
    formation: "Gabriel Locher, piano, baixo, bateria, saxofone, trompete e trombone",
    duration: "1h30 a 1h40 (podendo chegar a 2 horas)",
    idealFor: "Casamentos grandiosos, convenções, premiações e abertura de pista com impacto",
    scale: "Grande Porte",
    featured: true,
    summary:
      "Espetáculo completo com trio de metais, clique, VS e projeções para painel de LED. O impacto visual e sonoro das grandes noites.",
    aspectHint: "4:3",
    mediaNote: "Foto da banda completa com metais e painel de LED no palco",
  },
];

export const EVENT_TYPES = [
  {
    title: "Casamentos",
    eyebrow: "Noivos e Assessorias",
    description:
      "Do receptivo elegante ao jantar memorável, até a abertura da pista com energia lá em cima — entregando a pista cheia para a próxima atração.",
    href: "/casamentos",
    mediaNote: "Foto de casamento elegante (casal/convidados curtindo o show ou pista aberta)",
  },
  {
    title: "Eventos Corporativos",
    eyebrow: "Empresas e Produtores",
    description:
      "Confraternizações, festas de fim de ano, convenções, premiações, inaugurações e coquetéis com postura impecável e produção profissional.",
    href: "/corporativo",
    mediaNote: "Foto de evento corporativo / palco com iluminação profissional e plateia",
  },
  {
    title: "Aniversários Adultos e Bodas",
    eyebrow: "40, 50, 60, 70, 80 anos e Bodas",
    description:
      "Clássicos que emocionam e unem gerações — da chegada dos familiares e amigos ao clima contagiante de grande baile.",
    href: "/aniversarios-e-bodas",
    mediaNote: "Foto de celebração familiar/bodas com convidados sorrindo e dançando",
  },
] as const;

export const HOME_TESTIMONIALS = [
  {
    quote:
      "[Espaço reservado para depoimento real de noivos ou assessoria aprovado do Dropbox — ex.: destaque para a elegância no receptivo e a energia na abertura da pista.]",
    author: "Nome da Contratante (a aprovar)",
    context: "Casamento • Cidade/UF",
    category: "Casamento",
  },
  {
    quote:
      "[Espaço reservado para depoimento real de evento corporativo aprovado — ex.: profissionalismo, repertório que agradou todos os públicos e organização com a produção.]",
    author: "Nome do Contratante (a aprovar)",
    context: "Evento Corporativo • Cidade/UF",
    category: "Corporativo",
  },
  {
    quote:
      "[Espaço reservado para depoimento real de aniversário/bodas aprovado — ex.: emoção das gerações cantando e dançando os clássicos juntos.]",
    author: "Nome da Família (a aprovar)",
    context: "Aniversário / Bodas • Cidade/UF",
    category: "Aniversário e Bodas",
  },
] as const;

export const HOME_FAQS = [
  {
    question: "Gabriel Locher atende eventos fora do estado de São Paulo?",
    answer:
      "Sim. Atendemos eventos em todo o Brasil. Cada proposta é montada sob medida considerando o formato escolhido, a cidade do evento, a estrutura local e a logística de deslocamento e hospedagem.",
  },
  {
    question: "Qual é a duração média do show em casamentos e eventos?",
    answer:
      "Os shows têm duração de até duas horas, geralmente em formato contínuo e sem intervalo, construídos em curva crescente: começam leves no receptivo ou jantar e evoluem até a pista de dança.",
  },
  {
    question: "Qual a diferença entre os quatro formatos disponíveis?",
    answer:
      "O Solo e o Duo Acústico são ideais para receptivos, coquetéis e eventos intimistas ou médios. O Four Jazz (quarteto) entrega sonoridade de banda com estrutura mais compacta. Já o De Volta aos Grandes Bailes (banda com trio de metais e visual para painel de LED) é o espetáculo completo para festas maiores e abertura de pista de alto impacto.",
  },
  {
    question: "Como funciona a escolha do repertório?",
    answer:
      "O repertório é curado por Gabriel Locher com clássicos nacionais e internacionais dos anos 60, 70, 80, jazz e grandes bailes. Preferências dos contratantes são alinhadas previamente a partir das músicas já ensaiadas pela banda, garantindo fluidez e excelência musical.",
  },
] as const;

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
