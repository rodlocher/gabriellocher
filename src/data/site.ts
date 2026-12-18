export const SITE_CONFIG = {
  name: "Gabriel Locher",
  tagline: "O Novo Crooner Brasileiro",
  url: "https://www.gabriellocher.com.br",
  locale: "pt_BR",
  coverage: "Shows em todo o Brasil",
  baseCity: "Ribeirão Preto, SP",
  // Substituir pelos contatos oficiais na Fase 3/5
  whatsappNumber: "5516999999999",
  email: "contato@gabriellocher.com.br",
  googleReviewsUrl: "https://www.google.com/search?q=Gabriel+Locher+cantor",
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
    {
      label: "De Volta aos Grandes Bailes — Banda",
      href: "/formatos/de-volta-aos-grandes-bailes",
    },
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
  shortName: string;
  subtitle: string;
  formation: string;
  musiciansCount: string;
  duration: string;
  idealFor: string;
  idealSize: string;
  scale: string;
  summary: string;
  description: string;
  featured?: boolean;
  aspectHint: string;
  mediaNote: string;
  videoNote: string;
  repertoireSummary: string;
  repertoireHighlights: string[];
  whatsIncluded: string[];
  structureNote: string;
  spotifyUrl: string;
  youtubePlaylistUrl: string;
};

