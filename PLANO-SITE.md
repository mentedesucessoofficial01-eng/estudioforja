# ESTÚDIO FORJA — PLANO FINAL DO SITE (aprovado para produção)

Site principal: **estudioforja.com.br**. Este documento é a fonte da verdade: estrutura, copy aprovada, conceito visual e regras. Os textos entre aspas ou em bloco são a copy aprovada: **não reescrever por conta própria**. Palavras entre colchetes `[ASSIM]` nos títulos são a palavra em destaque laranja-brasa.

---

## 1. Objetivo e contexto de chegada

- A maioria dos visitantes chega pelo **link que o Léo (atendente com IA no WhatsApp) envia no meio da conversa**. Abre o site por 30–90 segundos, dentro do navegador interno do WhatsApp, no celular, e volta para o chat.
- O site precisa **convencer rápido e devolver a pessoa ao WhatsApp decidida**. Muitos chegam desconfiados (foram prospectados, não conhecem a marca).
- Hierarquia: legitimidade → segurança → prova do trabalho → clareza comercial → conversão.
- **Proibido:** depoimentos fictícios, números inventados, contadores, urgência falsa, notificações falsas, promessa de posição no Google, faturamento ou quantidade de clientes.

## 2. Identidade visual (não alterar)

- **Cores:** aço-escuro `#0F141A` (fundo, ~60%) · tom alternativo de seção `#151C24` · aço-claro `#A7B1BC` (textos secundários, ~30%) · laranja-brasa `#FF5E1A` (botões e destaques, ~10%) · branco nos títulos.
- **Tipografia:** Bebas Neue só em títulos, caixa alta, grande. Montserrat em todo o resto (corpo 16–18 px). Poucos pesos. Nunca texto longo em Bebas.
- **Marca:** arquivos oficiais na pasta `/marca` (símbolo F com cortes de 45° e uma faísca laranja; logo horizontal "ESTÚDIO" em Montserrat espaçada + "FORJA" em Bebas Neue; capa do WhatsApp; foto do Léo). Redesenhar em SVG com fidelidade total, sem mudar o desenho. A capa do WhatsApp é a referência de clima: o site deve parecer a continuação dela.
- **Elementos de assinatura (repetir em tudo):**
  - Corte diagonal de 45° (como o do F) em botões, cards e divisões de seção.
  - A faísca do símbolo como marcador de listas e detalhe de títulos.
  - Palavra "em brasa": em cada título, uma palavra aparece laranja incandescente e "esfria" para laranja estável com brilho residual. Só na primeira entrada na tela.
  - Divisões diagonais entre fundos `#0F141A` e `#151C24`.
- No máximo **um elemento laranja forte por tela**.

## 3. Conceito: "O METAL ESQUENTANDO"

A página começa **fria** (aço escuro, luz cinza-azulada, quase nada de laranja) e vai **esquentando** conforme a rolagem, até o fechamento, que é a peça incandescente pronta, com o CTA final em brasa. A rolagem conta a história da marca (ferro bruto → peça forjada).

Progressão: Hero frio, só faíscas → Portfólio, o metal começa a brilhar → Por que site, pouco calor → Como funciona, etapa "Você aprova" acesa → Benefícios, mais luz nos detalhes → Investimento, foco no preço → Léo, equilíbrio → FAQ, mais limpo para leitura → Fechamento, brasa máxima.

---

## 4. Estrutura — 9 seções

