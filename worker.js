// Porteiro do site: o mesmo projeto atende o domínio principal e os subdomínios de serviço.
//   atendente.estudioforja.com.br  → página /atendente
//   videos.estudioforja.com.br     → página /videos
// Fontes, imagens e vídeos são os mesmos arquivos do site principal.
// No domínio principal, /atendente e /videos levam (301) para o subdomínio, para o Google ver um endereço só.

const PRINCIPAL = "estudioforja.com.br";
const SUBDOMINIOS = {
  "atendente.estudioforja.com.br": "/atendente",
  "videos.estudioforja.com.br": "/videos",
};
const PAGINA_PARA_SUB = Object.fromEntries(Object.entries(SUBDOMINIOS).map(([host, pagina]) => [pagina, host]));

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pagina = SUBDOMINIOS[url.hostname];

    if (pagina) {
      // a página do serviço abre na raiz do subdomínio
      if (url.pathname === "/" || url.pathname === "/index.html") {
        url.pathname = pagina;
        return env.ASSETS.fetch(new Request(url, request));
      }
      // o endereço com o nome da página volta para a raiz (um endereço só)
      if (url.pathname === pagina || url.pathname === `${pagina}.html`) {
        return Response.redirect(`https://${url.hostname}/${url.search}`, 301);
      }
      // outras páginas do site (privacidade, termos...) ficam no domínio principal
      if (!/\.[a-z0-9]+$/i.test(url.pathname)) {
        return Response.redirect(`https://${PRINCIPAL}${url.pathname}${url.search}`, 301);
      }
      // arquivos (fontes, imagens, vídeos, ícones): servidos normalmente
      return env.ASSETS.fetch(request);
    }

    if (url.hostname === PRINCIPAL || url.hostname === `www.${PRINCIPAL}`) {
      const sub = PAGINA_PARA_SUB[url.pathname.replace(/\.html$/, "").replace(/\/$/, "")];
      if (sub) return Response.redirect(`https://${sub}/${url.search}`, 301);
    }

    return env.ASSETS.fetch(request);
  },
};