export const SHOW_FORMATS: FormatItem[] = [
  {
    slug: "solo",
    name: "Solo",
    shortName: "Solo",
    subtitle: "Voz, guitarra/violão e pedaleiras",
    formation: "Gabriel Locher (voz, guitarra/violão e pedaleiras)",
    musiciansCount: "1 músico (Gabriel)",
    duration: "Até 2 horas (geralmente sem intervalo)",
    idealFor: "Eventos intimistas, receptivos, coquetéis e celebrações menores",
    idealSize: "Até ~80 convidados ou ambientes acolhedores",
    scale: "Intimista",
    summary:
      "Elegância na medida certa para receber convidados com sofisticação, timbres refinados e estrutura enxuta.",
    description:
      "O formato Solo traz a essência do crooner em uma leitura íntima e envolvente. Com voz, guitarra semi-acústica ou violão e recursos de pedaleiras que enriquecem a harmonia, Gabriel cria a atmosfera perfeita para receber convidados, acompanhar jantares e celebrar momentos especiais sem ocupar grande espaço físico.",
    aspectHint: "4:3",
    mediaNote: "Foto do Gabriel em formato Solo com guitarra/violão em ambiente acolhedor",
    videoNote: "Vídeo oficial do formato Solo (voz + guitarra/violão ao vivo)",
    repertoireSummary:
      "Clássicos elegantes de jazz, crooners internacionais, MPB sofisticada, boleros e releituras acústicas dos anos 60, 70 e 80 em dinâmica confortável para conversa.",
    repertoireHighlights: [
      "Clássicos de Frank Sinatra, Nat King Cole, Tony Bennett e Michael Bublé",
      "MPB e Bossa Nova de alto bom gosto para receptivo e jantar",
      "Clássicos internacionais dos anos 60, 70 e 80 em arranjos elegantes",
      "Boleros e canções italianas atemporais",
    ],
    whatsIncluded: [
      "Apresentação contínua de até 2 horas (geralmente sem intervalo)",
      "Curadoria de repertório alinhada previamente com o perfil do evento",
      "Instrumentos pessoais de Gabriel (voz, guitarra/violão e pedaleiras)",
      "Alinhamento direto de cronograma com assessoria ou produção",
    ],
    structureNote:
      "Estrutura técnica enxuta e prática, definida em conjunto com a organização do evento ou empresa de som local conforme o tamanho do ambiente.",
    spotifyUrl: "https://open.spotify.com",
    youtubePlaylistUrl: "https://www.youtube.com/@gabriellocher",
  },
  {
    slug: "duo-acustico",
    name: "Duo Acústico",
    shortName: "Duo Acústico",
    subtitle: "Voz, violão/guitarra e percussão/bateria",
    formation: "Gabriel Locher + percussionista/baterista",
    musiciansCount: "2 músicos",
    duration: "Até 2 horas (geralmente sem intervalo)",
    idealFor: "Receptivos, coquetéis, aniversários, bodas e eventos médios",
    idealSize: "De ~50 a 150 convidados",
    scale: "Pequeno a Médio",
    summary:
      "Mais presença rítmica e balanço que o formato Solo, mantendo montagem ágil e perfeita para ambientes sofisticados.",
    description:
      "O Duo Acústico soma a elegância vocal e harmônica do Gabriel ao pulso rítmico da percussão ou bateria compacta. O resultado é um show leve no começo e com mais balanço à medida que a festa evolui — mantendo montagem enxuta e excelente custo-benefício estrutural.",
    aspectHint: "4:3",
    mediaNote: "Foto do Duo Acústico em apresentação (Gabriel + percussão/bateria)",
    videoNote: "Vídeo oficial do Duo Acústico ao vivo",
    repertoireSummary:
      "Começa suave no clima de coquetel/jantar e ganha swing e ritmo com clássicos dançantes, jazz, sambas clássicos e hits atemporais.",
    repertoireHighlights: [
      "Jazz e swing clássico com balanço envolvente",
      "Sucessos internacionais dos anos 60, 70 e 80",
      "Clássicos brasileiros, MPB e sambas elegantes",
      "Transição suave do receptivo para momentos mais animados",
    ],
    whatsIncluded: [
      "Apresentação contínua de até 2 horas (geralmente sem intervalo)",
      "Gabriel Locher (voz e guitarra/violão) + percussionista/baterista",
      "Repertório curado com alinhamento prévio de preferências",
      "Coordenação de horários e passagem de som com a produção",
    ],
    structureNote:
      "Requer sonorização compatível com o espaço e ponto de energia dedicado; os detalhes técnicos são alinhados diretamente com a produção ou empresa de som contratada.",
    spotifyUrl: "https://open.spotify.com",
    youtubePlaylistUrl: "https://www.youtube.com/@gabriellocher",
  },
  {
    slug: "four-jazz",
    name: "Four Jazz",
    shortName: "Four Jazz — Quarteto",
    subtitle: "Quarteto clássico de jazz e bailes",
    formation: "Gabriel Locher, piano, baixo e bateria",
    musiciansCount: "4 músicos",
    duration: "Até 2 horas (geralmente sem intervalo)",
    idealFor: "Casamentos, eventos corporativos e celebrações de médio porte",
    idealSize: "De ~100 a 250 convidados",
    scale: "Médio a Grande",
    summary:
      "Sonoridade encorpada de banda, elegante e dançante — transita com naturalidade do jantar sofisticado à pista animada.",
    description:
      "O Four Jazz entrega a textura clássica de um quarteto de palco — voz, piano, baixo e bateria — com sonoridade cheia de banda e estrutura mais compacta que a formação com metais. É um dos formatos favoritos para casamentos e eventos corporativos que querem elegância no jantar e energia real na pista.",
    aspectHint: "4:3",
    mediaNote: "Foto do quarteto Four Jazz no palco (voz, piano, baixo e bateria)",
    videoNote: "Vídeo oficial do Four Jazz (Quarteto) ao vivo",
    repertoireSummary:
      "Arranjos encorpados que passam pelo jazz clássico, grandes crooners, soul, disco elegante e clássicos nacionais e internacionais que levantam o salão.",
    repertoireHighlights: [
      "Standard jazz e grandes sucessos eternizados pelos crooners",
      "Clássicos dançantes dos anos 60, 70 e 80",
      "Grandes vozes e clássicos da música brasileira",
      "Curva musical completa: do jantar elegante à pista aquecida",
    ],
    whatsIncluded: [
      "Apresentação contínua de até 2 horas (geralmente sem intervalo)",
      "Quarteto completo: Gabriel Locher, piano, baixo e bateria",
      "Curadoria musical adaptada à dinâmica da festa",
      "Alinhamento técnico completo com assessoria, DJ e equipe de som",
    ],
    structureNote:
      "A estrutura de som, iluminação e palco é definida em conjunto com a organização do evento para garantir fidelidade sonora ao quarteto em todo o salão.",
    spotifyUrl: "https://open.spotify.com",
    youtubePlaylistUrl: "https://www.youtube.com/@gabriellocher",
  },
  {
    slug: "de-volta-aos-grandes-bailes",
    name: "De Volta aos Grandes Bailes",
    shortName: "De Volta aos Grandes Bailes — Banda",
    subtitle: "Banda completa com trio de metais",
    formation: "Gabriel Locher, piano, baixo, bateria, saxofone, trompete e trombone",
    musiciansCount: "7 músicos (com trio de metais)",
    duration: "1h30 a 1h40 (podendo chegar a 2 horas)",
    idealFor:
      "Casamentos grandiosos, convenções, premiações e abertura de pista com impacto",
    idealSize: "Acima de 150 convidados ou eventos de grande impacto visual",
    scale: "Grande Porte",
    featured: true,
    summary:
      "Espetáculo completo com trio de metais, clique, VS e projeções para painel de LED. O impacto visual e sonoro das grandes noites.",
    description:
      "O espetáculo assinatura de Gabriel Locher. Uma formação de 7 músicos no palco com trio de metais (saxofone, trompete e trombone), direção musical com clique e VS sincronizados e conteúdo visual dedicado para painel de LED. É a grandiosidade das Big Bands adaptada para eventos memoráveis — começa sofisticada e explode na abertura da pista.",
    aspectHint: "4:3",
    mediaNote: "Foto da banda completa com metais e painel de LED no palco",
    videoNote:
      "Vídeo oficial da banda (estreia com material atual e recebe a nova edição de 'De Volta aos Grandes Bailes' assim que finalizar)",
    repertoireSummary:
      "O brilho dos metais eleva clássicos de Big Band, Sinatra, soul, disco, Jovem Guarda, rock clássico e sucessos dançantes de diferentes décadas em ritmo de grande baile.",
    repertoireHighlights: [
      "Arranjos com trio de metais inspirados nas grandes Big Bands",
      "Sinatra, Elvis, Ray Charles, Stevie Wonder, Bee Gees e clássicos dos bailes",
      "Sucessos inesquecíveis dos anos 60, 70 e 80 nacionais e internacionais",
      "Conteúdo visual sincronizado para painel de LED e produção de palco",
    ],
    whatsIncluded: [
      "Show completo de 1h30 a 1h40 (podendo chegar a até 2 horas)",
      "7 músicos: Gabriel, piano, baixo, bateria, saxofone, trompete e trombone",
      "Produção musical com clique, VS e imagens sincronizadas para painel de LED",
      "Alinhamento técnico prévio com produção, som, iluminação e painel de LED",
    ],
    structureNote:
      "Por envolver trio de metais, VS e painel de LED, a estrutura técnica de som, iluminação e palco é planejada junto à organização do evento para entregar resultado de espetáculo.",
    spotifyUrl: "https://open.spotify.com",
    youtubePlaylistUrl: "https://www.youtube.com/@gabriellocher",
  },
];