### SEÇÃO 01 — HERO
- Pré-título (pequeno, aço-claro): **ESTÚDIO FORJA · SITES PARA NEGÓCIOS LOCAIS**
- Título: **Seu site pronto [ANTES] de você pagar.**
- Subtítulo: "Criamos o site do seu negócio. Você vê funcionando no seu celular, aprova e só então paga."
- Botões: **QUERO MEU SITE** (laranja, principal) · **VER PROJETOS** (secundário, contorno; rola até o portfólio)
- Faixa de confiança logo abaixo: "Só paga depois de aprovar" · "Prévia a partir de 4 dias" · "Sem mensalidade de hospedagem"
- Visual: **vídeo de fundo FRIO**: aço escuro em close, luz cinza-azulada, UMA batida de martelo soltando poucas faíscas laranja. Escurecido para o texto branco ficar legível. Arquivos em `/midia` (versão 16:9 e 9:16 + poster). Até chegarem, usar um placeholder de gradiente de aço escuro.
- Sobre o vídeo: um **celular construído em código** (moldura metálica com borda de luz laranja) exibindo a **gravação real** de um dos projetos do portfólio. Não usar telas geradas por IA.
- Ordem no celular: logo → pré-título → título → subtítulo → botão principal → celular com o site, parcialmente visível. O CTA principal aparece **sem rolar**. Título e botão são texto renderizado na hora: o vídeo nunca segura o conteúdo.

### SEÇÃO 02 — PORTFÓLIO (id `portfolio`)
- Título: **Não precisa imaginar. [VEJA].**
- Subtítulo: "Projetos criados pela Forja para mostrar como cada negócio pode se apresentar. Toque e navegue de verdade."
- Ordem e endereços (por enquanto, até os subdomínios existirem):
  1. **NAVALHA NEGRA**, Barbearia: https://navalhanegra.estudioforja.com.br/
  2. **CLÍNICA DENTALIS**, Clínica odontológica: https://dentalis.estudioforja.com.br/
  3. **ROXÃO AÇAÍ**, Açaí: https://roxao.estudioforja.com.br/
  4. **VETOR**, Marca de energético, selo extra **CRIAÇÃO DE MARCA**: https://vetor.estudioforja.com.br/
- Futuro: `navalhanegra.estudioforja.com.br`, `dentalis.estudioforja.com.br`, `roxao.estudioforja.com.br`, `vetor.estudioforja.com.br`. Deixar os endereços num único arquivo de dados, para trocar fácil.
- Todos com selo discreto **PROJETO DEMONSTRATIVO**.
- Cada card: categoria (aço-claro), nome (branco), celular em CSS com borda "fria" que **esquenta** (laranja) quando o card entra na tela, vídeo vertical de 5–8 s da rolagem real (sem som, em loop), poster instantâneo, link **VER SITE AO VIVO →**.
- Desktop: **4 celulares lado a lado numa linha** (não usar grade 2x2). Mobile: carrossel horizontal, com o próximo card "espiando" na borda e indicadores de posição.
- Só **1 vídeo tocando por vez** (o do card visível). Carregar só perto da tela.
- Os projetos abrem **na mesma aba**. Cada projeto tem o botão "← Voltar ao Estúdio Forja", apontando para `https://estudioforja.com.br/#portfolio`.

### SEÇÃO 03 — POR QUE TER UM SITE
- Título: **Quem procura no Google ainda não [CONHECE] você.**
- Texto: "O Instagram é ótimo para quem já te segue. Mas quem precisa do seu serviço e pesquisa no Google pode encontrar diferentes negócios antes de conhecer o seu. Um site apresenta sua empresa, seus serviços, onde você fica e como entrar em contato pelo WhatsApp. Tudo organizado em um só lugar, com a identidade do seu negócio."
- Fechamento: **O Instagram aproxima. O site [APRESENTA].**
- Visual em código: dois celulares lado a lado, um com um "feed" genérico desenhado com formas simples (sem marca de terceiros) e outro com um site real do portfólio.

### SEÇÃO 04 — COMO FUNCIONA + GARANTIA
- Título: **Você vê pronto. [DEPOIS] paga.**
- Linha do tempo (vertical no celular, horizontal no desktop se couber):
  - **01 — CONVERSA:** "Você conta sobre o seu negócio para o Léo."
  - **02 — MATERIAL:** "Você envia fotos, logo e informações necessárias. O restante fica com a Forja."
  - **03 — CRIAÇÃO:** "Seu site é desenvolvido individualmente, de acordo com o seu negócio."
  - **04 — PRÉVIA:** "A partir de 4 dias depois de fechar, com todo o material em mãos, você recebe o link e navega pelo site no seu próprio celular."
  - **05 — VOCÊ APROVA** (maior destaque, aceso em laranja): "Você avalia a prévia e pede os ajustes até ficar do seu jeito. Se não gostar e decidir não aprovar, não paga nada."
  - **06 — NO AR:** "Depois da aprovação e do pagamento, o projeto é transferido para o seu nome e publicado no seu domínio."
