/**
 * Textos de interface em inglês. É o idioma padrão e define o formato do dicionário:
 * src/i18n/pt.ts e src/i18n/es.ts precisam ter exatamente as mesmas chaves.
 */
const en = {
  idioma: 'en',
  /** Locale usado em datas e números. */
  locale: 'en-US',
  /** Valor do atributo hreflang. */
  hreflang: 'en',

  site: {
    descricao: 'Reviews of games, films, series and anime. Every work is loot: Need, Greed or Pass.',
  },

  hero: {
    titulo: 'Every work is loot.',
    descricao1: 'Reviews of games, films, series and anime.',
    descricao2: 'Rarity says how good the work is, and the roll says if it is worth your time.',
    saibaMais: 'More about our ratings',
  },

  nav: {
    jogos: 'Games',
    telas: 'Screens',
    arquivo: 'Archive',
    sobre: 'About',
    principal: 'Main navigation',
    pularParaConteudo: 'Skip to content',
  },

  seletor: {
    rotulo: 'Language',
    aria: 'Choose the site language',
  },

  /** Nome de cada língua, escrito nesta língua (usado na faixa de sugestão). */
  nomesIdiomas: { en: 'English', pt: 'Portuguese', es: 'Spanish' },

  /** Faixa de sugestão: escrita na língua sugerida, para quem lê essa língua. */
  sugestao: {
    rotulo: 'Language suggestion',
    texto: 'This page is also available in English.',
    ir: 'Read in English',
    ficar: (nome: string) => `Stay in ${nome}`,
  },

  raridades: {
    lixo: { nome: 'Trash', faixa: '0 to 2.9' },
    comum: { nome: 'Common', faixa: '3 to 4.9' },
    incomum: { nome: 'Uncommon', faixa: '5 to 6.9' },
    raro: { nome: 'Rare', faixa: '7 to 8.9' },
    epico: { nome: 'Epic', faixa: '9 to 9.9' },
    lendario: { nome: 'Legendary', faixa: '10' },
  },

  rolls: {
    need: { nome: 'Need', descricao: 'Worth it now, at full price. Do not wait.' },
    greed: { nome: 'Greed', descricao: 'Good, with a catch: wait for a sale, genre fans only, or a big time cost.' },
    pass: { nome: 'Pass', descricao: 'Not worth it, not even discounted or free.' },
  },

  tipos: {
    jogo: 'Game',
    filme: 'Film',
    serie: 'Series',
    anime: 'Anime',
  },

  log: {
    titulo: 'Loot log',
    // "Snufupugos rolled Need (94) for [Outer Wilds]". A ordem é a mesma nas três línguas.
    rolou: 'rolled',
    para: 'for',
    rerolou: 're-rolled',
    entrou: 'joined the party',
    vazio: 'No loot yet.',
    verTudo: 'Full log',
    lido: 'read',
  },

  /** Lido pelo leitor de tela em todo link que sai do blog (abre em nova guia). */
  links: {
    novaGuia: '(opens in a new tab)',
  },

  item: {
    numero: 'No.',
    rotulo: 'Item card',
  },

  review: {
    /** Texto alternativo padrão das imagens do texto sem descrição (ImagemDoTexto.astro). */
    imagemPadrao: (n: number | null, titulo: string) => (n ? `Image ${n} from ${titulo}` : `Image from ${titulo}`),
    /** Contador de views: "view(s)" nas três línguas (decisão do Tomaz); o número abrevia com K. */
    views: { singular: 'view', plural: 'views', decimal: '.' },
    escritoPor: 'Written by',
    editadoPor: 'edited by',
    verDiscussao: (n: number) => (n === 1 ? 'See discussion (1 comment)' : `See discussion (${n} comments)`),
    verDiscussaoSemNumero: 'See discussion',
    discussaoEmBreve: 'Comments open soon.',
    leitura: (min: number) => `${min} min read`,
    /** Etiqueta na linha da data: "Spoiler" quando marcado no painel, senão o contrário. */
    spoiler: { com: 'Spoiler', sem: 'No spoiler' },
    /** Leitura em voz alta pela voz do aparelho (Narracao.astro). */
    narracao: { ouvir: 'Listen', pausar: 'Pause', continuar: 'Resume', parar: 'Stop', velocidade: 'Read-aloud speed' },
    destaque: 'Latest review',
    abrir: 'Open review and comments',
    abrirComContagem: (n: number) => `Open review and comments (${n})`,
    janela: (titulo: string) => `Latest review: ${titulo}. Scrollable text.`,
    lerCompleta: 'Read full review',
    sumario: 'In this review',
    progresso: 'Reading progress',
    lido: (pct: number) => `${pct}% read`,
    veredito: 'Verdict',
    raridade: 'Rarity',
    roll: 'Roll',
    discussao: 'Discussion',
    tags: 'Tags',
    plataforma: 'Platform',
    duracao: 'Length',
    traduzidoDe: {
      pt: 'Machine translated from Portuguese.',
      en: 'Machine translated from English.',
      es: 'Machine translated from Spanish.',
    },
    verOriginal: 'Read the original',
    semTraducao: {
      pt: 'Not translated yet, showing the Portuguese original.',
      en: 'Not translated yet, showing the English original.',
      es: 'Not translated yet, showing the Spanish original.',
    },
  },

  paginas: {
    jogos: 'Games',
    telas: 'Screens',
    jogosDescricao: 'Every game reviewed, newest first.',
    telasDescricao: 'Films, series and anime. Newest first.',
    filtroTipo: 'Show',
    filtroTodos: 'All',
    vazio: 'No loot here yet.',
    contagem: (n: number) => (n === 1 ? '1 review' : `${n} reviews`),
    raridades: 'Rarities',
    faixaNota: (faixa: string) => `Score ${faixa}.`,
    arquivo: 'Archive',
    sobre: 'About',
    raridade: 'Rarity',
    autor: 'Author',
    maisLoot: 'More loot',
    verTodos: 'All reviews',
    rerolar: 'Reroll: shuffle the cards',
    rerolado: 'New cards drawn.',
  },

  rodape: {
    assinatura: 'Rolled by hand. No sponsored loot.',
    rss: 'RSS feed',
    privacidade: 'Privacy',
    contato: 'Contact',
  },

  erro404: {
    titulo: 'No loot here',
    texto: 'This page despawned, or never existed.',
    linhaSistema: 'The system rolled Pass (0) for [this page]',
    voltar: 'Back to the loot',
    arquivo: 'Search the archive',
  },

  autor: {
    reviews: 'Reviews',
    atividade: 'Activity',
    desde: (data: string) => `In the party since ${data}`,
  },

  arquivo: {
    descricao: 'Everything that happened on the site, newest first: reviews rolled, reviews re-rolled, new authors.',
    filtros: 'Filter the log',
    evento: 'Event',
    todos: 'All',
    reviews: 'Reviews',
    atualizacoes: 'Re-rolls',
    autores: 'New authors',
    roll: 'Roll',
    nenhum: 'No event matches these filters.',
    total: (n: number) => (n === 1 ? '1 event' : `${n} events`),
  },

  sobre: {
    titulo: 'How the loot works',
    intro:
      'Every work reviewed here is treated like loot from an MMO raid. It gets two verdicts, and they are not the same thing: how good it is, and whether it is worth your time right now.',
    raridadeTitulo: 'Rarity: how good it is',
    raridadeTexto:
      'Comes straight from the score, 0 to 10 with one decimal. The colour of the item name tells you the rarity at a glance, anywhere on the site.',
    rollTitulo: 'Roll: is it worth it now?',
    rollTexto:
      'The roll is the practical verdict. It weighs price, length and who the work is for. Every roll comes with a one-line reason right next to it.',
    divergenciaTitulo: 'The two can disagree, and that is the point',
    divergencias: {
      epicoGreed: 'Epic, but Greed: excellent, but a 100-hour grind for a niche audience.',
      incomumNeed: 'Uncommon, but Need: short, cheap or already on a service you pay for.',
      raroPass: 'Rare, but Pass: well made, but a remaster of something you can play for less.',
    },
    numeroTitulo: 'The number in the roll',
    numeroTexto:
      'In "Snufupugos rolled Need (94)", the number is the score times ten. It always falls inside the rarity band: 70 to 89 is Rare, 90 to 99 is Epic, 100 is Legendary.',
    logTitulo: 'The loot log',
    logTexto:
      'The column of system messages records what happens on the site: a review rolled, a review re-rolled (edited), someone new joining the party. The archive keeps the full log.',
    traducaoTitulo: 'Three languages',
    traducaoTexto:
      'Reviews are written in English, Portuguese or Spanish, and the other versions are machine translated, with a note at the top and a link to the original. Comments are shared between all versions.',
    quemTitulo: 'Who rolls the dice',
    quemTexto: 'Each review is signed by the GitHub account that created it. Nobody gets to pick their own byline.',
    verRaridade: (nome: string) => `All ${nome} reviews`,
    nota: 'Score',
    numero: 'Roll number',
    faixa: (de: number, ate: number) => `${de} to ${ate}`,
  },
  privacidade: {
    titulo: 'Privacy',
    intro: 'What Need or Greed keeps about you, and why. It is short, because we keep very little.',
    atualizado: 'Updated on November 28, 2026.',
    leitorTitulo: 'If you just read',
    leitorTexto: [
      'Reading the blog asks nothing of you. No ads, no trackers, no analytics cookies.',
      'The site uses a single cookie, lang, to remember the language you picked. Your browser also notes, only on your device, which reviews you have read, so their covers can fade in the lists.',
      'The site runs on Cloudflare, which logs technical data about each visit, such as the IP address, to keep the site up and protected from attacks.',
      'We count how many times each review was opened, and only the number. To avoid counting the same person twice in a row, the server keeps a scrambled code of your IP and the review name for 30 minutes, and then it deletes itself.',
      'The Listen button reads the review with your own device\'s voice, and nothing goes through our server. Some voices, though, work over the internet (like Google\'s voices in Chrome and Microsoft\'s Natural voices in Edge): with those, your browser sends the review text to that service to generate the audio. We prefer the voices installed on your device and only use an online voice when there is no other.',
    ],
    comentarioTitulo: 'If you comment',
    comentarioTexto: [
      'To comment, reply or vote, you sign in with a Google or Discord account. They give us your name, your picture and your email. Your password never comes through here.',
      'We keep your name and picture, shown next to your comments; your email and account ID, to recognize you when you come back; and the text of your comments and your votes. Your email is never shown to other readers, and we never email you.',
      'To fight spam, we also keep a scrambled version of your IP (a code that cannot be turned back into the IP) and your browser type. Both delete themselves after 7 days.',
      'When you sign in, your browser keeps a session cookie from the comments server, valid for 30 days.',
      'Comments are machine translated into the other languages of the site by Cloudflare\'s translator (Workers AI), which only receives the comment text. Every translation is marked, with a link to the original.',
    ],
    ondeTitulo: 'Where it lives',
    ondeTexto: [
      'Comments live in a Cloudflare database in the United States. We do not sell, rent or share this data with anyone, and we do not use it for ads or to train artificial intelligence.',
    ],
    apagarTitulo: 'Deleting your data',
    apagarTexto: [
      'You can delete your own comments whenever you want, with the Delete link under each one.',
      'To delete everything (name, picture, email and account), write to {email}. We answer within 15 days. Your comments stay on the site without your name, so the conversations still make sense. If one of them identifies you, or if you would rather they all go, we delete the text too.',
      'The same address works to ask for a copy of your data or to fix something.',
    ],
    quemTitulo: 'Who is responsible',
    quemTexto: [
      'Need or Greed is a personal blog, with no company behind it, written by Snufupugos, who is responsible for the data described here. Contact: {email}.',
      'If any of this changes, this page changes too, with the date at the top.',
    ],
  },
} as const;

/** Formato de um dicionário: as mesmas chaves, qualquer texto. */
type Generalizar<T> = T extends string
  ? string
  : T extends (...args: infer A) => string
    ? (...args: A) => string
    : T extends readonly (infer U)[]
      ? readonly Generalizar<U>[]
      : { -readonly [K in keyof T]: Generalizar<T[K]> };

export type Dicionario = Generalizar<typeof en>;

export default en satisfies Dicionario;