export const EVENT_TYPES = [
  {
    title: "Casamentos",
    eyebrow: "Noivos e Assessorias",
    description:
      "Do receptivo elegante ao jantar memorável, até a abertura da pista com energia lá em cima — entregando a pista cheia para a próxima atração.",
    href: "/casamentos",
    mediaNote:
      "Foto de casamento elegante (casal/convidados curtindo o show ou pista aberta)",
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
  {
    quote:
      "[Espaço reservado para quarto depoimento real aprovado — ex.: assessoria de eventos destacando pontualidade, organização e pista cheia.]",
    author: "Assessoria de Eventos (a aprovar)",
    context: "Casamento • Cidade/UF",
    category: "Casamento",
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

export const WEDDING_FAQS = [
  {
    question: "Gabriel Locher toca na cerimônia religiosa ou apenas na festa?",
    answer:
      "O foco principal de Gabriel Locher é a festa de casamento — receptivo, jantar/coquetel e abertura da pista de dança. A cerimônia possui uma dinâmica protocolar própria, enquanto na recepção o show brilha conduzindo a energia dos convidados até entregar a pista cheia para o DJ ou próxima atração.",
  },
  {
    question: "Em que momento da festa de casamento o show funciona melhor?",
    answer:
      "O formato mais elogiado por noivos e assessorias é entrar no receptivo/jantar com volume confortável e clima elegante e, de forma natural e sem pausas bruscas, crescer a energia até abrir a pista de dança.",
  },
  {
    question: "Qual formato escolher para o meu casamento?",
    answer:
      "Para mini weddings ou receptivos intimistas, o Solo ou o Duo Acústico funcionam perfeitamente. Para casamentos médios com clima elegante e dançante, o Four Jazz (quarteto) é muito procurado. Já para festas maiores que buscam impacto visual, trio de metais e abertura de pista inesquecível, recomendamos a banda De Volta aos Grandes Bailes.",
  },
  {
    question: "Podemos escolher todas as músicas do setlist?",
    answer:
      "O repertório é curado por Gabriel Locher para manter a fluidez e a curva de energia da festa. Alinhamos previamente as preferências e o estilo dos noivos a partir das músicas já ensaiadas pela banda, sem trabalhar com setlist fechado enviado pelo cliente.",
  },
] as const;

export const CORPORATE_FAQS = [
  {
    question: "Quais tipos de eventos corporativos Gabriel Locher atende?",
    answer:
      "Confraternizações de empresa, festas de fim de ano, convenções, premiações, inaugurações, jantares de relacionamento com clientes e coquetéis executivos em todo o Brasil.",
  },
  {
    question: "Como funciona a parte técnica (som, iluminação e rider)?",
    answer:
      "Trabalhamos em sintonia com a produtora do evento ou empresa de sonorização contratada. Enviamos o rider técnico adequado ao formato escolhido e alinhamos passagem de som, horários e logística com antecedência para zero imprevistos.",
  },
  {
    question: "O repertório agrada públicos de diferentes idades e perfis na empresa?",
    answer:
      "Sim. Esse é um dos maiores diferenciais do projeto: clássicos elegantes nacionais e internacionais atravessam gerações com naturalidade, mantendo sofisticação durante o coquetel/jantar e alto astral na hora de celebrar.",
  },
] as const;

export const FORMATS_FAQS = [
  {
    question: "Qual é a duração de cada formato?",
    answer:
      "Os formatos Solo, Duo Acústico e Four Jazz têm duração de até 2 horas, geralmente sem intervalo. A banda De Volta aos Grandes Bailes tem duração habitual de 1h30 a 1h40, podendo chegar a até 2 horas conforme o roteiro do evento.",
  },
  {
    question: "Os contratantes podem montar o setlist do zero?",
    answer:
      "Não trabalhamos com setlist livre montado pelo cliente. O repertório é curado por Gabriel Locher e alinhado previamente conforme as preferências do evento, sempre a partir das músicas já ensaiadas pela banda para garantir qualidade de espetáculo.",
  },
  {
    question: "A estrutura de som e iluminação já está inclusa?",
    answer:
      "A estrutura de som, luz e palco varia muito conforme o espaço, a cidade e o número de convidados. Por isso, ela é definida junto à organização do evento e alinhada na proposta personalizada.",
  },
] as const;

export function getFormatBySlug(slug: string): FormatItem | undefined {
  return SHOW_FORMATS.find((f) => f.slug === slug);
}

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