- Botão: **QUERO MEU SITE**

### SEÇÃO 05 — O QUE VOCÊ RECEBE
- Título: **Mais que uma página bonita. Um site que [TRABALHA] por você.**
- 6 blocos com ícones vetoriais próprios (sem imagens):
  - **FEITO PARA CELULAR:** "Pensado primeiro para o smartphone, onde a maioria dos seus clientes está."
  - **DESIGN SÓ SEU:** "Criado para o seu negócio. Não é modelo pronto com o nome trocado."
  - **RÁPIDO DE ABRIR:** "Leve e otimizado, para ninguém desistir antes de ver."
  - **WHATSAPP EM UM TOQUE:** "O visitante chama você direto, com a mensagem já escrita."
  - **ESTRUTURA PARA O GOOGLE:** "SEO básico para os buscadores entenderem o seu site. Sem promessa de posição."
  - **SEU, SEM MENSALIDADE:** "Fica no seu nome, com hospedagem gratuita. Só o domínio é à parte."

### SEÇÃO 06 — INVESTIMENTO (id `preco`)
- Título: **Um preço [CLARO]. Sem surpresa.**
- Card: **SITE PROFISSIONAL · R$ 1.000**
- Inclui: site personalizado para o negócio · as seções e páginas que o negócio precisa · galeria de imagens · serviços ou produtos · mapa e localização · horários · botões de WhatsApp · SEO básico · configuração do domínio · hospedagem gratuita.
- Pagamento: **Pix ou boleto: R$ 1.000** · **Cartão: até 12x**, com os juros da plataforma de pagamento por conta do cliente.
- Destaque: **VOCÊ SÓ PAGA DEPOIS DE VER PRONTO E APROVAR.**
- Nota pequena: "O domínio (seunegocio.com.br) é contratado e pago à parte, direto no seu nome. O valor depende da terminação e da empresa de registro."
- Botão: **QUERO MEU SITE**
- **Não** mostrar extras (logo, alterações) neste card: ficam no FAQ e nos Termos.

### SEÇÃO 07 — LÉO + QUEM FORJA O SEU SITE
- Título: **Atendimento na hora. Site feito à [MÃO].**
- Bloco Léo: foto oficial (`/marca`), sem alterar a aparência, com selo **ATENDENTE COM IA**. Texto: "O Léo responde 24 horas, tira suas dúvidas e cuida do primeiro contato. Ele é uma inteligência artificial e não esconde isso: se você perguntar, ele explica com transparência."
- Bloco "Quem forja o seu site": "O atendimento começa com o Léo, mas cada site é desenvolvido individualmente por uma pessoa de verdade, com atenção aos detalhes, em Foz do Iguaçu (PR). Atendimento 100% online."
- **Sem foto do criador por enquanto.** O layout funciona só com texto, sem moldura vazia, e fica preparado para receber uma foto vertical no futuro.
- Botão: **QUERO MEU SITE**

