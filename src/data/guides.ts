export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type GuideFaq = {
  question: string;
  answer: string;
};

export type GuideItem = {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Casamentos" | "Formatos" | "Corporativo" | "Aniversários e Bodas" | "Produção" | "Cultura Musical";
  readingTime: string;
  description: string;
  directAnswer: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  relatedSlugs: string[];
};

export const GUIDES: GuideItem[] = [
  {
    slug: "quanto-custa-banda-ou-cantor-para-casamento",
    title: "Quanto custa uma banda ou cantor para casamento?",
    shortTitle: "Quanto custa uma banda ou cantor para casamento?",
    category: "Casamentos",
    readingTime: "5 min de leitura",
    description:
      "Entenda o que realmente define o investimento em uma banda ou cantor profissional para casamento: formato, músicos, cidade, logística, som, iluminação e produção.",
    directAnswer:
      "O investimento em uma banda ou cantor profissional para casamento não segue uma tabela única: ele varia principalmente conforme o formato musical escolhido (do Solo à Banda com metais), o número de músicos envolvidos, a duração da apresentação, a cidade do evento (deslocamento e hospedagem) e a estrutura técnica de som, luz e palco.",
    sections: [
      {
        heading: "Por que não existe um preço único para música ao vivo em casamento",
        paragraphs: [
          "Quando noivos começam a pesquisar música ao vivo, é comum encontrar orçamentos com diferenças grandes entre si. Isso acontece porque contratar um show profissional para casamento não é comprar um produto padronizado — é contratar uma operação artística e logística sob medida para uma data única.",
          "Enquanto uma apresentação intimista em voz e violão exige uma logística compacta, um espetáculo completo com banda, trio de metais e visual sincronizado para painel de LED envolve equipe maior, ensaios específicos, direção musical e coordenação técnica com a produtora do evento.",
        ],
      },
      {
        heading: "Os 6 fatores que mais influenciam o valor da proposta",
        paragraphs: [
          "Ao comparar propostas de cantores e bandas para casamento, vale observar exatamente o que compõe o investimento:",
        ],
        bullets: [
          "Formato e número de músicos: Solo (1 músico), Duo Acústico (2), Quarteto (4) ou Banda completa com trio de metais (7 músicos) têm custos operacionais distintos.",
          "Duração e dinâmica do show: apresentações contínuas de até duas horas sem intervalo exigem preparo vocal, ritmo contínuo e repertório ensaiado de ponta a ponta.",
          "Cidade e logística: em eventos fora da cidade-base da banda, deslocamento terrestre ou aéreo, alimentação, diárias e hospedagem entram calculados na proposta.",
          "Som, iluminação e palco: dependendo do espaço e do número de convidados, a sonorização é contratada à parte com uma empresa técnica parceira do evento.",
          "Produção e tecnologia de palco: shows com clique, VS e imagens dedicadas para painel de LED entregam acabamento de espetáculo.",
          "Experiência e formação dos artistas: músicos com trajetória consolidada, pontualidade e leitura de pista reduzem drasticamente o risco de imprevistos no grande dia.",
        ],
      },
      {
        heading: "Cuidado com orçamentos muito abaixo da média de mercado",
        paragraphs: [
          "No casamento, não existe segunda chance: se a música falha, o clima da festa esfria imediatamente. Valores muito abaixo do padrão profissional costumam esconder falta de ensaio, ausência de backup técnico, músicos substitutos de última hora ou pouca experiência em conduzir a transição do jantar para a pista.",
          "Mais importante do que buscar o menor preço isolado é alinhar o formato certo ao porte da sua festa. Muitas vezes, um Quarteto bem sonorizado em um casamento de 140 convidados entrega muito mais impacto e sofisticação do que uma banda grande mal estruturada.",
        ],
      },
    ],
    faqs: [
      {
        question: "Por que o site do Gabriel Locher não publica tabela de preços?",
        answer:
          "Porque cada casamento tem uma combinação única de data, cidade, formato musical, número de convidados e logística. Montar a proposta sob medida garante transparência e evita valores genéricos que não refletem a realidade do seu evento.",
      },
      {
        question: "Quais dados preciso enviar para receber um orçamento rápido?",
        answer:
          "Basta informar a data prevista, a cidade, o número estimado de convidados, o tipo de espaço e se já tem preferência por algum dos quatro formatos.",
      },
    ],
    primaryCta: { label: "Pedir orçamento sob medida", href: "/orcamento?evento=casamento" },
    secondaryCta: { label: "Ver os 4 formatos", href: "/formatos" },
    relatedSlugs: [
      "solo-duo-quarteto-ou-banda-qual-formato-combina-com-sua-festa",
      "som-e-iluminacao-da-festa-por-que-nao-economizar-no-rider",
      "musicas-para-casamento-receptivo-jantar-e-pista",
    ],
  },
  {
    slug: "solo-duo-quarteto-ou-banda-qual-formato-combina-com-sua-festa",
    title: "Solo, Duo, Quarteto ou Banda: qual formato combina com sua festa?",
    shortTitle: "Solo, Duo, Quarteto ou Banda: qual escolher?",
    category: "Formatos",
    readingTime: "5 min de leitura",
    description:
      "Compare Solo, Duo Acústico, Four Jazz (Quarteto) e Banda com trio de metais por tamanho de evento, espaço, clima e momento da festa.",
    directAnswer:
      "Escolha o Solo ou o Duo Acústico para eventos intimistas, receptivos e coquetéis (até ~150 convidados); o Four Jazz (Quarteto) quando quiser sonoridade cheia de banda com estrutura mais compacta (100 a 250 convidados); e a Banda De Volta aos Grandes Bailes (7 músicos com trio de metais e painel de LED) para festas maiores e abertura de pista de alto impacto.",
    sections: [
      {
        heading: "Como acertar no formato sem subestimar nem exagerar na estrutura",
        paragraphs: [
          "Um dos erros mais comuns ao contratar música ao vivo é escolher a formação apenas pelo gosto pessoal sem cruzar com o tamanho do salão, a acústica do local e o papel do show no roteiro da festa.",
          "Os quatro formatos de Gabriel Locher compartilham a mesma assinatura vocal e curadoria de clássicos elegantes, mas cada um foi desenhado para uma escala diferente de evento.",
        ],
      },
      {
        heading: "Resumo prático dos quatro formatos",
        paragraphs: [
          "Veja onde cada formação brilha mais:",
        ],
        bullets: [
          "Solo (Gabriel — voz, guitarra/violão e pedaleiras): perfeito para mini weddings, jantares em casa, receptivos sofisticados e coquetéis executivos onde a conversa precisa fluir com conforto.",
          "Duo Acústico (Gabriel + percussionista/baterista): adiciona pulso rítmico e mais balanço mantendo estrutura enxuta. Ótimo para aniversários, bodas, receptivos mais animados e eventos pequenos a médios.",
          "Four Jazz — Quarteto (Gabriel, piano, baixo e bateria): entrega textura real de banda, elegante no jantar e dançante na pista, sem exigir palco gigante. Excelente equilíbrio para casamentos e eventos corporativos.",
          "De Volta aos Grandes Bailes — Banda (7 músicos com saxofone, trompete e trombone + clique, VS e painel de LED): o espetáculo completo para casamentos grandiosos, convenções e festas que pedem impacto visual e abertura de pista inesquecível.",
        ],
      },
      {
        heading: "Qual momento da festa você quer valorizar?",
        paragraphs: [
          "Se o objetivo principal for criar uma atmosfera acolhedora na chegada dos convidados e no jantar, Solo e Duo cumprem esse papel com primor. Se a ideia for conduzir a festa do receptivo até levantar os convidados para a pista de dança, o Four Jazz e a Banda De Volta aos Grandes Bailes entregam a potência necessária para essa virada.",
        ],
      },
    ],
    faqs: [
      {
        question: "Posso ouvir e assistir a cada formato antes de decidir?",
        answer:
          "Sim. Na página Formatos do site, cada uma das quatro formações possui vídeo ao vivo, formação exata, playlist de repertório no Spotify e playlist no YouTube.",
      },
      {
        question: "Se eu ainda estiver em dúvida, vocês ajudam a escolher?",
        answer:
          "Com certeza. Ao enviar a cidade, o espaço e o número estimado de convidados no formulário de orçamento, indicamos o formato que melhor equilibra impacto e estrutura para a sua festa.",
      },
    ],
    primaryCta: { label: "Comparar os 4 formatos", href: "/formatos" },
    secondaryCta: { label: "Pedir recomendação", href: "/orcamento" },
    relatedSlugs: [
      "quanto-custa-banda-ou-cantor-para-casamento",
      "som-e-iluminacao-da-festa-por-que-nao-economizar-no-rider",
      "musicas-para-casamento-receptivo-jantar-e-pista",
    ],
  },
  {
    slug: "som-e-iluminacao-da-festa-por-que-nao-economizar-no-rider",
    title: "Som e iluminação da festa: por que não economizar no rider",
    shortTitle: "Som e iluminação: por que não economizar no rider",
    category: "Produção",
    readingTime: "4 min de leitura",
    description:
      "A dica de ouro de Gabriel Locher para contratantes: entenda por que a qualidade do som e da empresa técnica interfere diretamente no resultado de qualquer show ao vivo.",
    directAnswer:
      "Uma banda excelente tocando em um sistema de som ruim entrega som ruim ao público. Investir em uma boa empresa de sonorização e iluminação — seguindo o rider técnico adequado ao formato — não é luxo nem capricho: é o que garante voz nítida, volume confortável na conversa e impacto limpo na pista.",
    sections: [
      {
        heading: "O som é o 'alto-falante' do investimento que você fez na música",
        paragraphs: [
          "Quando contratantes planejam um casamento, bodas ou convenção corporativa, é natural dar atenção especial à decoração, ao buffet e à atração musical — e deixar a empresa de som para o final do orçamento.",
          "Na prática, o sistema de sonorização é o canal por onde todo o trabalho dos músicos chega aos ouvidos dos seus convidados. Um equipamento subdimensionado gera microfonia, voz abafada, excesso de volume perto das mesas e falta de clareza no fundo do salão.",
        ],
      },
      {
        heading: "O que muda quando o som e a luz são bem feitos",
        paragraphs: [
          "Não se trata de contratar equipamentos exagerados ou exigências rebuscadas, mas de escolher uma empresa séria e dimensionada para o seu espaço:",
        ],
        bullets: [
          "Conforto acústico no receptivo e jantar: com som limpo e bem distribuído, todos ouvem cada detalhe dos arranjos sem precisar gritar para conversar.",
          "Presença de palco na pista: quando o ritmo sobe, os graves, metais e voz crescem com pressão agradável e zero distorção.",
          "Iluminação cênica que valoriza fotos e vídeo: uma boa luz de palco transforma o visual da banda nas fotos oficiais e cria clima imediato de espetáculo.",
          "Tranquilidade na passagem de som: técnicos experientes resolvem o alinhamento rápido, sem atrasar a abertura do salão.",
        ],
      },
      {
        heading: "Como alinhar isso sem dor de cabeça",
        paragraphs: [
          "Nos eventos com Gabriel Locher, a estrutura técnica é sempre alinhada em conjunto com a organização do evento, assessoria ou produtora. Passamos orientações claras e proporcionais ao formato contratado — seja um Solo intimista ou a Banda completa com painel de LED.",
        ],
      },
    ],
    faqs: [
      {
        question: "O rider técnico de um show Solo é igual ao da Banda completa?",
        answer:
          "Não. Cada formato tem um rider proporcional: o Solo e o Duo exigem estrutura bem mais enxuta, enquanto o Quarteto e a Banda com trio de metais pedem sonorização e monitoração compatíveis com mais instrumentos no palco.",
      },
      {
        question: "Vocês conversam diretamente com a empresa de som da minha festa?",
        answer:
          "Sim. Nossa equipe alinha todos os detalhes técnicos diretamente com a empresa de sonorização ou produtora para que você não precise se preocupar com termos técnicos.",
      },
    ],
    primaryCta: { label: "Conhecer os formatos", href: "/formatos" },
    secondaryCta: { label: "Pedir orçamento", href: "/orcamento" },
    relatedSlugs: [
      "solo-duo-quarteto-ou-banda-qual-formato-combina-com-sua-festa",
      "quanto-custa-banda-ou-cantor-para-casamento",
      "musica-para-confraternizacao-de-empresa-como-escolher",
    ],
  },
  {
    slug: "musicas-para-casamento-receptivo-jantar-e-pista",
    title: "Músicas para casamento: receptivo, jantar e pista",
    shortTitle: "Músicas para casamento: receptivo, jantar e pista",
    category: "Casamentos",
    readingTime: "5 min de leitura",
    description:
      "Como planejar a música de cada etapa do casamento: entenda a diferença entre cerimônia, receptivo, jantar/coquetel e abertura de pista.",
    directAnswer:
      "Um casamento inesquecível divide a trilha sonora em quatro momentos distintos: a cerimônia (emocional e protocolar), o receptivo (acolhedor e elegante), o jantar/coquetel (envolvente sem atrapalhar a conversa) e a pista (energia crescente). Um show em curva contínua conecta receptivo, jantar e pista sem quebrar o clima da festa.",
    sections: [
      {
        heading: "Cerimônia × Festa: dois momentos com funções diferentes",
        paragraphs: [
          "A cerimônia tem um roteiro de entradas, votos e bênçãos — pede música solene e sincronizada com o cerimonial. Já a festa (recepção) é onde os convidados celebram, conversam, jantam e dançam.",
          "O espetáculo de Gabriel Locher atua justamente na festa, onde a versatilidade do crooner permite conduzir a noite inteira em uma linha elegante e crescente.",
        ],
      },
      {
        heading: "O que funciona melhor em cada etapa da recepção",
        paragraphs: [
          "Organizar o clima musical por blocos evita que a festa comece acelerada demais ou demore demais para engrenar:",
        ],
        bullets: [
          "Receptivo (chegada dos convidados): jazz suave, Bossa Nova e crooners clássicos em volume confortável para os primeiros brindes e abraços.",
          "Jantar / Coquetel: clássicos internacionais e brasileiros que despertam memória afetiva e mantêm a sala viva, agradando pais, avós, padrinhos e amigos.",
          "Virada para a pista: arranjos mais ritmados dos anos 60, 70 e 80, soul, swing e grandes bailes que naturalmente levantam os convidados das mesas.",
          "Entrega para a próxima atração: encerrar o show com o salão cheio e aquecido torna a entrada do DJ (ou banda seguinte) imediata e natural.",
        ],
      },
    ],
    faqs: [
      {
        question: "Qual a vantagem de ter uma única atração fazendo receptivo, jantar e abertura de pista?",
        answer:
          "Você evita pausas longas de troca de palco e garante uma evolução natural da energia da festa — sem saltos bruscos de estilo ou volume.",
      },
    ],
    primaryCta: { label: "Ver página de Casamentos", href: "/casamentos" },
    secondaryCta: { label: "Pedir orçamento de casamento", href: "/orcamento?evento=casamento" },
    relatedSlugs: [
      "receptivo-de-casamento-como-funciona-a-musica-no-inicio-da-festa",
      "quanto-custa-banda-ou-cantor-para-casamento",
      "solo-duo-quarteto-ou-banda-qual-formato-combina-com-sua-festa",
    ],
  },
  {
    slug: "receptivo-de-casamento-como-funciona-a-musica-no-inicio-da-festa",
    title: "Receptivo de casamento: como funciona a música no início da festa",
    shortTitle: "Receptivo de casamento: música no início da festa",
    category: "Casamentos",
    readingTime: "4 min de leitura",
    description:
      "Chegada dos convidados, primeiros drinks, conversa, jantar e aquecimento: entenda por que começar leve e crescer funciona para todas as idades.",
    directAnswer:
      "O receptivo de casamento define a primeira impressão da festa. Começar com música ao vivo elegante em volume confortável acolhe os convidados durante os primeiros drinks e o jantar, e permite crescer a energia aos poucos até abrir a pista — conquistando todas as gerações sem cansar o ouvido.",
    sections: [
      {
        heading: "A primeira impressão que os convidados levam da festa",
        paragraphs: [
          "Logo após a cerimônia, enquanto os noivos fazem as fotos oficiais, os convidados chegam ao salão, pegam o primeiro drink e reencontram amigos e familiares. Esse intervalo — que costuma durar entre 40 minutos e 1 hora — é decisivo para o clima da noite.",
          "Quando há música ao vivo elegante já recebendo o público, o salão ganha vida imediata, sofisticação e calor humano, muito diferente de um som mecânico solto no fundo.",
        ],
      },
      {
        heading: "Por que começar leve e crescer funciona para diferentes idades",
        paragraphs: [
          "Casamentos reúnem pessoas de 20 a 80 anos no mesmo ambiente. Se o som começa alto demais, familiares mais velhos se incomodam; se fica parado demais a noite toda, os mais jovens não se animam.",
          "A curva musical pensada por Gabriel Locher começa acolhedora no receptivo, ganha corpo durante o jantar com clássicos que todos conhecem e cresce organicamente até transformar o salão em pista de dança.",
        ],
      },
    ],
    faqs: [
      {
        question: "Qual formato é mais indicado se eu quiser música só para o receptivo?",
        answer:
          "O Solo e o Duo Acústico são os formatos mais indicados para receptivos e coquetéis. Se a ideia for emendar o receptivo com a abertura da pista, o Four Jazz (Quarteto) ou a Banda completa entregam ainda mais impacto.",
      },
    ],
    primaryCta: { label: "Como funciona em Casamentos", href: "/casamentos" },
    secondaryCta: { label: "Solicitar proposta", href: "/orcamento?evento=casamento" },
    relatedSlugs: [
      "musicas-para-casamento-receptivo-jantar-e-pista",
      "solo-duo-quarteto-ou-banda-qual-formato-combina-com-sua-festa",
      "classicos-dos-anos-60-70-e-80-para-festa-adulta",
    ],
  },
  {
    slug: "musica-para-confraternizacao-de-empresa-como-escolher",
    title: "Música para confraternização de empresa: como escolher",
    shortTitle: "Música para confraternização de empresa",
    category: "Corporativo",
    readingTime: "4 min de leitura",
    description:
      "Formato, duração, repertório para público misto, estrutura e antecedência ideal para escolher a atração musical da confraternização da sua empresa.",
    directAnswer:
      "Para acertar na música da confraternização de empresa, escolha uma atração com repertório transversal (clássicos que agradam diferentes idades e cargos), postura profissional com a produtora, formato proporcional ao porte do espaço e reserva antecipada — especialmente entre agosto e novembro para festas de fim de ano.",
    sections: [
      {
        heading: "O desafio do público misto em eventos corporativos",
        paragraphs: [
          "Na mesma festa de empresa convivem diretoria, clientes estratégicos, equipe comercial e colaboradores de faixas etárias muito diferentes. Gêneros muito nichados costumam agradar apenas parte da sala.",
          "Um repertório de clássicos elegantes internacionais e brasileiros — do jazz ao pop clássico e grandes bailes — cria um terreno comum de bom gosto, respeitando a imagem da marca durante o coquetel e animando a equipe na hora de celebrar.",
        ],
      },
      {
        heading: "Checklist rápido para produtores e RH",
        paragraphs: [
          "Antes de fechar a atração da confraternização, convenção ou premiação, valide quatro pontos:",
        ],
        bullets: [
          "Formato adequado ao espaço: Solo ou Duo para coquetéis executivos e inaugurações; Four Jazz ou Banda completa com metais para jantares anuais e convenções.",
          "Duração compatível com o roteiro: shows contínuos de até duas horas se encaixam perfeitamente entre falas institucionais, premiações e DJ.",
          "Alinhamento técnico claro: passagem de som organizada antes da chegada dos convidados e rider proporcional ao salão.",
          "Antecedência na agenda: datas de novembro e dezembro costumam esgotar entre agosto e outubro — quanto antes solicitar a proposta, mais opções de data.",
        ],
      },
    ],
    faqs: [
      {
        question: "Gabriel Locher atende festas corporativas fora de São Paulo?",
        answer:
          "Sim. Realizamos shows em todo o Brasil, com logística de deslocamento e hospedagem organizada e discriminada na proposta corporativa.",
      },
    ],
    primaryCta: { label: "Ver Eventos Corporativos", href: "/corporativo" },
    secondaryCta: { label: "Solicitar proposta corporativa", href: "/orcamento?evento=corporativo" },
    relatedSlugs: [
      "som-e-iluminacao-da-festa-por-que-nao-economizar-no-rider",
      "solo-duo-quarteto-ou-banda-qual-formato-combina-com-sua-festa",
      "classicos-dos-anos-60-70-e-80-para-festa-adulta",
    ],
  },
  {
    slug: "classicos-dos-anos-60-70-e-80-para-festa-adulta",
    title: "Clássicos dos anos 60, 70 e 80 para festa adulta",
    shortTitle: "Clássicos dos anos 60, 70 e 80 para festa adulta",
    category: "Aniversários e Bodas",
    readingTime: "4 min de leitura",
    description:
      "Por que os clássicos das décadas de 60, 70 e 80 funcionam tão bem em casamentos, aniversários adultos, bodas e eventos corporativos: elegância que vira pista.",
    directAnswer:
      "Os clássicos dos anos 60, 70 e 80 funcionam como poucos repertórios em festas adultas porque combinam sofisticação musical com reconhecimento instantâneo: quase todos os convidados conhecem as melodias, cantam juntos e vão para a pista naturalmente, independentemente da idade.",
    sections: [
      {
        heading: "Elegância no jantar que vira pista sem perder o estilo",
        paragraphs: [
          "Muita gente acha que precisa escolher entre uma festa elegante (mas parada) ou uma festa animada (mas sem refinamento). O repertório dos grandes clássicos das décadas de 60, 70 e 80 — somado aos standards de crooners e à MPB atemporal — prova exatamente o contrário.",
          "No início da noite, essas canções criam um ambiente chique e nostálgico. Quando o ritmo sobe, sucessos de soul, disco elegante, rock clássico e Jovem Guarda transformam o salão em um verdadeiro baile.",
        ],
      },
      {
        heading: "Onde esse repertório brilha mais",
        paragraphs: [
          "Essa combinação funciona especialmente bem em:",
        ],
        bullets: [
          "Casamentos com público multigeracional;",
          "Aniversários de 40, 50, 60, 70 e 80 anos;",
          "Bodas de prata, pérola, rubi e ouro;",
          "Confraternizações e jantares corporativos de alto padrão.",
        ],
      },
    ],
    faqs: [
      {
        question: "Onde posso ouvir uma amostra desse repertório?",
        answer:
          "Dentro de cada página de formato em /formatos você encontra o vídeo ao vivo e os links para a playlist no Spotify e no YouTube.",
      },
    ],
    primaryCta: { label: "Ouvir e ver Formatos", href: "/formatos" },
    secondaryCta: { label: "Pedir orçamento", href: "/orcamento" },
    relatedSlugs: [
      "cantor-para-aniversario-de-50-60-70-ou-80-anos-e-bodas",
      "o-que-e-um-crooner",
      "musicas-para-casamento-receptivo-jantar-e-pista",
    ],
  },
  {
    slug: "cantor-para-aniversario-de-50-60-70-ou-80-anos-e-bodas",
    title: "Cantor para aniversário de 50, 60, 70 ou 80 anos e bodas",
    shortTitle: "Cantor para aniversário de 50 a 80 anos e bodas",
    category: "Aniversários e Bodas",
    readingTime: "4 min de leitura",
    description:
      "Guia de contratação de cantor ou banda para aniversários adultos e bodas: repertório entre gerações, duração ideal e estrutura sem complicação.",
    directAnswer:
      "Para aniversários de 50, 60, 70 ou 80 anos e bodas, o segredo é escolher um cantor ou banda que domine clássicos afetivos capazes de emocionar os homenageados e animar filhos e netos — em um formato proporcional ao espaço (do Solo em casa ao Quarteto ou Banda em salão).",
    sections: [
      {
        heading: "Uma celebração de história de vida merece música à altura",
        paragraphs: [
          "Comemorar 50, 60, 70 ou 80 anos — ou celebrar bodas de casamento — é reunir pessoas que fizeram parte de décadas de história. A música ao vivo tem o poder de trazer essas lembranças à tona logo nos primeiros acordes.",
          "Mais do que entretenimento, o show se torna o fio condutor dos abraços, das homenagens e da dança entre amigos e familiares.",
        ],
      },
      {
        heading: "Como escolher formato, duração e estrutura",
        paragraphs: [
          "Algumas decisões simples garantem uma noite confortável e inesquecível:",
        ],
        bullets: [
          "Espaço intimista ou residência: Solo ou Duo Acústico entregam sofisticação sem ocupar grande área.",
          "Salão de festas, clube ou buffet: Four Jazz (Quarteto) ou a Banda De Volta aos Grandes Bailes criam atmosfera de grande celebração.",
          "Duração confortável: até duas horas de show contínuo costumam ser o tempo ideal para emocionar, jantar e dançar sem cansar os convidados.",
          "Volume equilibrado: começar suave na recepção permite que todos conversem com tranquilidade antes da pista esquentar.",
        ],
      },
    ],
    faqs: [
      {
        question: "Vocês fazem aniversários e bodas em qualquer cidade?",
        answer:
          "Sim. Realizamos shows em todo o Brasil, adaptando formato e logística para residências, salões, fazendas, clubes e hotéis.",
      },
    ],
    primaryCta: { label: "Ver Aniversários e Bodas", href: "/aniversarios-e-bodas" },
    secondaryCta: {
      label: "Pedir orçamento para celebração",
      href: "/orcamento?evento=aniversario-bodas",
    },
    relatedSlugs: [
      "classicos-dos-anos-60-70-e-80-para-festa-adulta",
      "solo-duo-quarteto-ou-banda-qual-formato-combina-com-sua-festa",
      "o-que-e-um-crooner",
    ],
  },
  {
    slug: "o-que-e-um-crooner",
    title: "O que é um crooner?",
    shortTitle: "O que é um crooner?",
    category: "Cultura Musical",
    readingTime: "4 min de leitura",
    description:
      "Descubra o significado do termo crooner, suas referências clássicas como Frank Sinatra e Nat King Cole, e por que esse estilo encanta eventos elegantes até hoje.",
    directAnswer:
      "Crooner é o cantor de voz aveludada, fraseado elegante e interpretação intimista que nasceu com a popularização do microfone na Era de Ouro do Rádio e das Big Bands — imortalizado por nomes como Frank Sinatra, Nat King Cole, Tony Bennett e, na geração atual, Michael Bublé.",
    sections: [
      {
        heading: "A origem do termo e as grandes referências clássicas",
        paragraphs: [
          "Antes do microfone existir, cantores precisavam projetar a voz com técnica operística para preencher grandes teatros. Com a chegada do microfone nos anos 1920 e 1930, surgiu uma nova arte vocal: cantar próximo ao microfone, com nuances suaves, dicção impecável, swing e intimidade — o estilo crooner.",
          "O termo consolidou uma estética completa: traje impecável, postura carismática de palco, arranjos ricos (muitas vezes com piano e naipes de metais) e um repertório atemporal que atravessa jazz, boleros, baladas românticas e grandes bailes.",
        ],
      },
      {
        heading: "Por que o repertório de crooner funciona tão bem em eventos elegantes",
        paragraphs: [
          "Em casamentos, jantares corporativos e bodas, o estilo crooner entrega algo raro: sofisticação imediata sem parecer distante ou entediante. A voz quente acolhe na chegada dos convidados e, quando os metais e o ritmo entram, convida o salão inteiro para dançar.",
          "É exatamente essa tradição — atualizada com clássicos brasileiros e internacionais dos anos 60, 70 e 80 — que dá nome ao projeto de Gabriel Locher: O Novo Crooner Brasileiro.",
        ],
      },
    ],
    faqs: [
      {
        question: "Um show de crooner é só música lenta?",
        answer:
          "De forma alguma. Embora comece suave e elegante no receptivo e jantar, o universo dos crooners e das grandes bandas inclui muito swing, soul, clássicos dançantes e energia de grande baile para abrir a pista.",
      },
    ],
    primaryCta: { label: "Conhecer Gabriel Locher", href: "/sobre" },
    secondaryCta: { label: "Explorar os 4 formatos", href: "/formatos" },
    relatedSlugs: [
      "classicos-dos-anos-60-70-e-80-para-festa-adulta",
      "solo-duo-quarteto-ou-banda-qual-formato-combina-com-sua-festa",
      "musicas-para-casamento-receptivo-jantar-e-pista",
    ],
  },
];

export function getGuideBySlug(slug: string): GuideItem | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
