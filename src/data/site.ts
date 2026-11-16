// Arquivo único de dados do site. Para trocar endereços, número ou mídias, edite só aqui.

export const SITE = {
  nome: "Estúdio Forja",
  url: "https://estudioforja.com.br",
  cidade: "Foz do Iguaçu",
  uf: "PR",
  slogan: "Presença digital forjada para vender.",
  titulo: "Estúdio Forja · Seu site pronto antes de você pagar",
  descricao:
    "Criamos o site do seu negócio. Você vê funcionando no seu celular, aprova e só então paga. R$ 1.000, sem mensalidade de hospedagem. Foz do Iguaçu (PR), atendimento 100% online.",
};

export const WHATSAPP_NUMERO = "554591164764";

export const MENSAGENS = {
  geral: "Olá! Vim pelo site da Forja e quero um site para o meu negócio.",
  investimento: "Olá! Vi as condições no site e quero começar.",
  duvida: "Olá! Vim pelo site e tenho uma dúvida.",
  portfolio: (nome: string) =>
    `Olá! Vi o projeto ${nome} no site e quero um assim para o meu negócio.`,
} as const;

export const wa = (mensagem: string) =>
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;

/** Parâmetro anexado aos links "Ver site ao vivo", para cada projeto medir as visitas vindas daqui. */
export const REF = "ref=forja";

export type Projeto = {
  id: string;
  nome: string;        // como aparece no card (caixa alta via CSS)
  nomeMensagem: string; // como aparece na mensagem do WhatsApp
  categoria: string;
  url: string;          // endereço atual; trocar pelo subdomínio quando existir
  urlFutura: string;
  selo?: string;        // selo extra (ex.: CRIAÇÃO DE MARCA)
  poster: string;       // imagem 9:19,5 exibida na hora
  video: string | null; // gravação vertical 5–8 s (null até a gravação existir)
};

export const PROJETOS: Projeto[] = [
  {
    id: "navalha-negra",
    nome: "Navalha Negra",
    nomeMensagem: "Navalha Negra",
    categoria: "Barbearia",
    url: "https://navalhanegra.mentedesucessoofficial01.workers.dev/",
    urlFutura: "https://navalhanegra.estudioforja.com.br/",
    poster: "/midia/portfolio/navalha-negra.webp",
    video: null,
  },
  {
    id: "dentalis",
    nome: "Clínica Dentalis",
    nomeMensagem: "Clínica Dentalis",
    categoria: "Clínica odontológica",
    url: "https://clinicadentalis.mentedesucessoofficial01.workers.dev/",
    urlFutura: "https://dentalis.estudioforja.com.br/",
    poster: "/midia/portfolio/dentalis.webp",
    video: null,
  },
  {
    id: "roxao-acai",
    nome: "Roxão Açaí",
    nomeMensagem: "Roxão Açaí",
    categoria: "Açaí",
    url: "https://roxaoacai.mentedesucessoofficial01.workers.dev/",
    urlFutura: "https://roxao.estudioforja.com.br/",
    poster: "/midia/portfolio/roxao-acai.webp",
    video: null,
  },
  {
    id: "vetor",
    nome: "Vetor",
    nomeMensagem: "Vetor",
    categoria: "Marca de energético",
    selo: "Criação de marca",
    url: "https://site-vetor-energetico.mentedesucessoofficial01.workers.dev/",
    urlFutura: "https://vetor.estudioforja.com.br/",
    poster: "/midia/portfolio/vetor.webp",
    video: null,
  },
];

export const comRef = (url: string) => url + (url.includes("?") ? "&" : "?") + REF;

/** Projeto exibido no celular do hero. */
export const PROJETO_HERO = PROJETOS[0];

/** Mídias do hero e do fechamento: trocar o arquivo em public/midia mantendo o nome. */
export const MIDIA = {
  heroPoster169: "/midia/hero-16x9.webp",
  heroPoster916: "/midia/hero-9x16.webp",
  heroVideo169: "/midia/hero-16x9.mp4",
  heroVideo916: "/midia/hero-9x16.mp4",
  // segundo do quadro do contato (= poster): o vídeo começa nele, sem salto
  inicio169: String(17 / 24),
  inicio916: String(16 / 24),
};