### SEÇÃO 08 — FAQ (id `duvidas`)
- Título: **Ainda tem alguma [DÚVIDA]?**
- Acordeão, uma pergunta aberta por vez, boa área de toque.
- Perguntas e respostas:
  1. **Preciso pagar antes de começar?** Não. Primeiro desenvolvemos seu site e entregamos uma prévia para você navegar e avaliar. O pagamento acontece só depois da sua aprovação.
  2. **E se eu não gostar da prévia?** Você não é obrigado a aprovar. Se decidir não seguir, não paga nada.
  3. **Já tenho Instagram. Preciso de um site?** O Instagram é ótimo para quem já te acompanha. O site complementa: organiza suas informações, serviços, localização e contatos num endereço próprio, para quem te procura no Google.
  4. **O valor de R$ 1.000 inclui todas as páginas?** Inclui as seções e páginas que o seu negócio precisa, combinadas no início. Funcionalidades especiais (loja virtual, agendamento, área de cliente) recebem orçamento próprio.
  5. **O que preciso enviar para começar?** Logo (se tiver), fotos do negócio, serviços ou produtos, horários, endereço e contatos. A Forja orienta você.
  6. **E se eu não tiver logo ou fotos profissionais?** Trabalhamos com o que você tiver e orientamos. Sem logo, usamos o nome do seu negócio com uma tipografia bonita, sem custo.
  7. **Vocês também fazem logo?** Sim, à parte: melhorar ou redesenhar a sua logo atual, R$ 150; criar uma logo nova e simples (2 opções + 1 rodada de ajustes), R$ 300. Não é um projeto completo de marca.
  8. **Quanto custa o domínio?** Depende da terminação e da empresa de registro. Normalmente é pago uma vez por ano, direto por você, no seu nome. A Forja configura sem cobrar a mais.
  9. **Como funciona a hospedagem gratuita?** Usamos plataformas que permitem hospedar sites gratuitamente: o GitHub guarda o projeto e as versões, e a Cloudflare publica o site com segurança e velocidade. As contas ficam no seu e-mail. A Forja acompanha a configuração e nunca pede a sua senha.
  10. **O site fica no meu nome?** Sim. Depois da aprovação e do pagamento, o projeto vai para as suas contas e é publicado no seu domínio. Você mantém o controle.
  11. **Posso alterar o site depois de publicado?** Sim. Cada pedido de alteração custa R$ 200: você junta tudo o que quer mudar (textos, fotos, preços, horários, contatos, links, itens do cardápio ou serviços) e manda de uma vez. Erros causados pela Forja são corrigidos sem custo. Seções ou páginas novas e mudanças de visual recebem orçamento próprio.
  12. **Meu site vai aparecer em primeiro no Google?** Ninguém pode garantir posição no Google. O site sai com a estrutura básica de SEO para os buscadores entenderem o conteúdo, mas o resultado depende de vários fatores externos.
  13. **Quanto tempo demora?** A prévia fica pronta a partir de 4 dias depois de fechar, com todo o material enviado até 2 dias antes da data marcada. Os projetos seguem a ordem de chegada.
  14. **Vocês fazem loja virtual ou agendamento?** O serviço padrão é o site de apresentação do negócio. Loja virtual, agendamento e outras funcionalidades especiais são avaliados e orçados à parte. Também fazemos atendente com IA no WhatsApp e vídeos de propaganda: veja em Outros serviços.
- Botões do FAQ usam a mensagem de "Dúvida".

### SEÇÃO 09 — FECHAMENTO
- Título: **Seu negócio já é bom. Falta o mundo [VER].**
- Destaque: "Você vê pronto. Depois paga."
- Botão: **QUERO MEU SITE**
- Visual: ápice do "metal esquentando". Imagem de brasa/faíscas em close (`/midia`, 16:9; placeholder de gradiente em brasa até chegar), logo completa oficial e o slogan **PRESENÇA DIGITAL FORJADA PARA VENDER.**
- Rodapé: logo, Foz do Iguaçu (PR), atendimento 100% online via WhatsApp, Política de Privacidade (`/privacidade`), Termos de Serviço (`/termos`), © Estúdio Forja.

---

## 5. Menu
Projetos · Como funciona · Preço · Dúvidas · **[QUERO MEU SITE]**. No celular, menu simples. Botão flutuante de WhatsApp só no celular, discreto, aparece depois do hero e se esconde quando um CTA principal estiver visível.

## 6. WhatsApp
Número: `https://wa.me/554591164764`. Texto pré-preenchido (codificado com encodeURIComponent), sem envio automático. Quatro mensagens:
- **Geral** (hero, Léo, fechamento, menu, flutuante): "Olá! Vim pelo site da Forja e quero um site para o meu negócio."
- **Portfólio** (uma por projeto): "Olá! Vi o projeto [Navalha Negra / Clínica Dentalis / Roxão Açaí / Vetor] no site e quero um assim para o meu negócio."
- **Investimento:** "Olá! Vi as condições no site e quero começar."
- **Dúvida** (FAQ): "Olá! Vim pelo site e tenho uma dúvida."

## 7. Movimento e animação
- Entradas suaves ao rolar, a palavra "em brasa", a borda que esquenta, a linha do tempo acendendo, faíscas leves no hero.
- Animar só `transform` e `opacity`. Nada de animar blur, sombras grandes ou backdrop-filter. Brilhos com gradientes prontos.
- Faíscas em canvas leve: poucas partículas, pausadas fora da tela, desligadas com `prefers-reduced-motion` e em aparelho fraco.
- Sem WebGL nem Three.js.
- Respeitar `prefers-reduced-motion` e economia de dados (Save-Data / conexão lenta → hero só com poster, sem vídeo).

## 8. Técnica e desempenho
- Astro estático + CSS próprio + JavaScript mínimo (IntersectionObserver). GSAP só se a linha do tempo precisar, com justificativa.
- Prioridade: celular dentro do navegador do WhatsApp. No iPhone em economia de energia o autoplay é bloqueado, então os posters precisam funcionar sozinhos.
- Vídeos: MP4 H.264 (+ WebM se compensar), `muted playsinline autoplay loop`, poster sempre.
- Imagens AVIF/WebP com tamanhos por tela. Fontes locais, subconjunto latino, `font-display: swap`.
- Meta: Lighthouse mobile ≥ 90, peso inicial no celular baixo (vídeos carregam depois).
- SEO: title e description, Open Graph 1200x630 (baseado na capa do WhatsApp), dados estruturados ProfessionalService (Foz do Iguaçu, atende online), sitemap, robots, favicons (32/180/192/512).
- Medição: Cloudflare Web Analytics (sem cookies) + eventos de clique nos botões de WhatsApp e "Ver site ao vivo".
- Páginas: `/` · `/termos` (texto em `termos-de-servico.md`) · `/privacidade` (texto provisório; o final será enviado).

## 9. Mídias
- Já existem (`/marca`): símbolo F, logo horizontal, capa do WhatsApp, foto do Léo.
- A caminho (`/midia`): vídeo do hero frio (16:9 e 9:16) e imagem do fechamento em brasa. Até chegarem, usar placeholders de mesma proporção, para a troca ser só substituir o arquivo.
- **Gravações do portfólio:** feitas pelo Claude Code de forma automatizada, a partir dos 4 endereços acima: navegador em tamanho de celular, rolagem suave e constante, 5–8 s, sem cursor e sem barra do navegador, vertical, + poster de cada. Etapa posterior.
- Foto do criador: futura, opcional.

## 10. Publicação (etapa posterior, não fazer agora)
- GitHub + Cloudflare Pages. O domínio (comprado na Hostinger, hoje estacionado, **sem e-mail configurado**) terá os nameservers apontados para a Cloudflare. Os 4 projetos (já na Cloudflare Workers) ganham os subdomínios.
- Nada de publicar, criar contas ou mexer em DNS sem autorização.

## 11. Regras comerciais que a copy deve respeitar
R$ 1.000 · pagamento só depois de aprovar a prévia · Pix/boleto sem acréscimo · cartão até 12x com juros da plataforma por conta do cliente · domínio à parte, no nome do cliente · hospedagem gratuita · prévia a partir de 4 dias depois de fechar (material até 2 dias antes) · ordem de chegada · feito por uma pessoa real · Léo é IA e diz que é · alterações R$ 200 por pedido agrupado · logo: melhorar R$ 150 / nova R$ 300 · erro da Forja corrigido de graça · funcionalidades especiais com orçamento à parte · a Forja não faz Google Meu Negócio, anúncios nem redes sociais.
