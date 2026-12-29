const DATA = {
  topics: [
    {
      id: "guia",
      num: "01",
      short: "Guia de uso e índice",
      title: "Guia de uso e índice",
      pages: "p. 1–7",
      count: "32 padrões",
      desc: "Este documento reúne padrões de seção, animações, efeitos, bibliotecas e skills vistos em Reels, posts e repositórios. Ele serve de inspiração quando for criar uma landing page ou um site. Esta primeira aba mostra como escolher: para cada seção da página, quais padrões e quais skills combinam.",
      blocks: [
        {
          type: "list",
          numbered: true,
          title: "Como usar num briefing",
          items: [
            "Defina o tipo de site (serviços, portfólio, produto de tecnologia, marca premium) e a lista de seções.",
            "Para cada seção, abra a tabela “Guia por seção” abaixo e escolha <strong>um</strong> padrão. Anote o nome exato (por exemplo “Pinned carousel”). É esse nome que vai no briefing.",
            "Escolha <strong>uma</strong> skill de direção visual na aba Skills e uma técnica de animação (em geral <code>gsap-skills</code>).",
            "Cole no briefing este documento e o trecho da tabela com as escolhas, ou use o prompt-modelo no fim desta aba.",
            "No fim, rode uma skill de revisão (<code>unslop-anything</code> ou <code>Hallmark audit</code>) e teste no celular."
          ]
        },
        {
          type: "callout",
          title: "Regras que evitam um site confuso",
          items: [
            "<strong>Uma skill de direção visual por projeto.</strong> Duas puxam o visual para lados opostos.",
            "<strong>No máximo dois efeitos de impacto</strong> (da aba Efeitos de site) por página. O resto deve ser padrão simples.",
            "Um efeito por seção. Se a seção já tem scroll pinado, não adicione cursor nem 3D.",
            "Tudo que depende de cursor precisa de alternativa por toque.",
            "Toda animação respeita <code>prefers-reduced-motion</code>.",
            "Imagem e texto reais da marca. Padrão bonito com foto genérica continua parecendo genérico.",
            "Cores, fontes e raios vêm dos tokens da marca, não dos exemplos dos vídeos."
          ]
        },
        {
          type: "table",
          title: "Guia por seção",
          note: "As opções estão da mais segura para a mais ousada.",
          headers: ["Seção da página", "Padrões (aba)", "Skills que ajudam", "Evite"],
          rows: [
            ["Hero", "Hero de portfólio (aba própria). Parallax hero (Animações de scroll). Animações de texto (aba própria). Liquid cursor reveal ou Particle disintegration (Efeitos de site)", "Antialgorithm ou Hallmark para a ideia. gsap-skills para o movimento", "Efeito de cursor sem plano para o celular"],
            ["Serviços", "Seções de serviços (aba própria). Pinned carousel (Animações de scroll) para 3 a 5 serviços. Cylinder carousel (Efeitos de site)", "gsap-skills. hairline para ilustração", "Mais de 5 itens num carrossel preso"],
            ["Portfólio e projetos", "Seções de portfólio (aba própria). Diagonal carousel, Photo orbit, Exploding grid (Seções de imagem). Hyperspace tunnel (Efeitos de site)", "gsap-skills", "Projetos sem imagem forte"],
            ["Como funciona", "Seções de como funciona (aba própria). Stepped transition (Animações de scroll). 3D page flythrough (Efeitos de site)", "Visualize para 3D explicativo. diagram-design ou archify para diagramas", "3D pesado para um processo de 3 passos"],
            ["Galeria e imagens", "Floating gallery, Edge to edge, Image trio, Zoom reveal (Seções de imagem). Traveling photo (Animações de scroll)", "gsap-skills. FFmpeg Skill para preparar vídeo", "Foto de banco genérica"],
            ["Números e prova social", "Media scale (Animações de scroll). Evil Charts e BoardUI (Bibliotecas)", "Last 30 Days para ouvir o público antes do texto", "Número inventado. Use dado real"],
            ["Depoimentos e clientes", "beUI (card dealer), Bencho (card swap), Arc UI (Bibliotecas)", "Transitions.dev", "Carrossel automático que o leitor não controla"],
            ["Chamada final (CTA)", "Expanding card (Animações de scroll). Floating gallery (Seções de imagem). Clip-path reveal (Efeitos de site)", "gsap-skills", "Mais de uma ação principal"],
            ["Produto físico", "3D product flip, Object click momentum (Efeitos de site)", "astra-animation só se for vídeo 3D", "Modelo 3D sem otimização"],
            ["Transição entre seções", "Transições de página (Threads). Flyover, Expanding card (Animações de scroll). Zoom reveal (Seções de imagem)", "gsap-skills. Transitions.dev", "Transição longa que atrasa a leitura"],
            ["Microinterações e texto", "Microinterações e Animações de texto (abas próprias)", "Transitions.dev. emilkowalski/skills", "Animar tudo ao mesmo tempo"],
            ["Footer", "8 tratamentos na aba Seções de footer", "Hallmark (tokens de cor)", "Links ilegíveis sobre a imagem"],
            ["Revisão final", "Todas as abas, como checklist", "unslop-anything. Hallmark audit. Playwright CLI para testar. Claude SEO. humanizer para os textos", "Publicar sem teste no celular"]
          ]
        },
        {
          type: "recipes",
          title: "Receitas por tipo de site",
          items: [
            {
              title: "Landing de serviços (clínica, consultoria, agência)",
              text: "Hero com Parallax hero. Serviços com Pinned carousel. Como funciona com Stepped transition. Prova com Media scale. Chamada final com Expanding card. Footer com Duotone na cor da marca. Skills: Hallmark, gsap-skills, depois unslop-anything."
            },
            {
              title: "Portfólio criativo (designer, fotógrafo, estúdio)",
              text: "Hero com Liquid cursor reveal ou o Hero de portfólio da aba própria. Projetos com Photo orbit ou Diagonal carousel. Footer com Starfield ou Hatching. Skills: Antialgorithm, gsap-skills. Um único efeito de impacto já basta."
            },
            {
              title: "Produto de tecnologia ou SaaS",
              text: "Hero com 3D page flythrough ou Agentic build. Interface com affectUI ou BoardUI. Resultados com Evil Charts. Como funciona com um diagrama do archify ou do diagram-design. Footer com Speed lines. Skills: ui-ux-pro-max, Hallmark, gsap-skills."
            },
            {
              title: "Marca premium (imóveis, hotelaria, viagem)",
              text: "Zoom reveal depois do hero. Galeria com Image trio e Edge to edge. Chamada final com Floating gallery. Footer com High key ou Golden hour. Skills: Antialgorithm, gsap-skills. Dependem de fotografia de alta qualidade."
            }
          ]
        },
        {
          type: "prompt",
          title: "Prompt-modelo para o briefing",
          label: "Briefing completo",
          text: `Crie a landing page de [marca], para [público], com o objetivo de [ação principal do visitante].
Use o documento de referências anexo como inspiração. Escolhas para cada seção:
1. Hero: [padrão e aba]
2. Serviços: [padrão e aba]
3. Como funciona: [padrão e aba]
4. Prova social: [padrão e aba]
5. Chamada final: [padrão e aba]
6. Footer: [tratamento]
Direção visual: use a skill [uma só] e os tokens da marca [lista].
Animação: gsap-skills, apenas transform e opacity, com prefers-reduced-motion.
Copie a ideia dos padrões, não o visual dos sites de exemplo.
No celular, simplifique os efeitos de cursor e de 3D.
Ao final, revise com [unslop-anything ou Hallmark audit] e entregue a lista do que foi corrigido.`
        },
        {
          type: "indexTable",
          title: "Índice das abas",
          headers: ["Aba", "O que tem", "Use para"],
          rows: [
            { label: "Seções de serviços", jump: "servicos", what: "Padrões de seção de serviços", use: "Mostrar o que a marca faz" },
            { label: "Seções de portfólio", jump: "portfolio", what: "Padrões de portfólio", use: "Mostrar projetos" },
            { label: "Seções de como funciona", jump: "como-funciona", what: "Padrões de processo", use: "Explicar etapas" },
            { label: "Hero", jump: "hero", what: "5 layouts e 7 aberturas com movimento", use: "Primeira dobra" },
            { label: "Alternativas gratuitas", jump: "alternativas", what: "9 programas de código aberto no lugar de assinaturas", use: "Reduzir custo sem surpresa" },
            { label: "Vídeo de marca", jump: "marca", what: "12 cenas, roteiro por segundo e pedido completo de um manual de marca em vídeo", use: "Apresentar um logotipo ao cliente" },
            { label: "Fontes", jump: "fontes", what: "16 fontes grátis com link para baixar", use: "Escolher a letra da marca e do site" },
            { label: "Cenas 3D", jump: "cenas-3d", what: "14 efeitos com o nome certo", use: "Pedir uma cena 3D realista" },
            { label: "Painéis", jump: "paineis", what: "8 mecânicas de dashboard", use: "Desenhar um sistema visual" },
            { label: "Parecer rápido", jump: "rapidez", what: "9 regras para a espera parecer menor", use: "Obrigatório em todo projeto" },
            { label: "Regras de design", jump: "livros", what: "9 livros e guias que viraram skills", use: "Revisar o visual e a facilidade de uso" },
            { label: "Depois de publicar", jump: "pos-site", what: "SEO, Google, Bing e negócio local", use: "Fazer o site aparecer depois de ir ao ar" },
            { label: "Vídeo com IA", jump: "video", what: "Edição e animação: passos, 8 cenas de cinema e pedidos prontos", use: "Vídeo para a página e para redes" },
            { label: "Menus diferentes", jump: "menus", what: "10 menus de sites reais, tabela de escolha e pedido pronto", use: "Escolher como o menu abre" },
            { label: "Economia de tokens", jump: "economia", what: "15 hábitos, tabelas e regras prontas para copiar", use: "Gastar menos com a IA em cada página" },
            { label: "Páginas premiadas", jump: "premiados", what: "8 vencedores do Awwwards e 12 dicas de landing page", use: "Buscar ideias e saber o que não copiar" },
            { label: "Seções de footer", jump: "footer", what: "8 tratamentos de imagem no rodapé", use: "Fechar a página" },
            { label: "Seções de imagem", jump: "imagem", what: "7 padrões de imagem ligados à rolagem", use: "Galerias e transições de foto" },
            { label: "Animações de scroll", jump: "scroll", what: "7 padrões de scroll", use: "Ritmo e profundidade da página" },
            { label: "Passagens entre seções", jump: "passagens", what: "10 jeitos de ir de uma seção à outra, tabela e pedido pronto", use: "Tirar o corte reto entre as partes" },
            { label: "Detalhes que encantam", jump: "detalhes", what: "16 detalhes de 5 sites animados, com pedido pronto para cada um", use: "Contar a história do produto na página" },
            { label: "Transições de página (Threads)", jump: "transicoes", what: "Referências de transição entre páginas", use: "Trocar de página com estilo" },
            { label: "Animações de texto", jump: "texto", what: "Efeitos em títulos e textos", use: "Títulos e hero" },
            { label: "Microinterações", jump: "microinteracoes", what: "Pequenos efeitos de interface", use: "Botões, cartões e estados" },
            { label: "Efeitos de site (10)", jump: "efeitos", what: "10 efeitos 3D, shader e cursor", use: "Momentos de impacto, poucos" },
            { label: "Bibliotecas e sites de UI", jump: "bibliotecas", what: "10 bibliotecas e 4 recursos", use: "Componentes e referência" },
            { label: "Skills", jump: "skills", what: "Skills por tarefa, com o que fazem e quando usar", use: "Direção visual, animação, vídeo e revisão" },
            { label: "Skills instaladas no Claude", jump: "skills-instaladas", what: "Skills já ativas na conta, por tarefa, com fluxo para landing page", use: "Saber o que já pode ser pedido pelo nome" }
          ]
        },
        {
          type: "table",
          title: "Índice dos padrões novos",
          note: "A dificuldade vem das tabelas “Como cada padrão é feito por baixo” de cada aba e é uma estimativa, não uma medição.",
          headers: ["Padrão", "Tipo", "Aba", "Dificuldade"],
          rows: [
            ["Pinned carousel", "Scroll", "Animações de scroll", "Média"],
            ["Flyover", "Scroll", "Animações de scroll", "Alta"],
            ["Expanding card", "Scroll", "Animações de scroll", "Média"],
            ["Stepped transition", "Scroll", "Animações de scroll", "Média"],
            ["Parallax hero", "Scroll", "Animações de scroll", "Baixa"],
            ["Traveling photo", "Scroll", "Animações de scroll", "Alta"],
            ["Media scale", "Scroll", "Animações de scroll", "Média"],
            ["Floating gallery", "Imagem", "Seções de imagem", "Média"],
            ["Zoom reveal", "Imagem", "Seções de imagem", "Baixa"],
            ["Exploding grid", "Imagem", "Seções de imagem", "Alta"],
            ["Edge to edge", "Imagem", "Seções de imagem", "Baixa"],
            ["Diagonal carousel", "Imagem", "Seções de imagem", "Média"],
            ["Photo orbit", "Imagem", "Seções de imagem", "Alta"],
            ["Image trio", "Imagem", "Seções de imagem", "Média"],
            ["Sky swap", "Footer", "Seções de footer", "Média"],
            ["High key", "Footer", "Seções de footer", "Baixa"],
            ["Speed lines", "Footer", "Seções de footer", "Baixa"],
            ["Golden hour", "Footer", "Seções de footer", "Média"],
            ["Duotone", "Footer", "Seções de footer", "Baixa"],
            ["Oil painting", "Footer", "Seções de footer", "Média"],
            ["Starfield", "Footer", "Seções de footer", "Baixa"],
            ["Hatching", "Footer", "Seções de footer", "Alta"],
            ["Liquid cursor reveal", "Efeito", "Efeitos de site", "Alta"],
            ["3D page flythrough", "Efeito", "Efeitos de site", "Alta"],
            ["Object click momentum", "Efeito", "Efeitos de site", "Alta"],
            ["Particle disintegration", "Efeito", "Efeitos de site", "Muito alta"],
            ["Genie scroll", "Efeito", "Efeitos de site", "Alta"],
            ["3D product flip", "Efeito", "Efeitos de site", "Média"],
            ["Hyperspace tunnel", "Efeito", "Efeitos de site", "Alta"],
            ["Clip-path reveal", "Efeito", "Efeitos de site", "Baixa"],
            ["Cylinder carousel", "Efeito", "Efeitos de site", "Média"],
            ["Agentic build", "Efeito", "Efeitos de site", "Baixa"]
          ]
        }
      ]
    },
    {
      id: "servicos",
      num: "02",
      short: "Seções de serviços",
      title: "7 seções de serviços que não parecem feitas por IA",
      pages: "p. 8–17",
      count: "7",
      desc: "Sete formas de apresentar os serviços de um site sem cair no formato genérico de 3 cards com um ícone. Cada padrão traz o que aparece na tela, como a interação funciona e quando usar.",
      origin: {
        fields: [
          ["Vídeo", "Reel do perfil kopp no Instagram"],
          ["Duração", "77 segundos"],
          ["Tema", "7 seções de serviços que não parecem feitas por IA"],
          ["Coleta", "Tópicos tirados da legenda do post; funcionamento observado quadro a quadro no vídeo"]
        ],
        note: "18 de dez. de 2026 · Igor. O vídeo abre com a apresentação do tema de 0:00 a 0:10, mostra os 7 tópicos de 0:11 a 1:12 e fecha com a chamada para comentar de 1:12 a 1:17. O Instagram não abre Reels num segundo específico pelo link, então use os tempos abaixo para avançar manualmente."
      },
      cards: [
        {
          num: "01",
          title: "Playing cards (cartas de baralho)",
          time: "0:11 a 0:18",
          print: "0:16",
          lead: "Cada serviço é uma carta: você arrasta a de cima para fora e a próxima vira e se encaixa no lugar.",
          appears: "Fundo preto, menu mínimo no canto (Service, Work, Connect) e a frase “Every project includes strategy, design, development and motion.” centralizada. Embaixo, cartas brancas inclinadas com o nome do serviço (ex.: Website Motion), um texto curto e um ícone repetido nos cantos, como numa carta de verdade. O monte fica atrás, com o verso decorado. O cursor mostra a etiqueta “Drag”.",
          steps: [
            "O visitante arrasta a carta de cima e a joga para fora da tela.",
            "A próxima carta vira do verso para a frente e se encaixa no lugar.",
            "A palavra da frase que corresponde à carta atual fica em branco; as outras ficam em cinza.",
            "Um contador pequeno abaixo da frase indica a posição no baralho."
          ],
          when: "Marcas criativas, estúdios e agências que querem um momento lúdico. Funciona melhor com 3 a 6 serviços.",
          tech: "Arrastar com Framer Motion ou GSAP Draggable; a carta vira com rotateY e backface-visibility"
        },
        {
          num: "02",
          title: "Hover list (lista com prévia no hover)",
          time: "0:19 a 0:26",
          print: "0:24",
          lead: "Os serviços aparecem em letras enormes e, ao passar o mouse em cada um, uma caixinha mostra um vídeo curto de um trabalho real.",
          appears: "Site da Vucko (Toronto). Fundo branco, cabeçalho discreto com cidade e hora, e os serviços em maiúsculas, negrito e tamanho gigante, empilhados: IDENTITIES, SYSTEMS, GUIDELINES. À esquerda fica uma caixinha de prévia com uma frase curta embaixo.",
          steps: [
            "O item sob o mouse fica escuro; os outros ficam cinza claro.",
            "A caixinha troca para um vídeo do portfólio ligado àquele serviço (ex.: um projeto de marca da IBM em IDENTITIES).",
            "A frase embaixo da caixinha também muda e resume o serviço."
          ],
          when: "Visual minimalista, com portfólio em vídeo ou imagem para mostrar. Toda a força vem da tipografia.",
          tech: "Evento de hover troca o vídeo da prévia (mudo, em loop, playsinline)"
        },
        {
          num: "03",
          title: "Shuffle stack (pilha que embaralha)",
          time: "0:27 a 0:35",
          print: "0:29",
          lead: "A pilha é organizada por tipo de cliente: ao trocar de aba, os cards embaralham e os projetos daquele segmento aparecem ao redor.",
          appears: "Fundo cinza claro com grade de pontinhos. No centro, uma pilha de cards verticais; o da frente tem foto, título (ex.: E-commerce) e um texto curto. Embaixo, abas em formato de pílula: Agencies, CD/Filmmakers, Marketers, E-commerce, GTM/Growth, com a ativa em laranja. Ao redor flutuam miniaturas de projetos com etiquetas (Pack Shots, On-Model Imagery).",
          steps: [
            "O visitante escolhe o tipo de cliente nas abas.",
            "Os cards embaralham e o card daquele segmento vai para a frente da pilha.",
            "As miniaturas ao redor trocam e surgem espalhadas com os projetos daquele segmento."
          ],
          when: "Negócios que atendem públicos diferentes, para cada visitante se reconhecer logo de cara.",
          tech: "Abas com estado e animação de layout (FLIP) na pilha e nas miniaturas"
        },
        {
          num: "04",
          title: "Notepad cards (cards de bloco de notas)",
          time: "0:36 a 0:44",
          print: "0:40",
          lead: "Cada serviço é um card grande de cor própria que vira para cima como folha de bloco de notas conforme a rolagem.",
          appears: "Site da Brand Appart (Paris). Fundo creme, barra lateral de ícones à esquerda e uma barra fixa embaixo com “Book a free discovery call”. No centro, o card do serviço (laranja no print) com título forte (“Product experiences users adopt & keep using”), número (02), texto, um depoimento com foto e um carrossel de cases com o cursor “See our case studies”. No topo, a folha anterior (azul) aparece virada.",
          steps: [
            "O visitante rola a página e o card atual gira para cima, preso pela borda de cima.",
            "O próximo card fica à mostra; as bordas das folhas já viradas se empilham no topo.",
            "Cada card reúne o serviço, um depoimento e os projetos ligados a ele."
          ],
          when: "Quando cada serviço merece uma mini página com prova social. É a opção mais completa das sete.",
          tech: "position: sticky + GSAP ScrollTrigger girando o card em rotateX a partir da borda de cima"
        },
        {
          num: "05",
          title: "Interactive list (lista interativa)",
          time: "0:45 a 0:53",
          print: "0:52",
          lead: "Uma lista longa e sóbria em que o item sob o mouse desliza para abrir espaço a uma seta, enquanto a imagem ao lado troca.",
          appears: "Fundo branco, nove serviços em fonte grande, peso normal e preta: Architecture, Audiovisual Consultancy, Brand Activation, Event, Food & Beverage Strategy, Interior Design, Landscape Architecture, Urban Design, Wayfinding. À direita, uma foto do projeto.",
          steps: [
            "No hover, o texto do item desliza para a direita e uma seta (→) aparece no espaço aberto.",
            "O item ativo muda de cor (azul no exemplo).",
            "A foto da direita troca para combinar com o serviço e acompanha a altura do item."
          ],
          when: "Muitos serviços (8 ou mais) e um visual elegante. O refinamento está na qualidade da microinteração.",
          tech: "Transição CSS com translateX no texto e opacidade na seta; a imagem troca com crossfade"
        },
        {
          num: "06",
          title: "Stacking cards (cards que se empilham)",
          time: "0:54 a 1:03",
          print: "1:00",
          lead: "Cards coloridos da largura da tela sobem um por cima do outro na rolagem, e o anterior encolhe e vai para o fundo.",
          appears: "Fundo creme e cards grandes de cores diferentes (branco, rosa, verde). Cada um tem uma etiqueta pequena (Expertise), um título enorme (Social strategy, Content creation), um número grande e claro no canto (01, 02), descrição com botão e um vídeo levemente girado à direita.",
          steps: [
            "O visitante rola e o card seguinte sobe por cima do atual.",
            "O card anterior diminui um pouco e fica atrás, formando uma pilha visível.",
            "O próximo card já aparece espiando na borda de baixo, o que convida a continuar."
          ],
          when: "Marcas com tom divertido e colorido. Os vídeos tortos tiram a cara de template.",
          tech: "position: sticky em cada card + scale e escurecimento do card anterior conforme a rolagem"
        },
        {
          num: "07",
          title: "Folding rows (linhas que se desdobram)",
          time: "1:04 a 1:12",
          print: "1:10",
          lead: "Parece uma lista simples, mas as linhas começam dobradas em 3D e se desdobram uma a uma conforme a rolagem.",
          appears: "Fundo branco e a palavra SERVICES gigante, em fonte condensada preta. Abaixo, linhas numeradas com o nome do serviço em fonte serifada (Brand, Campaign, Content), etiquetas pequenas em laranja, uma descrição curta e uma imagem à direita.",
          steps: [
            "As linhas de baixo começam achatadas e inclinadas, como papel sanfonado.",
            "Conforme o visitante rola, cada linha gira até ficar reta e ganha a altura cheia.",
            "Quando todas se abrem, sobra uma lista limpa e fácil de ler."
          ],
          when: "Para surpreender a partir de uma estrutura simples. O contraste entre a fonte condensada e a serifada faz parte do charme.",
          tech: "rotateX de 90° até 0° em cada linha, com perspective no container, ligado à rolagem"
        }
      ],
      blocks: [
        {
          type: "table",
          title: "Como cada padrão é feito por baixo",
          note: "Técnica provável de cada um, para citar ao pedir a uma IA de código. Esta parte vem de conhecimento geral de desenvolvimento, não do vídeo.",
          headers: ["Padrão", "Técnica provável"],
          rows: [
            ["1. Playing cards", "Arrastar com Framer Motion ou GSAP Draggable; a carta vira com rotateY e backface-visibility"],
            ["2. Hover list", "Evento de hover troca o vídeo da prévia (mudo, em loop, playsinline)"],
            ["3. Shuffle stack", "Abas com estado e animação de layout (FLIP) na pilha e nas miniaturas"],
            ["4. Notepad cards", "position: sticky + GSAP ScrollTrigger girando o card em rotateX a partir da borda de cima"],
            ["5. Interactive list", "Transição CSS com translateX no texto e opacidade na seta; a imagem troca com crossfade"],
            ["6. Stacking cards", "position: sticky em cada card + scale e escurecimento do card anterior conforme a rolagem"],
            ["7. Folding rows", "rotateX de 90° até 0° em cada linha, com perspective no container, ligado à rolagem"]
          ]
        },
        {
          type: "callout",
          title: "Cuidados que valem para todos",
          items: [
            "Os padrões 2 e 5 dependem de hover. No celular, troque por toque no item ou mostre a imagem junto do texto.",
            "Respeite <code>prefers-reduced-motion</code> com uma versão estática da seção.",
            "Use conteúdo real (projetos, depoimentos, vídeos). Os padrões perdem a graça com imagens genéricas."
          ]
        },
        {
          type: "prompt",
          title: "Prompt pronto para reaproveitar",
          label: "Seção de serviços",
          text: `Crie a seção de serviços do site de [marca], que oferece [lista de serviços].
Evite o formato genérico de 3 cards com ícone. Use o padrão "[nome do padrão]":

[cole aqui o bloco "Como funciona" do padrão escolhido]

Requisitos:
1. Siga a identidade visual do site: [cores, fontes, tom].
2. No celular, substitua interações de hover por toque ou exiba o conteúdo direto.
3. Respeite prefers-reduced-motion com uma versão estática.
4. Use conteúdo real: [textos, imagens ou vídeos de cada serviço].`
        }
      ]
    },
    {
      id: "portfolio",
      num: "03",
      short: "Seções de portfólio",
      title: "7 seções de portfólio que não parecem feitas por IA",
      pages: "p. 18–27",
      count: "7",
      desc: "Sete formas de mostrar projetos num portfólio sem cair no formato genérico de três cards iguais. Cada padrão traz o trecho do vídeo, o que aparece na tela, como funciona e quando usar.",
      origin: {
        fields: [
          ["Vídeo", "Reel do perfil kopp no Instagram"],
          ["Duração", "79 segundos"],
          ["Tema", "7 seções de portfólio que não parecem feitas por IA"],
          ["Coleta", "Tópicos tirados da legenda do post; funcionamento observado quadro a quadro no vídeo"]
        ],
        note: "O vídeo abre com a apresentação do tema de 0:00 a 0:07, mostra os 7 tópicos de 0:08 a 1:16 e fecha com a chamada para comentar de 1:17 a 1:19. O Instagram não abre Reels num segundo específico pelo link, então use os tempos abaixo para avançar manualmente."
      },
      cards: [
        {
          num: "01",
          title: "Photo row (fileira de fotos)",
          time: "0:08 a 0:17",
          print: "0:09",
          lead: "Uma fileira horizontal de fotos com leve parallax; ao clicar num projeto, ele se expande para a tela toda e os outros descem para uma faixa embaixo.",
          appears: "Fundo quase preto, menu mínimo no topo (Work, About) e uma fileira de fotos verticais do mesmo tamanho, lado a lado, com um contador embaixo (4 / 8). O cursor vira um “+” sobre as fotos. Com um projeto aberto, a foto ocupa a tela com o nome por cima (“Reinventing Wonder”), e as outras viram miniaturas pequenas no canto de baixo.",
          steps: [
            "O visitante rola e a fileira anda na horizontal; a imagem dentro de cada foto se move um pouco mais devagar que a moldura (parallax).",
            "Ao clicar numa foto, ela cresce até a tela cheia.",
            "Ao mesmo tempo, as outras fotos encolhem e deslizam para uma faixa de miniaturas embaixo.",
            "Clicar numa miniatura troca o projeto aberto sem sair da seção."
          ],
          when: "Fotógrafos, diretores e estúdios com imagens fortes, que pedem pouca interface em volta.",
          tech: "Rolagem horizontal com GSAP ScrollTrigger; parallax com translateX na imagem interna; expansão com Flip (FLIP)"
        },
        {
          num: "02",
          title: "Circle selector (seletor circular)",
          time: "0:18 a 0:24",
          print: "0:21",
          lead: "A seção inteira fica presa na tela enquanto os projetos passam por um círculo no centro, numa interação que lembra um relógio.",
          appears: "Fundo escuro com a imagem do projeto atual borrada atrás. No centro, um anel fino com “Featured Work” no alto, “Scroll” embaixo e o contador “/04” dos dois lados. Dentro do anel, uma imagem redonda do projeto. O nome do projeto fica à esquerda (“Sparkcards”) e o cursor vira um botão redondo “View Project”.",
          steps: [
            "Ao chegar na seção, ela se fixa na tela.",
            "Cada trecho de rolagem gira o seletor para o próximo projeto, como o ponteiro de um relógio.",
            "A imagem redonda, o fundo borrado e o nome trocam juntos.",
            "Depois do último projeto, a seção se solta e a página continua."
          ],
          when: "Portfólios com poucos projetos em destaque (3 a 6) que merecem um momento só deles.",
          tech: "Seção fixada com ScrollTrigger pin; rotação do seletor ligada ao progresso da rolagem; troca de imagem com crossfade"
        },
        {
          num: "03",
          title: "Hotel slider (carrossel de hotel)",
          time: "0:25 a 0:34",
          print: "0:30",
          lead: "Um carrossel simples em que o capricho está nos detalhes: as imagens mudam de altura, o texto entra animado e tudo desliza com suavidade.",
          appears: "Site da Red Dot, fundo off white e menu fino no topo. No alto, o nome do hotel atual em fonte serifada (“Brij Lakshman Sagar”) com a localização embaixo. Abaixo, três fotos lado a lado: a do centro é mais alta que as laterais. Sob cada foto há um texto curto e um botão “More info”. Setas redondas nas pontas.",
          steps: [
            "O visitante clica nas setas e o carrossel desliza para o lado.",
            "A foto que chega ao centro cresce em altura; a que sai encolhe.",
            "O nome do hotel no alto troca com animação, e o texto sob a foto central aparece aos poucos.",
            "As laterais ficam com o texto apagado, o que destaca o projeto do centro."
          ],
          when: "Quando você quer um carrossel clássico, mas com acabamento premium. Serve para hotéis, imóveis, produtos e cases.",
          tech: "Carrossel (Embla ou Swiper) com altura animada no slide ativo; texto com fade e translateY em sequência"
        },
        {
          num: "04",
          title: "Picture in picture (imagem dentro da imagem)",
          time: "0:35 a 0:41",
          print: "0:38",
          lead: "Um showcase em tela cheia em que o fundo e a imagem menor no centro trocam juntos, com um efeito de recorte.",
          appears: "Site da Exo Ape. A foto do projeto ocupa a tela toda e, no centro, há uma segunda foto menor do mesmo projeto, como uma janela. O nome do projeto aparece à esquerda (“Inverse”), o link “All Projects” fica no canto de baixo e o cursor mostra “View”.",
          steps: [
            "Ao trocar de projeto, a nova foto de fundo entra revelada por um recorte que corre pela tela, como uma cortina.",
            "A foto pequena do centro troca com o mesmo tipo de recorte, num tempo um pouco diferente.",
            "O nome do projeto sobe por trás de uma máscara e aparece letra por letra."
          ],
          when: "Estúdios e agências com fotografia de alto nível. Cada projeto precisa de duas imagens boas: uma ampla e um detalhe.",
          tech: "clip-path animado (inset ou polygon) no fundo e na imagem central, com atraso entre as duas; título com máscara"
        },
        {
          num: "05",
          title: "Invisible page change (troca de página invisível)",
          time: "0:42 a 0:58",
          print: "0:46",
          lead: "Uma lista com parallax em que abrir um projeto leva para outra página sem o visitante perceber, e rolar até o fim do case devolve à lista.",
          appears: "Tela dividida ao meio. À esquerda, fundo branco com o nome do projeto em maiúsculas (“GREGORY LALLÉ”) e o número (01) embaixo; à direita, uma foto grande. Com o projeto aberto, a mesma estrutura vira a página do case: foto à esquerda, texto sobre o trabalho e créditos à direita (“Thibaud Fellay”, diretor de fotografia).",
          steps: [
            "Na lista, o visitante rola e os projetos passam com parallax entre as duas metades.",
            "Ao clicar, a foto e o título se movem para as posições da página do case, e a URL muda sem a tela piscar.",
            "O visitante lê o case rolando normalmente.",
            "No fim do case, a rolagem continua e emenda de volta na lista de projetos."
          ],
          when: "Portfólios em que cada projeto tem um case completo e você quer que a navegação pareça uma coisa só. É o padrão mais trabalhoso de construir.",
          tech: "Transição entre rotas com Barba.js ou View Transitions API; elementos compartilhados entre lista e case; rolagem infinita de volta à lista"
        },
        {
          num: "06",
          title: "Thumbnail strip (faixa de miniaturas)",
          time: "0:59 a 1:08",
          print: "1:03",
          lead: "Outro showcase em tela cheia, com uma navegação pequena de miniaturas no canto de baixo e um desfoque sutil a cada troca de projeto.",
          appears: "A foto do projeto ocupa a tela toda (no print, o detalhe de uma poltrona de massagem). O nome do projeto fica à esquerda (“Komoder”), uma frase curta à direita (“The pinnacle of massage”), as informações do trabalho no canto de baixo (cliente, função, ano) e um contador no canto de cima. No canto de baixo à direita, uma faixa de miniaturas com a atual destacada.",
          steps: [
            "O visitante clica numa miniatura da faixa.",
            "A imagem atual desfoca e dá lugar à nova, que entra nítida.",
            "Nome, frase, informações e contador trocam junto."
          ],
          when: "Portfólios visuais com muitos projetos, em que você quer navegação rápida sem sair da tela cheia.",
          tech: "Troca de imagem com filter: blur animado de 0 a alguns pixels e de volta; estado do projeto ativo compartilhado"
        },
        {
          num: "07",
          title: "Arc scroll (rolagem em arco)",
          time: "1:09 a 1:16",
          print: "1:13",
          lead: "Uma abordagem lúdica: os cards dos projetos seguem um caminho curvo e giram um pouco conforme o visitante rola na horizontal.",
          appears: "Portfólio de Ning Huang, fundo cinza claro e textos pequenos em fonte mono no topo. Embaixo, a palavra PROJECTS gigante, com o O em itálico. Acima dela, cards escuros verticais com o nome do projeto (“Invasion Concept Exploration”, “3D Rendering”), cada um inclinado num ângulo diferente.",
          steps: [
            "O visitante rola e os cards andam ao longo de um arco, como numa roda gigante.",
            "Cada card gira conforme sua posição no arco: mais inclinado nas pontas, quase reto no topo.",
            "O título PROJECTS fica parado embaixo, servindo de base para o movimento."
          ],
          when: "Portfólios pessoais e criativos que querem fugir da grade. Funciona melhor com poucos projetos e cards de capa forte.",
          tech: "Posição de cada card calculada num arco (seno e cosseno) a partir do progresso da rolagem; rotate igual ao ângulo no arco"
        }
      ],
      blocks: [
        {
          type: "table",
          title: "Como cada padrão é feito por baixo",
          note: "Técnica provável de cada um, para citar ao pedir a uma IA de código. Esta parte vem de conhecimento geral de desenvolvimento, não do vídeo.",
          headers: ["Padrão", "Técnica provável"],
          rows: [
            ["1. Photo row", "Rolagem horizontal com GSAP ScrollTrigger; parallax com translateX na imagem interna; expansão com Flip (FLIP)"],
            ["2. Circle selector", "Seção fixada com ScrollTrigger pin; rotação do seletor ligada ao progresso da rolagem; troca de imagem com crossfade"],
            ["3. Hotel slider", "Carrossel (Embla ou Swiper) com altura animada no slide ativo; texto com fade e translateY em sequência"],
            ["4. Picture in picture", "clip-path animado (inset ou polygon) no fundo e na imagem central, com atraso entre as duas; título com máscara"],
            ["5. Invisible page change", "Transição entre rotas com Barba.js ou View Transitions API; elementos compartilhados entre lista e case; rolagem infinita de volta à lista"],
            ["6. Thumbnail strip", "Troca de imagem com filter: blur animado de 0 a alguns pixels e de volta; estado do projeto ativo compartilhado"],
            ["7. Arc scroll", "Posição de cada card calculada num arco (seno e cosseno) a partir do progresso da rolagem; rotate igual ao ângulo no arco"]
          ]
        },
        {
          type: "callout",
          title: "Cuidados que valem para todos",
          items: [
            "Rolagem horizontal e seções fixadas (padrões 1, 2 e 7) precisam de uma versão vertical simples no celular.",
            "Respeite <code>prefers-reduced-motion</code> com trocas diretas, sem recorte, desfoque ou parallax.",
            "Esses padrões dependem de imagens de alta qualidade. Com fotos fracas, prefira um layout mais simples."
          ]
        },
        {
          type: "prompt",
          title: "Prompt pronto para reaproveitar",
          label: "Seção de portfólio",
          text: `Crie a seção de portfólio do site de [marca], mostrando estes projetos: [lista de projetos com uma frase cada].
Evite o formato genérico de três cards iguais em grade. Use o padrão "[nome do padrão]":

[cole aqui o bloco "Como funciona" do padrão escolhido]

Requisitos:
1. Siga a identidade visual do site: [cores, fontes, tom].
2. Use as imagens reais de cada projeto: [links ou arquivos].
3. No celular, troque rolagem horizontal e seções fixadas por uma lista vertical.
4. Respeite prefers-reduced-motion com uma versão estática.`
        }
      ]
    },
    {
      id: "como-funciona",
      num: "04",
      short: "Seções de como funciona",
      title: "7 seções de “como funciona” que não parecem feitas por IA",
      pages: "p. 28–37",
      count: "7",
      desc: "Sete formas de explicar um processo ou o uso de um produto sem cair no formato genérico de 3 cards com um emoji.",
      origin: {
        fields: [
          ["Vídeo", "Reel do perfil kopp no Instagram"],
          ["Duração", "70 segundos"],
          ["Tema", "7 seções de “how it works” que não parecem feitas por IA"],
          ["Coleta", "Tópicos tirados da legenda do post; funcionamento observado quadro a quadro no vídeo"]
        ],
        note: "O vídeo abre com a apresentação do tema de 0:00 a 0:07, mostra os 7 tópicos de 0:08 a 1:07 e fecha com a chamada para comentar de 1:08 a 1:10."
      },
      cards: [
        {
          num: "01",
          title: "Dial (mostrador)",
          time: "0:08 a 0:17",
          print: "0:15",
          lead: "O processo inteiro fica dentro de um círculo que se enche como um relógio conforme a rolagem, com uma etapa por vez no centro.",
          appears: "Primeiro, um card escuro pequeno no meio de uma página clara. Ele cresce até ocupar a tela toda. Dentro, fundo escuro com um círculo de marcações finas, como um mostrador, e um arco azul de progresso em volta. No centro ficam o contador (3/4), o título da etapa (“3. Project Categorization”) e um texto curto. No canto de baixo há um parágrafo que resume o serviço.",
          steps: [
            "Ao chegar na seção, o card se expande até a tela cheia e fica fixo.",
            "Conforme o visitante rola, o arco azul avança em volta do círculo.",
            "A cada trecho de rolagem, a etapa do centro troca com animação, e o contador acompanha.",
            "Depois da última etapa, a seção se solta e a página continua."
          ],
          when: "Processos com 3 a 5 etapas que você quer transformar num momento de destaque da página.",
          tech: "GSAP ScrollTrigger com pin; arco em SVG com stroke-dashoffset ligado à rolagem; card que cresce com scale ou clip-path"
        },
        {
          num: "02",
          title: "Stacking cards (cards que se empilham)",
          time: "0:18 a 0:25",
          print: "0:22",
          lead: "Cada etapa é um card de cor própria com um print real do app, e os cards se empilham um sobre o outro conforme a rolagem.",
          appears: "Site da Understory, fundo creme. Cada card tem uma cor suave (azul, lilás, verde acinzentado), o título “Step 1”, “Step 2” em fonte serifada no alto, um subtítulo com texto curto embaixo à esquerda e, à direita, um painel escuro com a tela real do produto (calendário de reservas, painel de números).",
          steps: [
            "O primeiro card fica fixo no alto da seção.",
            "Conforme o visitante rola, o card seguinte sobe e para logo abaixo do anterior, deixando visível só a faixa com o título dele.",
            "No fim, as etapas formam uma pilha em que se lê “Step 1”, “Step 2”, “Step 3” em sequência."
          ],
          when: "Para explicar como um produto funciona, com prints reais de cada etapa no lugar de ícones.",
          tech: "position: sticky em cada card, com top crescente para deixar a faixa do título anterior visível"
        },
        {
          num: "03",
          title: "Spotlight (holofote)",
          time: "0:27 a 0:35",
          print: "0:31",
          lead: "Só a etapa ativa aparece em cor total; as outras ficam apagadas, o que prende o olhar numa etapa por vez.",
          appears: "Site da Teamway, fundo off white. Título “How to hire through Teamway?” e um seletor à direita para trocar o público (Company ou Member). Abaixo, etapas em cards largos: à esquerda o número e o título (“1. Create your team roles.”), à direita um pedaço real da interface, como um menu de cargos aberto.",
          steps: [
            "A etapa que está no centro da tela fica nítida e em cor cheia.",
            "As etapas acima e abaixo ficam com opacidade baixa e cor lavada.",
            "Conforme o visitante rola, o destaque passa para a próxima etapa.",
            "O seletor no alto troca o conteúdo das etapas para outro tipo de usuário."
          ],
          when: "Quando as etapas têm bastante texto ou interface e o visitante precisa de foco. É um detalhe simples de implementar.",
          tech: "IntersectionObserver ou ScrollTrigger marca a etapa ativa; as outras recebem opacity e filter: saturate baixos"
        },
        {
          num: "04",
          title: "Sticky list (lista fixa)",
          time: "0:36 a 0:45",
          print: "0:41",
          lead: "As etapas ficam fixas à esquerda com um pontinho vermelho marcando onde o visitante está, e a imagem da direita troca com um deslize limpo.",
          appears: "Fundo cinza muito claro, título “How it works” e a etiqueta “// Process” em laranja. À esquerda, quatro etapas numeradas (Subscribe, Request, Ship, Repeat), cada uma com um texto curto. A ativa fica preta com um quadradinho vermelho ao lado; as outras ficam em cinza claro. À direita, uma foto grande.",
          steps: [
            "A lista e a foto ficam presas na tela enquanto o visitante rola.",
            "A cada trecho de rolagem, o marcador vermelho desce para a próxima etapa, que escurece.",
            "A foto da direita desliza para dar lugar à imagem da nova etapa."
          ],
          when: "Quando você quer um visual minimalista e o processo tem 3 a 5 etapas curtas.",
          tech: "Coluna fixa com position: sticky; marcador e imagem trocam por etapa com translateY e transição curta"
        },
        {
          num: "05",
          title: "Staircase (escada)",
          time: "0:47 a 0:52",
          print: "0:50",
          lead: "Leva a palavra “steps” ao pé da letra: cada card de etapa fica um pouco mais para a direita que o de cima, formando uma escada.",
          appears: "Fundo branco e linhas de cards cinza claro. Cada linha tem um card com o número gigante em azul (01, 02, 03) e, ao lado, um card com a etiqueta da etapa, o título (“Formation sur l’IA générative”) e um parágrafo. Cada linha começa mais à direita que a anterior.",
          steps: [
            "As etapas aparecem uma abaixo da outra conforme a rolagem.",
            "Cada nova linha entra deslocada para a direita, como um degrau.",
            "O desenho em escada mostra a progressão sem precisar de setas ou linhas de ligação."
          ],
          when: "Processos lineares em que cada etapa depende da anterior. É o padrão mais simples de fazer das sete.",
          tech: "Grid com margin-left crescente por linha; entrada simples com fade e translate na rolagem"
        },
        {
          num: "06",
          title: "Behind the scenes (bastidores)",
          time: "0:53 a 0:59",
          print: "0:56",
          lead: "Uma abordagem editorial: no lugar de ícones, cada etapa vem com um vídeo real do trabalho sendo feito.",
          appears: "Site da Menolog, fundo preto. Cada etapa é uma faixa larga: à esquerda a etiqueta (“Step 03”), o título (“We send it into the world”) e um texto curto; à direita, um vídeo dos bastidores, como a mesa de trabalho com o site aberto no monitor. Ao passar o mouse no vídeo, o cursor vira uma etiqueta “See step 03 in action”.",
          steps: [
            "As etapas aparecem em sequência conforme a rolagem, cada uma com seu vídeo rodando em loop.",
            "No hover, o cursor indica que dá para abrir o vídeo completo daquela etapa.",
            "O clique leva para o vídeo inteiro, fora da página."
          ],
          when: "Estúdios, agências e serviços artesanais em que mostrar o trabalho acontecendo gera confiança.",
          tech: "Vídeos curtos em loop (muted, autoplay, playsinline) e cursor personalizado no hover"
        },
        {
          num: "07",
          title: "Tilted cards (cards inclinados)",
          time: "1:00 a 1:07",
          print: "1:07",
          lead: "O título entra letra por letra e cada etapa chega inclinada e se endireita ao pousar.",
          appears: "Site da Still, fundo creme e menu escuro no topo. Primeiro, o título “HOW IT’S DONE” em fonte pesada (HOW em vermelho, o resto em preto). Depois, cards lado a lado com borda fina e bolinhas nos cantos, como placas parafusadas. Cada card tem um número gigante (02, 03, 04), o nome da etapa em vermelho (PREP, PRODUCE, FINISH) e um texto curto.",
          steps: [
            "As letras do título pulam para o lugar uma de cada vez, chegando tortas e desfocadas.",
            "Conforme o visitante rola na horizontal, cada card entra girado.",
            "Ao chegar na posição, o card se endireita e fica alinhado aos outros."
          ],
          when: "Marcas com tom divertido e ousado. A animação do título sozinha já vale como destaque.",
          tech: "Título quebrado em letras (SplitText ou spans) com stagger; cards com rotate inicial que volta a 0 numa rolagem horizontal fixada"
        }
      ],
      blocks: [
        {
          type: "table",
          title: "Como cada padrão é feito por baixo",
          note: "Técnica provável de cada um, para citar ao pedir a uma IA de código.",
          headers: ["Padrão", "Técnica provável"],
          rows: [
            ["1. Dial", "GSAP ScrollTrigger com pin; arco em SVG com stroke-dashoffset ligado à rolagem; card que cresce com scale ou clip-path"],
            ["2. Stacking cards", "position: sticky em cada card, com top crescente para deixar a faixa do título anterior visível"],
            ["3. Spotlight", "IntersectionObserver ou ScrollTrigger marca a etapa ativa; as outras recebem opacity e filter: saturate baixos"],
            ["4. Sticky list", "Coluna fixa com position: sticky; marcador e imagem trocam por etapa com translateY e transição curta"],
            ["5. Staircase", "Grid com margin-left crescente por linha; entrada simples com fade e translate na rolagem"],
            ["6. Behind the scenes", "Vídeos curtos em loop (muted, autoplay, playsinline) e cursor personalizado no hover"],
            ["7. Tilted cards", "Título quebrado em letras (SplitText ou spans) com stagger; cards com rotate inicial que volta a 0 numa rolagem horizontal fixada"]
          ]
        },
        {
          type: "callout",
          title: "Cuidados que valem para todos",
          items: [
            "Seções fixadas (padrões 1, 4 e 7) precisam de uma versão sem fixar no celular, ou ficam longas demais.",
            "Respeite <code>prefers-reduced-motion</code> com as etapas visíveis de uma vez.",
            "Mostre telas, fotos ou vídeos reais nas etapas. Ícones genéricos derrubam o efeito."
          ]
        },
        {
          type: "prompt",
          title: "Prompt pronto para reaproveitar",
          label: "Seção Como funciona",
          text: `Crie a seção "Como funciona" do site de [marca], explicando estas etapas: [lista de etapas com uma frase cada].
Evite o formato genérico de 3 cards com ícone ou emoji. Use o padrão "[nome do padrão]":

[cole aqui o bloco "Como funciona" do padrão escolhido]

Requisitos:
1. Siga a identidade visual do site: [cores, fontes, tom].
2. Em cada etapa, use material real: [prints do produto, fotos ou vídeos].
3. No celular, troque animações fixadas na rolagem por uma lista simples de etapas.
4. Respeite prefers-reduced-motion com uma versão estática.`
        }
      ]
    },
    {
      id: "hero",
      num: "05",
      short: "Hero",
      title: "5 layouts e 7 aberturas com movimento",
      pages: "p. 38–44 e conteúdo novo",
      count: "19",
      desc: "Cinco layouts de primeira tela para portfólio e sete aberturas com movimento para qualquer tipo de site. Use um movimento só por página.",
      origin: {
        fields: [
          ["Segundo vídeo", "Reel do perfil kopp, 22/12/2026, 1 min 10 s: sete heros que não parecem feitos por IA. As fichas 6 a 12 vêm dele, com nomes da legenda e estrutura observada nos quadros."],
          ["Vídeo", "Reel do perfil louyi.ux no Instagram"],
          ["Duração", "11 segundos, só com música"],
          ["Tema", "5 heros de portfólio que sempre rendem entrevistas"],
          ["Coleta", "Nomes e descrições tirados da legenda do post; estrutura observada nos wireframes animados do vídeo"]
        ],
        note: "O vídeo abre com o título de 0:00 a 0:01, mostra os 5 layouts como wireframes cinza de 0:02 a 0:10 e fecha com a chamada para comentar de 0:10 a 0:11. A ordem do vídeo é diferente da legenda; aqui segue a ordem do vídeo."
      },
      cards: [
        {
          num: "01",
          title: "Swiss editorial (editorial suíço)",
          time: "0:02 a 0:03",
          print: "0:03",
          lead: "Grade rígida, linhas finas e tons neutros que passam uma imagem premium e intelectual.",
          stepsTitle: "Como é montado",
          steps: [
            "O cargo aparece grande e pesado no alto à esquerda (“ROLE TITLE”), com um texto curto alinhado à direita.",
            "Logo abaixo vem o rótulo “Selected Works” e uma linha fina separando as seções.",
            "Os projetos entram numa grade larga embaixo, todos alinhados às mesmas colunas."
          ],
          when: "Designers de produto, diretores de arte e consultores que querem parecer sóbrios e precisos.",
          tech: "CSS Grid de 12 colunas, bordas de 1px como divisórias e escala tipográfica rígida"
        },
        {
          num: "02",
          title: "Brutalist billboard (outdoor brutalista)",
          time: "0:03 a 0:05",
          print: "0:04",
          lead: "Noventa por cento da tela é só o seu nome, em letras gigantes.",
          stepsTitle: "Como é montado",
          steps: [
            "O nome completo ocupa a largura inteira da tela, em fonte condensada e pesada.",
            "Uma foto redonda fica sobreposta no meio do nome.",
            "Abaixo, uma linha curta de descrição e uma faixa de logos de clientes; os projetos começam logo embaixo."
          ],
          when: "Criativos com marca pessoal forte, que querem impacto imediato.",
          tech: "Fonte condensada com tamanho em vw (ex.: 18vw) para ocupar a largura; foto com position absolute sobre o nome"
        },
        {
          num: "03",
          title: "Bento box (caixa bento)",
          time: "0:05 a 0:07",
          print: "0:06",
          lead: "Cards modulares numa grade rígida que organizam tudo sem cansar o olho.",
          stepsTitle: "Como é montado",
          steps: [
            "Um card grande à esquerda traz o nome e uma frase de apresentação.",
            "Uma coluna do meio empilha quatro cards pequenos com imagens de projetos.",
            "À direita, um card alto com imagem e cards menores para currículo (resume) e contato (connect)."
          ],
          when: "Quem tem muita coisa para mostrar (projetos, links, currículo, redes) e quer tudo visível na primeira tela.",
          tech: "CSS Grid com grid-template-areas e cards de tamanhos diferentes"
        },
        {
          num: "04",
          title: "Floating node (nós flutuantes)",
          time: "0:07 a 0:08",
          print: "0:07",
          lead: "Tipografia enorme com etiquetas interativas flutuando, o que passa competência técnica na hora.",
          stepsTitle: "Como é montado",
          steps: [
            "O nome ocupa a largura da tela em letras enormes.",
            "Acima dele, etiquetas em formato de pílula (habilidades, ferramentas) flutuam e se movem levemente.",
            "A legenda indica modo escuro; no vídeo aparece só o wireframe claro. As etiquetas reagem ao mouse."
          ],
          when: "Desenvolvedores, designers de interação e perfis técnicos.",
          tech: "Etiquetas com position absolute e animação de flutuação; leve deslocamento ligado ao mouse"
        },
        {
          num: "05",
          title: "Architectural split (divisão arquitetônica)",
          time: "0:08 a 0:10",
          print: "0:09",
          lead: "Colunas assimétricas e espaçamento de planta baixa, que mostram domínio de espaço negativo sem precisar de animação.",
          stepsTitle: "Como é montado",
          steps: [
            "O cargo fica no alto à esquerda, com uma imagem de projeto logo abaixo.",
            "O nome fica sozinho no canto de baixo à direita, do lado oposto.",
            "O meio da tela fica vazio de propósito; o espaço em branco é o elemento de design."
          ],
          when: "Arquitetos, designers de interiores e marcas minimalistas.",
          tech: "Grid assimétrica (ex.: colunas 5 e 7) com elementos ancorados em cantos opostos"
        },
        {
          num: "06",
          title: "Interactive headline (título que troca o fundo)",
          time: "0:04 a 0:12 do segundo vídeo",
          simple: "Passe o mouse numa palavra do título e a foto de fundo mostra aquilo.",
          avoid: "Se você não tem uma foto boa para cada palavra.",
          stepsTitle: "Como é montado",
          steps: [
            "O título é uma frase completa que cita os públicos ou serviços, com essas palavras sublinhadas.",
            "Ao passar o mouse em uma delas, a foto de fundo troca com um fade e o resto da frase fica mais apagado.",
            "Cada palavra também é um link para a página daquele serviço."
          ],
          when: "Empresas que atendem dois a quatro públicos diferentes: escritórios, lojas, restaurantes.",
          tech: "Uma camada de imagem por palavra, com opacity trocada por :has() em hover e foco. No celular, as imagens trocam sozinhas ou ao toque",
          difficulty: "Média",
          links: [{ label: "Assistir no vídeo", url: "https://www.instagram.com/reel/DhRSC2dJZCf/", subtle: true }]
        },
        {
          num: "07",
          title: "Particle burst (explosão de partículas)",
          time: "0:12 a 0:19 do segundo vídeo",
          simple: "Pontinhos de luz explodem no centro e, quando se espalham, o título já está lá.",
          avoid: "Se o título demora mais de um segundo para aparecer ou se o site precisa ser muito leve.",
          stepsTitle: "Como é montado",
          steps: [
            "A tela abre escura, com partículas reunidas no centro.",
            "Elas se expandem em círculo e formam um desenho pontilhado.",
            "Título, frase de apoio e botão surgem no espaço que se abriu."
          ],
          when: "Software e tecnologia, no lançamento de um produto.",
          tech: "Canvas ou WebGL com poucas centenas de pontos; o título já está no HTML e só ganha um fade; versão parada para movimento reduzido",
          difficulty: "Alta",
          links: [{ label: "Site do exemplo", url: "https://antimetal.com" }, { label: "Assistir no vídeo", url: "https://www.instagram.com/reel/DhRSC2dJZCf/", subtle: true }]
        },
        {
          num: "08",
          title: "Ambient light (luz ambiente)",
          time: "0:19 a 0:28 do segundo vídeo",
          simple: "Sombras de folhas no fundo se mexem com o mouse, como se você segurasse a lâmpada.",
          avoid: "Se a sombra passa por trás do texto e atrapalha a leitura.",
          stepsTitle: "Como é montado",
          steps: [
            "O fundo tem uma cor quente e uma sombra desfocada de janela ou folhagem.",
            "Mover o mouse desloca a sombra no sentido contrário, bem devagar.",
            "O texto fica parado, grande e com bom contraste."
          ],
          when: "Marcas que querem passar calma: bem-estar, arquitetura, hotelaria, educação.",
          tech: "Imagem ou formas em CSS com filter: blur(), movidas com transform por variáveis CSS; no celular, um balanço lento com pausa",
          difficulty: "Média",
          links: [{ label: "Site do exemplo", url: "https://microsoft.ai" }, { label: "Assistir no vídeo", url: "https://www.instagram.com/reel/DhRSC2dJZCf/", subtle: true }]
        },
        {
          num: "09",
          title: "Liquid distortion (distorção líquida)",
          time: "0:28 a 0:37 do segundo vídeo",
          simple: "O mouse mexe no fundo como um dedo passando na água.",
          avoid: "Se a maior parte das visitas vem do celular ou se o prazo é curto.",
          stepsTitle: "Como é montado",
          steps: [
            "Uma cor forte ocupa a tela, com o nome da marca enorme.",
            "O movimento do mouse cria ondas que entortam o fundo e as letras.",
            "Quando o mouse para, a superfície se acalma e tudo volta ao lugar."
          ],
          when: "Marca ousada que quer ser lembrada pela abertura.",
          tech: "Simulação de fluido em WebGL (shader) aplicada sobre uma textura do título; o título real continua no HTML para leitores de tela",
          difficulty: "Muito alta",
          links: [{ label: "Assistir no vídeo", url: "https://www.instagram.com/reel/DhRSC2dJZCf/", subtle: true }]
        },
        {
          num: "10",
          title: "Stripe transition (troca em persiana)",
          time: "0:37 a 0:48 do segundo vídeo",
          simple: "A foto troca em faixas, como uma persiana abrindo, com um zoom leve.",
          avoid: "Em mais de cinco fotos ou trocando rápido demais para ler o nome.",
          stepsTitle: "Como é montado",
          steps: [
            "Uma foto ocupa a tela toda, com o nome do lugar em destaque e miniaturas no canto.",
            "Ao trocar, a foto nova entra em faixas horizontais que se abrem juntas.",
            "Cada foto se aproxima devagar, o que dá vida a uma imagem parada."
          ],
          when: "Turismo, hotelaria, imóveis e portfólio de arquitetura.",
          tech: "mask-image com repeating-linear-gradient animado por @property, mais transform: scale() na foto; botões de avançar e pausar",
          difficulty: "Média",
          links: [{ label: "Site do exemplo", url: "https://elementis.co" }, { label: "Assistir no vídeo", url: "https://www.instagram.com/reel/DhRSC2dJZCf/", subtle: true }]
        },
        {
          num: "11",
          title: "Scale-up reveal (foto que cresce)",
          time: "0:48 a 0:59 do segundo vídeo",
          simple: "Uma foto pequena no meio da tela cresce com a rolagem até ocupar tudo.",
          avoid: "Junto de outro efeito que também trava a rolagem na mesma página.",
          stepsTitle: "Como é montado",
          steps: [
            "A abertura é quase vazia: o nome grande no alto e uma foto pequena no centro.",
            "Ao rolar, a tela fica presa e a foto cresce até as bordas.",
            "A foto cheia vira a passagem para a próxima seção."
          ],
          when: "Estúdios, restaurantes e marcas com uma foto muito forte.",
          tech: "Seção alta com position: sticky; animation-timeline: view() ou ScrollTrigger; anime transform ou clip-path, nunca largura",
          difficulty: "Média",
          links: [{ label: "Assistir no vídeo", url: "https://www.instagram.com/reel/DhRSC2dJZCf/", subtle: true }]
        },
        {
          num: "12",
          title: "Curved reveal (abertura em curva)",
          time: "0:59 a 1:09 do segundo vídeo",
          simple: "A foto de fundo entra com a borda arredondada, como uma folha se desenrolando.",
          avoid: "Se a foto é pesada. A pessoa vê a tela vazia antes do efeito.",
          stepsTitle: "Como é montado",
          steps: [
            "A tela começa clara e quase vazia.",
            "A foto entra por um canto, com a borda em curva, até cobrir tudo.",
            "O título aparece quando a foto termina de entrar."
          ],
          when: "Primeira impressão marcante com pouco trabalho, em quase qualquer marca.",
          tech: "clip-path: circle() que cresce a partir de um canto, uma vez só no carregamento; imagem com fetchpriority=high",
          difficulty: "Baixa",
          links: [{ label: "Site do exemplo", url: "https://www.primeasialeather.com" }, { label: "Assistir no vídeo", url: "https://www.instagram.com/reel/DhRSC2dJZCf/", subtle: true }]
        },
        {
          "num": "Logo que sobe",
          "difficulty": "Média",
          "title": "Logo gigante que abre a página",
          "subtitle": "Visto em Telha Clarke",
          "simple": "O nome da marca ocupa a tela, as letras deslizam para o lugar e o conjunto sobe para revelar o site.",
          "steps": [
            "Tela lisa só com o nome, bem grande.",
            "As letras entram deslizando, uma depois da outra.",
            "O nome sobe para o topo e vira o cabeçalho.",
            "A primeira tela aparece por baixo."
          ],
          "when": "Marca com nome curto e letra bonita: estúdio, arquitetura, moda.",
          "avoid": "Nome comprido, ou quem precisa da informação na hora.",
          "tech": "Uma camada fixa por cima, com as letras em spans animados por transform. Ao terminar, sai do caminho e não repete na mesma visita.",
          "ask": "Crie uma abertura em que o nome [MARCA] aparece enorme no centro, as letras entram deslizando em sequência e depois o nome sobe e vira o cabeçalho, revelando a primeira tela. Dure no máximo 2 segundos, rode só na primeira visita e, com movimento reduzido, mostre a página já pronta.",
          "links": [
            {
              "label": "Ver o site",
              "url": "https://telhaclarke.com.au"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DggL9gwqxbW/"
            }
          ]
        },
        {
          "num": "Entrada curta",
          "difficulty": "Baixa",
          "title": "Entrada mínima com o logo",
          "subtitle": "Visto em ICOMAT",
          "simple": "Um símbolo pisca rápido, uma faixa passa e a primeira tela surge. Curto e elegante.",
          "steps": [
            "Fundo liso com o símbolo pequeno no meio.",
            "Uma faixa varre a tela uma vez.",
            "A primeira tela surge aos poucos."
          ],
          "when": "Quando você quer um toque de marca sem fazer ninguém esperar.",
          "avoid": "Repetir a entrada a cada página.",
          "tech": "CSS puro: duas camadas e @keyframes de opacity e transform. Total abaixo de 1,2 segundo.",
          "ask": "Crie uma entrada de no máximo 1,2 segundo: o símbolo [arquivo] aparece no centro, uma faixa varre a tela e a primeira tela surge. Só CSS, sem travar o clique e sem repetir na navegação interna.",
          "links": [
            {
              "label": "Ver o site",
              "url": "https://www.icomat.co.uk"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DggL9gwqxbW/"
            }
          ]
        },
        {
          "num": "Letreiro",
          "difficulty": "Média",
          "title": "Letras enormes depois do carregamento",
          "subtitle": "Visto em Better Off Studio",
          "simple": "O logo se enche enquanto carrega, a tela de carregamento sobe e aparecem letras gigantes.",
          "steps": [
            "O contorno do logo vai se enchendo.",
            "A tela de carregamento desliza para cima.",
            "A frase principal aparece do tamanho da tela."
          ],
          "when": "Agência, evento, marca com personalidade forte.",
          "avoid": "Encher uma barra falsa só para fazer suspense.",
          "tech": "O preenchimento usa clip-path. O título usa font-size com clamp() e vw para caber do celular ao computador.",
          "ask": "Crie uma abertura em que o logo se enche de cor, a tela sobe e revela um título gigante com a frase [FRASE]. O título precisa caber em 375 px sem rolagem lateral.",
          "links": [
            {
              "label": "Ver o site",
              "url": "https://betteroff.studio"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DggL9gwqxbW/"
            }
          ]
        },
        {
          "num": "Encolhe",
          "difficulty": "Média",
          "title": "Hero que encolhe ao rolar",
          "subtitle": "Visto em Lassie",
          "simple": "A primeira tela ocupa tudo e, quando a pessoa começa a rolar, ela diminui e vira um quadro com cantos redondos.",
          "steps": [
            "Foto ou vídeo em tela cheia com o título.",
            "Ao rolar, o bloco encolhe e ganha cantos.",
            "O conteúdo seguinte aparece em volta."
          ],
          "when": "Quando a foto de abertura é muito boa e a página continua logo abaixo.",
          "avoid": "Encolher tanto que o título fique ilegível.",
          "tech": "position: sticky e scale calculado pela rolagem (animation-timeline: scroll() onde houver suporte).",
          "ask": "Faça a primeira tela ocupar 100% e encolher para 88% com cantos de 24 px nos primeiros 60% de rolagem da altura da tela. Só transform e border-radius. Sem suporte ou com movimento reduzido, deixe fixa.",
          "links": [
            {
              "label": "Ver o site",
              "url": "https://www.lassie.ai"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DggL9gwqxbW/"
            }
          ]
        },
        {
          "num": "Cresce",
          "difficulty": "Média",
          "title": "Janela pequena que vira a primeira tela",
          "subtitle": "Visto em CoMinVi",
          "simple": "Depois do logo, um quadro pequeno no centro cresce até virar a foto de fundo inteira.",
          "steps": [
            "Logo pequeno no centro de um fundo escuro.",
            "Aparece uma janela com a imagem.",
            "A janela cresce até as bordas.",
            "Título e menu entram."
          ],
          "when": "Indústria, hotel, imóvel: marcas com imagem forte.",
          "avoid": "Imagem pequena ou borrada, que fica pior ao crescer.",
          "tech": "Animar clip-path: inset() da imagem em tela cheia, sem mexer em largura e altura.",
          "ask": "Crie uma abertura em que uma janela pequena no centro cresce até ocupar a tela usando clip-path, e só então entram título e menu. A imagem é [arquivo], com pelo menos 2400 px de largura.",
          "links": [
            {
              "label": "Ver o site",
              "url": "https://www.cominvi.com.mx"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DggL9gwqxbW/"
            }
          ]
        },
        {
          "num": "Forma viva",
          "difficulty": "Baixa",
          "title": "Vídeo dentro de uma forma",
          "subtitle": "Visto em Orchid",
          "simple": "Texto à esquerda e, à direita, um vídeo abstrato que se mexe dentro de um desenho suave.",
          "steps": [
            "Título e botão à esquerda.",
            "À direita, um vídeo curto em repetição, sem bordas duras.",
            "No celular, o vídeo vai para baixo do texto."
          ],
          "when": "Produto difícil de fotografar: serviço, aplicativo, consultoria.",
          "avoid": "Vídeo pesado ou com som.",
          "tech": "<video autoplay muted loop playsinline> com mask-image. Arquivo abaixo de 2 MB e uma imagem de capa.",
          "ask": "Monte um hero com texto à esquerda e um vídeo abstrato à direita, recortado com máscara suave. Vídeo mudo, em repetição, com imagem de capa, pausado quando o usuário pede menos movimento.",
          "links": [
            {
              "label": "Ver o site",
              "url": "https://orchid.ai"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DggL9gwqxbW/"
            }
          ]
        },
        {
          "num": "Círculo",
          "difficulty": "Média",
          "title": "Abertura em círculo",
          "subtitle": "Visto em United Carriers",
          "simple": "Um círculo se abre a partir do centro revelando a foto, e o texto entra de leve em seguida.",
          "steps": [
            "Tela escura com um ponto no centro.",
            "O círculo cresce e revela a imagem.",
            "O título sobe com um leve atraso.",
            "Uma fonte marcante completa o efeito."
          ],
          "when": "Transporte, viagem, tecnologia: qualquer marca com uma foto grande boa.",
          "avoid": "Somar outros efeitos de entrada ao mesmo tempo.",
          "tech": "clip-path: circle(0% at 50% 50%) até circle(75%).",
          "ask": "Revele a primeira tela com um círculo que cresce do centro (clip-path), depois suba o título linha por linha. Máximo de 1,5 segundo, sem repetir na mesma visita.",
          "links": [
            {
              "label": "Ver o site",
              "url": "https://unitedcarriers.com"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DggL9gwqxbW/"
            }
          ]
        }
      ],
      blocks: [
        {
          type: "table",
          title: "Como cada layout é feito por baixo",
          headers: ["Layout", "Técnica provável"],
          rows: [
            ["1. Swiss editorial", "CSS Grid de 12 colunas, bordas de 1px como divisórias e escala tipográfica rígida"],
            ["2. Brutalist billboard", "Fonte condensada com tamanho em vw (ex.: 18vw) para ocupar a largura; foto com position absolute sobre o nome"],
            ["3. Bento box", "CSS Grid com grid-template-areas e cards de tamanhos diferentes"],
            ["4. Floating node", "Etiquetas com position absolute e animação de flutuação; leve deslocamento ligado ao mouse"],
            ["5. Architectural split", "Grid assimétrica (ex.: colunas 5 e 7) com elementos ancorados em cantos opostos"],
            ["6. Interactive headline", "Uma imagem por palavra, trocada com opacity em hover e foco"],
            ["7. Particle burst", "Canvas ou WebGL com poucas centenas de pontos"],
            ["8. Ambient light", "Sombra desfocada movida com transform conforme o mouse"],
            ["9. Liquid distortion", "Simulação de fluido em WebGL"],
            ["10. Stripe transition", "mask-image em faixas, mais zoom leve na foto"],
            ["11. Scale-up reveal", "position: sticky com animação ligada à rolagem"],
            ["12. Curved reveal", "clip-path: circle() que cresce de um canto"]
          ]
        },
        {
          type: "callout",
          title: "Cuidados que valem para todos",
          items: [
            "Teste no celular: nomes gigantes e grades assimétricas precisam de uma versão empilhada.",
            "Coloque o cargo e uma frase clara de proposta na primeira tela, mesmo nos layouts mais visuais.",
            "Troque os placeholders por projetos reais. A força do layout depende do conteúdo.",
            "Nas aberturas com movimento, o título precisa estar legível em até um segundo. O efeito vem junto, não antes.",
            "Efeito de mouse não existe no celular. Defina o que aparece lá antes de começar."
          ]
        },
        {
          type: "prompt",
          title: "Prompt pronto para reaproveitar",
          label: "Hero de portfólio",
          text: `Crie o hero do portfólio de [nome], [cargo]. Evite o formato genérico "Oi, eu sou designer".
Use o layout "[nome do layout]":

[cole aqui o bloco "Como é montado" do layout escolhido]

Conteúdo:
1. Nome: [nome]. Cargo: [cargo]. Frase de proposta: [uma frase].
2. Projetos em destaque: [lista com imagens].
3. Links: [currículo, contato, redes].

Requisitos: identidade visual [cores, fontes]; versão empilhada no celular; sem animação pesada no carregamento.`
        }
      ]
    },
    {
      id: "footer",
      num: "06",
      short: "Seções de footer",
      title: "Seções de footer (8 tratamentos de imagem)",
      pages: "p. 45–51",
      count: "8",
      desc: "Oito formas de transformar o rodapé em uma parte marcante da página. Todos seguem a mesma ideia: um footer normal de links, com uma imagem grande e estilizada na base, cada uma com um tratamento visual diferente.",
      origin: {
        fields: [
          ["Vídeo", "Reel de charles.unemployed, 19/12/2026, 26 s"],
          ["Título do vídeo", "8 high craft footers to add to your project"],
          ["Crédito no vídeo", "Yasir Noori"],
          ["Como li o vídeo", "Legenda e quadros. Os trechos são aproximados. As marcas mostradas (Herald, Sirocco e outras) são nomes fictícios de demonstração."]
        ],
        note: "Ideia central: a maioria dos footers é só uma linha de links, mas ele pode ser a melhor parte da página. Em todos os oito exemplos, a imagem de base é a mesma (um cavalo com cavaleiro) e muda só o tratamento. Isso mostra que o efeito vem do tratamento da imagem, não de uma ilustração diferente."
      },
      cards: [
        {
          num: "01",
          title: "Sky swap",
          time: "cerca de 0 s a 3,5 s",
          difficulty: "Média",
          appears: "O rodapé da marca Herald com o céu e o mar em azul vivo atrás da figura.",
          howText: "A imagem é recortada em duas camadas (figura e fundo). O fundo troca por um céu diferente, e a figura recebe a mesma correção de cor para não parecer colada.",
          when: "Marca que quer ar de aventura, viagem ou liberdade.",
          climate: "aventura"
        },
        {
          num: "02",
          title: "High key",
          time: "cerca de 4 s a 7 s",
          difficulty: "Baixa",
          appears: "O rodapé Sirocco com a imagem muito clara, tons de creme e branco, com poeira no ar.",
          howText: "Exposição alta, contraste baixo e uma camada de partículas ou grão por cima. Combina com fundo claro de página.",
          when: "Marcas calmas, premium ou de bem-estar, em páginas de fundo claro.",
          climate: "calmo, premium"
        },
        {
          num: "03",
          title: "Speed lines",
          time: "cerca de 7 s a 10 s",
          difficulty: "Baixa",
          appears: "O rodapé Outrider com linhas azuis que partem do centro, como em quadrinhos de movimento.",
          howText: "SVG ou gradiente cônico repetido desenhando raios atrás da figura. Pode girar devagar com CSS.",
          when: "Esporte, logística, tecnologia rápida, qualquer marca de movimento.",
          climate: "movimento"
        },
        {
          num: "04",
          title: "Golden hour",
          time: "cerca de 10 s a 13 s",
          difficulty: "Média",
          appears: "O rodapé Daydream, com luz dourada, colina verde e nuvens suaves.",
          howText: "Gradação de cor quente (tons dourados nas luzes, verde nas sombras), com nuvens em camadas de velocidades diferentes.",
          when: "Marcas leves, infantis, criativas ou de sonho.",
          climate: "leve, sonho"
        },
        {
          num: "05",
          title: "Duotone",
          time: "cerca de 13 s a 16 s",
          difficulty: "Baixa",
          appears: "O rodapé Parley, inteiro em duas cores (azul e branco).",
          howText: "A imagem vira escala de cinza e é mapeada para duas cores da marca (em CSS com mix-blend-mode ou um filtro SVG feColorMatrix).",
          when: "Quando a marca tem uma cor forte e você quer que a imagem pertença à identidade. É o tratamento mais fácil de reproduzir.",
          climate: "identidade forte"
        },
        {
          num: "06",
          title: "Oil painting",
          time: "cerca de 16 s a 19 s",
          difficulty: "Média",
          appears: "O rodapé Ponte, com uma paisagem italiana em textura de pintura a óleo.",
          howText: "A imagem é gerada ou tratada com um estilo de pintura (pinceladas visíveis). No navegador, só se usa o arquivo final.",
          when: "Gastronomia, vinho, arte, turismo cultural.",
          climate: "artístico"
        },
        {
          num: "07",
          title: "Starfield",
          time: "cerca de 19 s a 22 s",
          difficulty: "Baixa",
          appears: "O rodapé Vesper, com uma estátua flutuando num céu de estrelas.",
          howText: "Fundo escuro com pontos de luz. Pode ser um canvas com estrelas que cintilam ou um fundo estático.",
          when: "Tecnologia, música, produtos noturnos, marcas misteriosas.",
          climate: "noturno, tech"
        },
        {
          num: "08",
          title: "Hatching",
          time: "cerca de 22 s a 25,5 s",
          difficulty: "Alta",
          appears: "O rodapé Aboard, com uma duna azul desenhada em linhas cruzadas, como uma gravura.",
          howText: "A imagem é convertida em hachuras (linhas), em ferramentas de ilustração ou em shader. O resultado é um arquivo SVG ou PNG.",
          when: "Marcas editoriais, de design, arquitetura ou papelaria.",
          climate: "editorial"
        }
      ],
      blocks: [
        {
          type: "table",
          title: "Resumo para escolher",
          headers: ["Tratamento", "Clima", "Dificuldade de fazer"],
          rows: [
            ["Sky swap", "aventura", "Média"],
            ["High key", "calmo, premium", "Baixa"],
            ["Speed lines", "movimento", "Baixa"],
            ["Golden hour", "leve, sonho", "Média"],
            ["Duotone", "identidade forte", "Baixa"],
            ["Oil painting", "artístico", "Média (precisa de imagem tratada)"],
            ["Starfield", "noturno, tech", "Baixa"],
            ["Hatching", "editorial", "Alta (precisa de ilustração)"]
          ]
        },
        {
          type: "callout",
          title: "Cuidados",
          items: [
            "A imagem grande do rodapé pesa. Use WebP ou AVIF e carregue só quando chegar perto (lazy loading).",
            "Os links e o contato têm que continuar legíveis por cima da imagem. Teste o contraste.",
            "Rodapé é o último contato da página: mantenha os links essenciais e a chamada final visíveis.",
            "Use imagens que você tenha direito de usar. Imagens de banco ou geradas precisam de licença clara."
          ]
        },
        {
          type: "prompt",
          title: "Prompt pronto para reaproveitar",
          label: "Footer",
          text: `Crie o footer do site [marca] com este conteúdo: [links, contato, redes, texto de chamada].
Na base do footer, coloque uma imagem grande de [descrição da imagem] com o tratamento "[Sky swap | High key | Speed lines | Golden hour | Duotone | Oil painting | Starfield | Hatching]".
Regras:
1. Os links ficam legíveis, com contraste mínimo de 4,5:1 sobre a imagem.
2. A imagem é WebP, com lazy loading e largura e altura definidas.
3. Funciona em celular: a imagem encolhe sem cortar a figura principal.
4. Cores vêm dos tokens da marca: [lista].
5. Entregue o HTML e CSS do footer e diga onde trocar a imagem.`
        }
      ]
    },
    {
      id: "imagem",
      num: "07",
      short: "Seções de imagem",
      title: "Seções de imagem (7 padrões)",
      pages: "p. 52–57",
      count: "7",
      desc: "Sete formas de apresentar imagens num site, mostradas em páginas reais. A ideia é que a foto deixe de ser um bloco parado e passe a conduzir a rolagem.",
      origin: {
        fields: [
          ["Vídeo", "Reel do kopp, 19/12/2026, 1 min 16 s"],
          ["Título do vídeo", "7 image sections that don’t feel like AI slop"],
          ["Como li o vídeo", "Legenda e quadros do vídeo. Os trechos são aproximados, medidos de 3 em 3 segundos."],
          ["Fora do documento", "O criador manda uma lista de links a quem comenta IMAGE. Não coletei."]
        ],
        note: "O “Como funciona” é explicação técnica de conhecimento geral. O vídeo mostra o efeito, não o código."
      },
      cards: [
        {
          num: "01",
          title: "Floating gallery",
          time: "cerca de 9 s a 17 s",
          difficulty: "Média",
          appears: "Uma seção de chamada com um texto no centro. Conforme você rola, as fotos seguem um caminho circular e se posicionam em volta do conteúdo.",
          steps: [
            "As fotos ficam em posições absolutas ao redor do centro.",
            "O progresso da rolagem move cada foto ao longo de um arco, com pequenas diferenças de atraso entre elas.",
            "No fim do trajeto, cada uma para numa posição fixa, formando uma composição."
          ],
          when: "Chamada para ação com 5 a 8 fotos, marcas de natureza, viagem, comunidade ou produto com vários ângulos.",
          tech: "Posições em arco ligadas à rolagem · GSAP ScrollTrigger"
        },
        {
          num: "02",
          title: "Zoom reveal",
          time: "cerca de 19 s a 27 s",
          difficulty: "Baixa",
          appears: "Um vídeo começa dentro de um quadro, entre blocos de conteúdo, e vai crescendo até preencher a tela toda.",
          steps: [
            "O vídeo fica dentro de um contêiner com tamanho inicial reduzido.",
            "O progresso da rolagem escala o contêiner até 100% da largura e altura da tela.",
            "A seção seguinte entra por baixo quando o vídeo termina de crescer."
          ],
          when: "Transição entre seções, quando você tem um vídeo curto de qualidade. Boa para trocar de assunto sem cortar.",
          tech: "Escala do contêiner até 100% · GSAP, Framer Motion ou CSS scroll timeline"
        },
        {
          num: "03",
          title: "Exploding grid",
          time: "cerca de 27 s a 35 s",
          difficulty: "Alta",
          appears: "Uma grade de fotos. A imagem do centro cresce enquanto as demais são empurradas para fora, até a do centro ocupar a tela.",
          steps: [
            "Grade com posição inicial calculada em relação ao centro.",
            "Cada foto ao redor ganha um deslocamento para fora, proporcional à distância do centro, ligado ao progresso da rolagem.",
            "A imagem central escala até preencher a tela."
          ],
          when: "Abrir um portfólio, uma campanha ou uma equipe. Funciona bem com fotos de pessoas.",
          tech: "Deslocamento radial por distância do centro · GSAP"
        },
        {
          num: "04",
          title: "Edge to edge",
          time: "cerca de 36 s a 45 s",
          difficulty: "Baixa",
          appears: "A animação mais sutil da lista. A foto aparece pequena, sob o título, e vai ganhando largura até tocar as duas bordas da tela.",
          steps: [
            "A imagem começa com margens laterais.",
            "A rolagem reduz essas margens até zero, ou aumenta a escala horizontal com clip-path: inset().",
            "O texto ao redor continua em fluxo normal."
          ],
          when: "Sites premium e editoriais, hotelaria, arquitetura. Um detalhe pequeno que muda a sensação da página.",
          tech: "Margens laterais indo a zero, clip-path · GSAP ou CSS"
        },
        {
          num: "05",
          title: "Diagonal carousel",
          time: "cerca de 46 s a 54 s",
          difficulty: "Média",
          appears: "As imagens passam na diagonal, de um canto a outro, em vez de correr na horizontal. Quebra o ritmo previsível da página.",
          steps: [
            "Uma faixa de imagens é rotacionada ou deslocada em X e Y ao mesmo tempo.",
            "O progresso da rolagem avança a faixa ao longo da diagonal.",
            "Normalmente o carrossel fica preso na tela durante o movimento."
          ],
          when: "Mostrar projetos, imóveis ou produtos. Boa alternativa ao carrossel horizontal quando todo site da concorrência usa o mesmo.",
          tech: "Faixa rotacionada, X e Y juntos · GSAP"
        },
        {
          num: "06",
          title: "Photo orbit",
          time: "cerca de 55 s a 65 s",
          difficulty: "Alta",
          appears: "Num portfólio escuro, prévias de projetos giram em órbita ao redor do texto. Ao continuar rolando, elas saem pelo mesmo caminho circular.",
          steps: [
            "Cada imagem tem um ângulo inicial numa elipse em volta do texto.",
            "O progresso da rolagem incrementa o ângulo, o que move a imagem pela elipse.",
            "Na saída, a escala e a opacidade caem enquanto o ângulo segue avançando."
          ],
          when: "Apresentação de portfólio criativo, estúdios, apps com várias telas.",
          tech: "Ângulo em elipse por imagem · GSAP"
        },
        {
          num: "07",
          title: "Image trio",
          time: "cerca de 66 s a 75 s",
          difficulty: "Média",
          appears: "Três imagens lado a lado (um site de imóveis de luxo). As imagens e os contêineres escalam em velocidades um pouco diferentes, o que gera profundidade.",
          steps: [
            "Cada imagem fica dentro de um contêiner com overflow: hidden.",
            "Contêiner e imagem recebem fatores de escala distintos ligados ao mesmo progresso.",
            "As três colunas usam fatores levemente diferentes, para não se moverem juntas."
          ],
          when: "Galeria de imóveis, hotéis, produtos de luxo. Precisa de fotos de alta qualidade, senão o efeito expõe o defeito.",
          tech: "Escalas diferentes por camada · GSAP ou Framer Motion"
        }
      ],
      blocks: [
        {
          type: "table",
          title: "Como cada padrão é feito por baixo",
          headers: ["Padrão", "Técnica provável", "Biblioteca comum", "Dificuldade"],
          rows: [
            ["Floating gallery", "posições em arco ligadas à rolagem", "GSAP ScrollTrigger", "Média"],
            ["Zoom reveal", "escala do contêiner até 100%", "GSAP, Framer Motion ou CSS scroll timeline", "Baixa"],
            ["Exploding grid", "deslocamento radial por distância do centro", "GSAP", "Alta"],
            ["Edge to edge", "margens laterais indo a zero, clip-path", "GSAP ou CSS", "Baixa"],
            ["Diagonal carousel", "faixa rotacionada, X e Y juntos", "GSAP", "Média"],
            ["Photo orbit", "ângulo em elipse por imagem", "GSAP", "Alta"],
            ["Image trio", "escalas diferentes por camada", "GSAP ou Framer Motion", "Média"]
          ]
        },
        {
          type: "callout",
          title: "Cuidados",
          items: [
            "Otimize as imagens (WebP ou AVIF, <code>srcset</code>) e defina largura e altura para não pular a página.",
            "Vídeo no Zoom reveal precisa de um quadro de reserva e deve começar mudo.",
            "Efeitos radiais (Exploding grid, Photo orbit) são os mais pesados. Teste num celular de entrada.",
            "Garanta que o conteúdo continue legível sem animação (<code>prefers-reduced-motion</code>).",
            "Use imagens reais da marca. A animação não salva uma foto de banco genérica."
          ]
        },
        {
          type: "prompt",
          title: "Prompt pronto para reaproveitar",
          label: "Seção de imagem",
          text: `Crie a seção de imagens "[nome]" usando o padrão "[Floating gallery | Zoom reveal | Exploding grid | Edge to edge | Diagonal carousel | Photo orbit | Image trio]".
Imagens: [lista de arquivos ou descrição de cada foto].
Texto da seção: [título e frase de apoio].
Regras:
1. GSAP com ScrollTrigger, usando scrub.
2. Anime apenas transform e opacity.
3. As imagens têm largura e altura definidas e carregam em WebP.
4. Respeite prefers-reduced-motion: mostre o estado final.
5. No celular, simplifique a trajetória e reduza o número de imagens animadas.
6. Comente no código onde ajustar a velocidade e o ponto de início.`
        }
      ]
    },
    {
      id: "scroll",
      num: "08",
      short: "Animações de scroll",
      title: "Animações de scroll (7 padrões)",
      pages: "p. 58–63",
      count: "7",
      desc: "Sete animações ligadas à rolagem da página, mostradas em sites reais. Servem para dar profundidade e ritmo a uma landing page sem cair no visual genérico de IA.",
      origin: {
        fields: [
          ["Vídeo", "Reel do kopp, 20/12/2026, 1 min 16 s"],
          ["Título do vídeo", "7 scroll animations that don’t feel like AI slop"],
          ["Como li o vídeo", "Legenda e quadros do vídeo. Os trechos abaixo são aproximados, medidos de 3 em 3 segundos."],
          ["Fora do documento", "O criador oferece um workflow completo por mensagem a quem comenta GUIDE. Não coletei."]
        ],
        note: "A parte de “Como funciona” de cada item é explicação técnica baseada em conhecimento geral de desenvolvimento web. O vídeo mostra o efeito, não o código."
      },
      cards: [
        {
          num: "01",
          title: "Pinned carousel",
          time: "cerca de 9 s a 17 s",
          difficulty: "Média",
          appears: "Um site escuro de arquitetura e interiores. A seção fica presa na tela, as imagens andam na horizontal conforme você rola, e a lista de serviços à esquerda (Architecture, Interior, Procurement, Consulting) destaca o item que corresponde à imagem atual.",
          steps: [
            "A seção ganha uma altura grande (por exemplo 300% da tela) e o conteúdo fica fixo na tela com position: sticky.",
            "O progresso da rolagem dentro da seção vira um número de 0 a 1.",
            "Esse número desloca a faixa de imagens na horizontal (translateX).",
            "O mesmo número decide qual item da lista está ativo."
          ],
          when: "Serviços, categorias ou etapas, de 3 a 5 itens. Funciona bem quando cada item tem uma imagem forte.",
          tech: "sticky + translateX ligado à rolagem · GSAP ScrollTrigger"
        },
        {
          num: "02",
          title: "Flyover",
          time: "cerca de 17 s a 26 s",
          difficulty: "Alta",
          appears: "Um site de logística. Começa com um vídeo aéreo de um navio de contêineres, a câmera se afasta entre nuvens e, ao rolar, um avião cruza a tela e revela a próxima seção, clara.",
          steps: [
            "Seção presa na tela, com vídeo ou imagem de fundo que reduz o zoom conforme o progresso.",
            "Camada de nuvens com movimento mais rápido que o fundo, para dar profundidade.",
            "O avião é um elemento separado que entra de fora da tela e atravessa até cobrir a cena.",
            "A próxima seção aparece pelo recorte que o avião deixa."
          ],
          when: "Transição entre a primeira dobra e o resto da página, em marcas de transporte, viagem, aviação ou tecnologia. Precisa de um objeto que “viaja” para fazer sentido.",
          tech: "sticky, vídeo com zoom, elemento que atravessa · GSAP ScrollTrigger"
        },
        {
          num: "03",
          title: "Expanding card",
          time: "cerca de 26 s a 35 s",
          difficulty: "Média",
          appears: "Um retângulo pequeno sobre um fundo azul cheio. Ao rolar, ele cresce até ocupar a tela inteira como uma chamada para ação, e só depois a página continua.",
          steps: [
            "Seção presa na tela com um elemento central pequeno.",
            "Largura, altura e raio das bordas animam do tamanho inicial até 100% da tela e raio zero (ou se usa clip-path: inset()).",
            "O conteúdo da chamada aparece quando o retângulo termina de crescer."
          ],
          when: "Chamada final antes do rodapé, ou para separar duas partes da página com cores diferentes.",
          tech: "clip-path ou width e height animados · GSAP ou CSS scroll timeline"
        },
        {
          num: "04",
          title: "Stepped transition",
          time: "cerca de 36 s a 44 s",
          difficulty: "Média",
          appears: "Uma foto industrial fica presa enquanto o texto (“Sustainability”) é destacado palavra por palavra. No fim, uma escada branca sobe e leva para a seção seguinte.",
          steps: [
            "Imagem presa na tela; o texto tem as linhas com opacidade baixa que sobe uma a uma pelo progresso da rolagem.",
            "A escada é uma pilha de blocos que sobem em sequência (stagger), formando degraus.",
            "Quando os blocos cobrem a tela, a próxima seção aparece."
          ],
          when: "Manifesto, valores, sustentabilidade, qualquer trecho de texto que precise ser lido com calma.",
          tech: "blocos em stagger, opacidade por linha · GSAP"
        },
        {
          num: "05",
          title: "Parallax hero",
          time: "cerca de 45 s a 53 s",
          difficulty: "Baixa",
          appears: "Uma foto de uma casa com vidro e o título “Fluid Glass”. Texto e imagem se movem em velocidades diferentes, o que cria sensação de profundidade.",
          steps: [
            "A imagem de fundo se desloca devagar (por exemplo metade da velocidade da rolagem).",
            "O texto acompanha a rolagem normal, ou até mais rápido.",
            "O ganho vem só dessa diferença de velocidade. Usa transform e não top, para ficar fluido."
          ],
          when: "Hero de estudo de caso ou de portfólio. É o efeito mais simples da lista e o mais seguro.",
          tech: "velocidades diferentes por camada · GSAP, Framer Motion ou CSS"
        },
        {
          num: "06",
          title: "Traveling photo",
          time: "cerca de 54 s a 62 s",
          difficulty: "Alta",
          appears: "Uma galeria de fotos espalhadas em volta do texto. Ao rolar, uma delas se separa das outras e viaja até a seção seguinte, onde passa a ilustrar os recursos.",
          steps: [
            "Uma camada fixa guarda as fotos. As outras somem (fade e escala) enquanto a escolhida é a única que continua.",
            "A foto escolhida interpola posição e tamanho entre o layout da galeria e o layout da seção seguinte (a lógica de um FLIP controlado pela rolagem).",
            "A seção de recursos entra com a foto já no lugar."
          ],
          when: "Passar de uma prova visual (galeria) para uma explicação (recursos), mantendo o olhar do visitante em um único objeto.",
          tech: "interpolação de posição entre dois layouts · GSAP com Flip"
        },
        {
          num: "07",
          title: "Media scale",
          time: "cerca de 63 s a 72 s",
          difficulty: "Média",
          appears: "Uma foto aérea de uma estrada dentro de um quadro. O quadro cresce até a tela inteira, a foto por dentro se move de forma independente e aparece um número enorme no centro (“117,400,000 meters of elevating per year”).",
          steps: [
            "O contêiner (com overflow: hidden) escala de pequeno para tela cheia.",
            "A imagem dentro escala em outra velocidade, o que gera o efeito de paralaxe sutil.",
            "O número entra quando o contêiner termina de crescer, de preferência com contagem animada."
          ],
          when: "Prova social e números de impacto. Ótimo logo depois do hero.",
          tech: "escala independente de contêiner e imagem · GSAP ou Framer Motion"
        }
      ],
      blocks: [
        {
          type: "table",
          title: "Como cada padrão é feito por baixo",
          headers: ["Padrão", "Técnica provável", "Biblioteca comum", "Dificuldade"],
          rows: [
            ["Pinned carousel", "sticky + translateX ligado à rolagem", "GSAP ScrollTrigger", "Média"],
            ["Flyover", "sticky, vídeo com zoom, elemento que atravessa", "GSAP ScrollTrigger", "Alta"],
            ["Expanding card", "clip-path ou width e height animados", "GSAP ou CSS scroll timeline", "Média"],
            ["Stepped transition", "blocos em stagger, opacidade por linha", "GSAP", "Média"],
            ["Parallax hero", "velocidades diferentes por camada", "GSAP, Framer Motion ou CSS", "Baixa"],
            ["Traveling photo", "interpolação de posição entre dois layouts", "GSAP com Flip", "Alta"],
            ["Media scale", "escala independente de contêiner e imagem", "GSAP ou Framer Motion", "Média"]
          ]
        },
        {
          type: "callout",
          title: "Cuidados",
          items: [
            "Mantenha cada seção presa por no máximo 200% a 300% da altura da tela. Mais que isso cansa.",
            "Respeite <code>prefers-reduced-motion</code>: sem animação de rolagem, mostre o estado final.",
            "Anime só <code>transform</code> e <code>opacity</code>. Evite animar <code>top</code>, <code>left</code>, <code>width</code> e <code>height</code> em seções pesadas.",
            "Teste no celular. Seções presas costumam quebrar com a barra de endereço que aparece e some.",
            "Vídeos de fundo precisam de versão leve (WebM ou MP4 comprimido) e imagem de reserva."
          ]
        },
        {
          type: "prompt",
          title: "Prompt pronto para reaproveitar",
          label: "Animação de scroll",
          text: `Crie a seção [nome da seção] usando o padrão "[Pinned carousel | Expanding card | Media scale | outro]".
Conteúdo: [textos e imagens reais da seção].
Regras:
1. Use GSAP com ScrollTrigger (ou CSS scroll-driven animations, se preferir menos JavaScript).
2. A seção fica presa por no máximo 250% da altura da tela.
3. Anime apenas transform e opacity.
4. Respeite prefers-reduced-motion: mostre o estado final sem animar.
5. No celular, simplifique: sem pin se travar, e mantenha o conteúdo legível.
6. Entregue o código da seção e uma linha dizendo como ajustar a duração da rolagem.`
        }
      ]
    },
    {
      id: "transicoes",
      num: "09",
      short: "Transições de página (Threads)",
      title: "7 transições de página que fazem o site parecer um app",
      pages: "p. 64–73",
      count: "7",
      desc: "Sete formas de trocar de página sem o “pisca” do navegador, para o site parecer uma superfície contínua.",
      origin: {
        fields: [
          ["Post", "Post do perfil kopp no Threads"],
          ["Formato", "Carrossel com 7 vídeos curtos (3 a 5 segundos cada), um por transição"],
          ["Tema", "Transições de página que fazem o site parecer um app"],
          ["Coleta", "Nomes tirados do texto do post; sites de exemplo e funcionamento observados quadro a quadro em cada vídeo"]
        ],
        note: "Num comentário, o autor indica o Details MCP, um servidor MCP de design para pedir transições nesse nível à IA."
      },
      cards: [
        {
          num: "01",
          title: "Blue scribble (rabisco azul)",
          time: "vídeo 1 de 7",
          site: "extrafazant.nl",
          lead: "Um traço grosso de pincel azul é desenhado por cima da página até cobrir tudo e, ao sair, revela a página nova.",
          steps: [
            "Ao clicar num link, um traço azul largo e curvo entra pela tela, como um rabisco feito à mão.",
            "O traço vai se enrolando até a tela ficar inteira azul.",
            "A página nova carrega por trás e o traço se desenrola para fora, revelando o conteúdo novo (“Wij zijn makers”)."
          ],
          when: "Marcas criativas com uma cor forte de identidade. O traço vira parte da marca.",
          tech: "Path SVG grosso animado com stroke-dashoffset para entrar e sair; troca de rota enquanto a tela está coberta"
        },
        {
          num: "02",
          title: "Gradient sweep (varredura em degradê)",
          time: "vídeo 2 de 7",
          site: "icomat.co.uk",
          lead: "A página se apaga num degradê claro, passa por um degradê escuro e a página nova acende por cima.",
          steps: [
            "A imagem da página atual vai ficando lavada até virar uma tela quase branca.",
            "Um degradê escuro varre a tela a partir de um canto até tudo ficar preto.",
            "A página nova aparece aos poucos a partir do preto, com a foto e o título já no lugar."
          ],
          when: "Sites de indústria, tecnologia e engenharia com fotos grandes. É uma transição sóbria e cinematográfica.",
          tech: "Camada por cima com gradientes animados (opacity e posição); fade da página nova"
        },
        {
          num: "03",
          title: "Color stack (pilha de cores)",
          time: "vídeo 3 de 7",
          site: "mindmarket.com",
          lead: "Cada página tem uma cor de fundo própria, e a nova sobe de baixo como um bloco de cor por cima da anterior.",
          steps: [
            "Cada página tem uma cor (amarelo, laranja, verde) e uma ilustração.",
            "Ao trocar de página, um bloco da cor da página nova sobe da borda de baixo e cobre a atual, que encolhe um pouco por trás.",
            "Com a tela coberta, o título novo aparece e a ilustração entra por último, com um pulinho."
          ],
          when: "Marcas coloridas e ilustradas, com tom leve. A cor de cada página ajuda o visitante a saber onde está.",
          tech: "Painel da cor da página nova com translateY de 100% a 0; página antiga com scale levemente menor"
        },
        {
          num: "04",
          title: "Diagonal wipe (cortina diagonal)",
          time: "vídeo 4 de 7",
          site: "estrela.studio",
          lead: "A página nova entra varrendo a tela em diagonal, como uma cortina inclinada.",
          steps: [
            "A página atual (clara) escurece levemente.",
            "A página nova (escura, “All Work”) entra pelo canto de cima com a borda inclinada e desce cobrindo a tela.",
            "O conteúdo da página nova termina de aparecer com um fade suave."
          ],
          when: "Estúdios e portfólios que alternam páginas claras e escuras. O corte diagonal dá movimento sem exagero.",
          tech: "clip-path com polygon inclinado animado sobre a página nova"
        },
        {
          num: "05",
          title: "Bending images (imagens que se curvam)",
          time: "vídeo 5 de 7",
          site: "segerman.dev",
          lead: "Um painel branco cobre a página e uma faixa de imagens entra curvada, como se estivesse num cilindro, e depois se endireita.",
          steps: [
            "Um painel branco sobe de baixo e cobre a página atual.",
            "Uma faixa horizontal com as imagens dos projetos entra pela direita, curvada nas pontas.",
            "Conforme a faixa chega ao centro, as imagens perdem a curva e ficam retas, e o título (“Zulik”) aparece em cima."
          ],
          when: "Portfólios de desenvolvedores criativos e estúdios que querem um momento 3D sem pesar a página.",
          tech: "WebGL (Three.js ou OGL) com plano curvado por shader, ou CSS 3D com rotateY; curvatura ligada à velocidade"
        },
        {
          num: "06",
          title: "Expanding box (caixa que expande)",
          time: "vídeo 6 de 7",
          site: "coffee-tech.com",
          lead: "A página nova aparece numa caixa pequena no meio da tela, que cresce até ocupar tudo.",
          steps: [
            "Ao clicar, uma caixa escura pequena surge no centro da página atual, já com o conteúdo da página nova dentro.",
            "A caixa cresce rapidamente até as bordas da tela, empurrando a página antiga para fora de vista.",
            "Na página nova, um texto grande corre em faixa (“Technology / Technology”), reforçando o movimento."
          ],
          when: "Sites de produto e tecnologia. Funciona bem quando o link clicado é um card ou uma imagem, porque a caixa parece sair dele.",
          tech: "Animação de layout (FLIP) do card clicado até a tela cheia, ou clip-path inset de pequeno a zero"
        },
        {
          num: "07",
          title: "Logo cover (cobertura com logo)",
          time: "vídeo 7 de 7",
          site: "dapper.agency",
          lead: "Uma tela escura com o logo no centro cobre a página durante a troca e depois sobe, revelando a página nova.",
          steps: [
            "Ao clicar, uma camada escura cobre a página inteira.",
            "O logo da marca aparece no centro e faz uma animação curta (gira e cresce).",
            "A camada escura sobe como uma cortina e a página nova aparece por baixo."
          ],
          when: "Agências e marcas que querem reforçar o logo a cada navegação. Mantenha curta, porque se repete em toda troca de página.",
          tech: "Camada fixa com o logo (SVG ou Lottie); translateY para revelar a página nova"
        }
      ],
      blocks: [
        {
          type: "table",
          title: "Como cada transição é feita por baixo",
          note: "Em todas, a troca de rota acontece por baixo da animação. Bibliotecas comuns: Barba.js, Swup, View Transitions API do navegador ou o roteador do Next.js com Framer Motion.",
          headers: ["Transição", "Técnica provável"],
          rows: [
            ["1. Blue scribble", "Path SVG grosso animado com stroke-dashoffset para entrar e sair; troca de rota enquanto a tela está coberta"],
            ["2. Gradient sweep", "Camada por cima com gradientes animados (opacity e posição); fade da página nova"],
            ["3. Color stack", "Painel da cor da página nova com translateY de 100% a 0; página antiga com scale levemente menor"],
            ["4. Diagonal wipe", "clip-path com polygon inclinado animado sobre a página nova"],
            ["5. Bending images", "WebGL (Three.js ou OGL) com plano curvado por shader, ou CSS 3D com rotateY; curvatura ligada à velocidade"],
            ["6. Expanding box", "Animação de layout (FLIP) do card clicado até a tela cheia, ou clip-path inset de pequeno a zero"],
            ["7. Logo cover", "Camada fixa com o logo (SVG ou Lottie); translateY para revelar a página nova"]
          ]
        },
        {
          type: "callout",
          title: "Cuidados",
          items: [
            "Mantenha a transição entre 600 ms e 1,2 s. Mais que isso cansa, porque se repete em toda navegação.",
            "Respeite <code>prefers-reduced-motion</code> com uma troca direta ou um fade simples.",
            "Garanta que o botão voltar do navegador e os links continuem funcionando normalmente."
          ]
        },
        {
          type: "prompt",
          title: "Prompt pronto para reaproveitar",
          label: "Transição de página",
          text: `Adicione transições de página no site de [marca], para a navegação parecer um app e não um recarregamento do navegador.
Use a transição "[nome da transição]":

[cole aqui o bloco "Como funciona" da transição escolhida]

Requisitos:
1. Cores e logo da identidade do site: [cores, logo].
2. Duração total entre 600 ms e 1,2 s.
3. A troca de rota acontece enquanto a tela está coberta; o botão voltar e os links continuam funcionando.
4. Respeite prefers-reduced-motion com um fade simples.`
        }
      ]
    },
    {
      id: "texto",
      num: "10",
      short: "Animações de texto",
      title: "18 animações de texto para títulos e destaques",
      pages: "p. 74–85",
      count: "18",
      desc: "Dezoito formas de animar palavras e números num site, cada uma mostrada em cerca de um segundo.",
      origin: {
        fields: [
          ["Vídeo", "Reel do perfil talescavalcanti.ia no Instagram"],
          ["Duração", "24 segundos, só com música"],
          ["Tema", "18 animações de texto em menos de 21 segundos"],
          ["Coleta", "A legenda não lista os tópicos; nomes tirados da lista que aparece na tela e funcionamento observado quadro a quadro"]
        ],
        note: "O vídeo mostra as 18 animações de 0:00 a 0:21, uma por segundo, com a lista no alto destacando a atual em laranja. De 0:21 a 0:24 fica a lista completa."
      },
      cards: [
        { num: "01", title: "Placa de aeroporto", subtitle: "split-flap", time: "0:00 a 0:01", lead: "As letras giram como as plaquinhas de um painel de aeroporto até formar a palavra.", howText: "Cada letra fica numa plaquinha escura e passa rapidamente por vários caracteres, como num painel mecânico, até parar na letra certa, uma depois da outra.", when: "Títulos de eventos, viagens, lançamentos e contagens regressivas.", tech: "Spans por letra, cada um trocando caracteres em intervalo curto; rotateX para o efeito de plaquinha" },
        { num: "02", title: "Máquina de escrever", subtitle: "typewriter", time: "0:01 a 0:02", lead: "O texto aparece letra por letra, com um cursor piscando na ponta.", howText: "Os caracteres surgem um de cada vez em ritmo constante e um cursor colorido acompanha o fim do texto.", when: "Heros de produtos de tecnologia, chatbots e frases que simulam digitação.", tech: "Texto revelado por caractere com setInterval ou steps() em CSS; cursor com animação de piscar" },
        { num: "03", title: "Decodificar", subtitle: "scramble decode", time: "0:02 a 0:03", lead: "A palavra surge embaralhada com símbolos aleatórios que vão se acertando até formar o texto.", howText: "Cada posição mostra caracteres aleatórios que trocam rápido; da esquerda para a direita, as letras certas vão travando, e a que ainda está embaralhando fica em laranja.", when: "Sites de tecnologia, segurança, dados e agências digitais.", tech: "Script que troca caracteres aleatórios e trava as letras certas em sequência" },
        { num: "04", title: "Subir da máscara", subtitle: "mask rise", time: "0:03 a 0:04", lead: "As linhas do título sobem de trás de uma borda invisível, como se saíssem de uma fenda.", howText: "Cada linha fica escondida dentro de um container com overflow oculto e sobe de baixo para cima até a posição final, uma linha depois da outra.", when: "Títulos de hero e de seção. É a animação de texto mais elegante e versátil da lista.", tech: "Linha dentro de container com overflow: hidden; translateY de 100% a 0 com stagger" },
        { num: "05", title: "Degradê que corre", subtitle: "gradient flow", time: "0:05 a 0:06", lead: "Um degradê de cores passa continuamente por dentro das letras.", howText: "O texto recebe um degradê como preenchimento e esse degradê desliza em loop, dando a impressão de luz passando pela palavra.", when: "Uma palavra de destaque no hero ou no CTA, nunca num parágrafo.", tech: "background-clip: text com degradê largo e background-position animado em loop" },
        { num: "06", title: "Palavras em cascata", subtitle: "word stagger", time: "0:06 a 0:07", lead: "As palavras entram uma de cada vez, e a última ganha destaque com um fundo colorido.", howText: "Cada palavra aparece com um pequeno atraso em relação à anterior (subindo ou surgindo com opacidade); a palavra-chave fecha a sequência com um bloco colorido atrás.", when: "Frases de valor no hero, como “Design que vende”.", tech: "Spans por palavra com stagger; destaque com pseudo-elemento de fundo" },
        { num: "07", title: "Peso variável", subtitle: "variable weight", time: "0:07 a 0:08", lead: "O peso da fonte muda letra por letra, indo do fino ao grosso como uma onda.", howText: "Com uma fonte variável, o peso de cada letra é animado com atraso em relação à vizinha, formando uma onda de negrito que percorre a palavra.", when: "Marcas tipográficas, estúdios de design e títulos curtos.", tech: "Fonte variável com font-variation-settings animado por letra, com atraso" },
        { num: "08", title: "Marca-texto", subtitle: "marker highlight", time: "0:08 a 0:09", lead: "Um traço de marca-texto passa por trás da palavra, como se alguém grifasse ao vivo.", howText: "Uma faixa colorida atrás do texto cresce da esquerda para a direita quando a palavra entra na tela.", when: "Destacar a palavra principal de um título ou de um depoimento.", tech: "Pseudo-elemento atrás do texto com scaleX de 0 a 1 e transform-origin à esquerda" },
        { num: "09", title: "Contador", subtitle: "number count-up", time: "0:09 a 0:10", lead: "Um número sobe rapidamente de zero até o valor final.", howText: "O valor é incrementado a cada frame com desaceleração no fim; os dígitos que ainda estão mudando aparecem borrados pelo movimento.", when: "Números de resultado, faturamento, clientes atendidos e estatísticas.", tech: "requestAnimationFrame com easing; IntersectionObserver para começar ao entrar na tela" },
        { num: "10", title: "Palavra que gira", subtitle: "rotating word", time: "0:10 a 0:11", lead: "Uma palavra no fim da frase troca sozinha por outras, em loop.", howText: "A parte fixa (“Faço”) fica parada e a palavra colorida sai para cima enquanto a próxima entra por baixo, alternando entre opções como app, site e marca.", when: "Heros de freelancers e agências que oferecem vários serviços.", tech: "Lista de palavras num container com overflow oculto; translateY em loop" },
        { num: "11", title: "Revelar no scroll", subtitle: "scroll reveal", time: "0:11 a 0:12", lead: "A frase começa clara e vai escurecendo palavra por palavra conforme a pessoa rola.", howText: "Cada palavra tem opacidade baixa no início; o progresso da rolagem vai acendendo as palavras em ordem, da primeira à última.", when: "Manifestos, frases de missão e seções “sobre” com um texto curto e forte.", tech: "Spans por palavra com opacidade ligada ao progresso da rolagem (GSAP ScrollTrigger ou scroll-timeline)" },
        { num: "12", title: "Contorno que enche", subtitle: "outline to fill", time: "0:13 a 0:14", lead: "A palavra aparece só com o contorno e depois se enche de cor.", howText: "O texto começa com preenchimento transparente e só a borda visível; o preenchimento colorido sobe ou aparece por cima até cobrir as letras.", when: "Títulos grandes em fontes pesadas, em marcas com tom ousado.", tech: "-webkit-text-stroke no início; preenchimento com background-clip: text animado ou clip-path" },
        { num: "13", title: "Glitch", subtitle: "RGB glitch", time: "0:14 a 0:15", lead: "A palavra treme e se divide em camadas de cor, como uma tela com defeito.", howText: "Cópias da palavra em vermelho, verde e azul se deslocam alguns pixels em direções diferentes por instantes, e fatias horizontais pulam para os lados.", when: "Games, música eletrônica, tecnologia e páginas de erro (404).", tech: "Pseudo-elementos com cópias coloridas, translate aleatório e clip-path em fatias" },
        { num: "14", title: "Texto em círculo", subtitle: "text on a path", time: "0:15 a 0:16", lead: "Uma frase curta gira em volta de um ícone, formando um selo.", howText: "O texto é colocado sobre um caminho circular em SVG e o círculo inteiro gira devagar, em loop, em volta de um botão ou ícone fixo no centro.", when: "Selos de “role para baixo”, botões de contato e CTAs flutuantes.", tech: "SVG com textPath num círculo; rotate em loop no SVG" },
        { num: "15", title: "Sublinhado ondulado", subtitle: "squiggle underline", time: "0:16 a 0:17", lead: "Um sublinhado em onda se desenha embaixo da palavra.", howText: "Uma linha ondulada em SVG é desenhada da esquerda para a direita abaixo da palavra, como um traço feito à mão.", when: "Destacar uma palavra em títulos com tom leve ou feito à mão.", tech: "Path em SVG com stroke-dasharray e stroke-dashoffset animado" },
        { num: "16", title: "Profundidade 3D", subtitle: "3D extrude", time: "0:17 a 0:18", lead: "A palavra ganha volume, com uma extrusão que dá sensação de letra em 3D.", howText: "Várias sombras sólidas empilhadas, cada uma um pixel mais deslocada, criam a lateral da letra; a extrusão cresce na entrada.", when: "Marcas com estética retrô, divertida ou de cartaz.", tech: "text-shadow com várias camadas sólidas; camadas animadas na entrada" },
        { num: "17", title: "Foto dentro da letra", subtitle: "text mask", time: "0:18 a 0:20", lead: "Uma imagem preenche o interior das letras.", howText: "A foto fica atrás e o texto funciona como máscara, mostrando a imagem só dentro das letras; no vídeo, a foto aparece primeiro e depois é recortada no formato da palavra.", when: "Turismo, gastronomia, moda e qualquer título que combine com uma foto forte.", tech: "background-clip: text com imagem de fundo, ou SVG com clipPath de texto" },
        { num: "18", title: "Riscar e trocar", subtitle: "strike and replace", time: "0:20 a 0:21", lead: "Uma palavra é riscada e substituída por outra logo abaixo.", howText: "Uma linha atravessa a primeira palavra (que fica cinza) e, em seguida, a palavra nova entra embaixo em destaque.", when: "Frases de posicionamento do tipo “não é X, é Y”, comparações e antes e depois.", tech: "Linha com scaleX sobre a primeira palavra; segunda palavra entra com translateY e opacity" }
      ],
      blocks: [
        {
          type: "table",
          title: "Como cada uma é feita por baixo",
          headers: ["Animação", "Técnica provável"],
          rows: [
            ["1. Placa de aeroporto", "Spans por letra, cada um trocando caracteres em intervalo curto; rotateX para o efeito de plaquinha"],
            ["2. Máquina de escrever", "Texto revelado por caractere com setInterval ou steps() em CSS; cursor com animação de piscar"],
            ["3. Decodificar", "Script que troca caracteres aleatórios e trava as letras certas em sequência"],
            ["4. Subir da máscara", "Linha dentro de container com overflow: hidden; translateY de 100% a 0 com stagger"],
            ["5. Degradê que corre", "background-clip: text com degradê largo e background-position animado em loop"],
            ["6. Palavras em cascata", "Spans por palavra com stagger; destaque com pseudo-elemento de fundo"],
            ["7. Peso variável", "Fonte variável com font-variation-settings animado por letra, com atraso"],
            ["8. Marca-texto", "Pseudo-elemento atrás do texto com scaleX de 0 a 1 e transform-origin à esquerda"],
            ["9. Contador", "requestAnimationFrame com easing; IntersectionObserver para começar ao entrar na tela"],
            ["10. Palavra que gira", "Lista de palavras num container com overflow oculto; translateY em loop"],
            ["11. Revelar no scroll", "Spans por palavra com opacidade ligada ao progresso da rolagem (GSAP ScrollTrigger ou scroll-timeline)"],
            ["12. Contorno que enche", "-webkit-text-stroke no início; preenchimento com background-clip: text animado ou clip-path"],
            ["13. Glitch", "Pseudo-elementos com cópias coloridas, translate aleatório e clip-path em fatias"],
            ["14. Texto em círculo", "SVG com textPath num círculo; rotate em loop no SVG"],
            ["15. Sublinhado ondulado", "Path em SVG com stroke-dasharray e stroke-dashoffset animado"],
            ["16. Profundidade 3D", "text-shadow com várias camadas sólidas; camadas animadas na entrada"],
            ["17. Foto dentro da letra", "background-clip: text com imagem de fundo, ou SVG com clipPath de texto"],
            ["18. Riscar e trocar", "Linha com scaleX sobre a primeira palavra; segunda palavra entra com translateY e opacity"]
          ]
        },
        {
          type: "callout",
          title: "Cuidados que valem para todas",
          items: [
            "Use uma animação de texto por bloco. Várias juntas competem pela atenção.",
            "Garanta que o texto completo esteja no HTML desde o início, para leitores de tela e SEO.",
            "Respeite <code>prefers-reduced-motion</code> mostrando o texto final direto."
          ]
        },
        {
          type: "prompt",
          title: "Prompt pronto para reaproveitar",
          label: "Animação de texto",
          text: `No [título ou trecho] do site de [marca], aplique a animação de texto "[nome da animação]":

[cole aqui o "Como funciona" da animação escolhida]

Requisitos:
1. Texto: "[texto exato]". Destaque: [palavra que recebe a cor ou o efeito].
2. Cores e fonte da identidade do site: [cores, fonte].
3. Dispare a animação quando o texto entrar na tela, uma vez só.
4. Mantenha o texto completo no HTML e respeite prefers-reduced-motion.`
        }
      ]
    },
    {
      id: "microinteracoes",
      num: "11",
      short: "Microinterações",
      title: "10 microinterações caprichadas que a IA não faz se você não pedir",
      pages: "p. 86–94",
      count: "20",
      desc: "Dez transições pequenas para botões, menus, campos e ícones que dão acabamento de produto premium.",
      origin: {
        fields: [
          ["Vídeo", "Reel do perfil theecommguy no Instagram"],
          ["Duração", "47 segundos"],
          ["Tema", "10 transições de alto acabamento que a IA não entrega sem pedido"],
          ["Coleta", "Tópicos tirados da legenda do post; funcionamento observado quadro a quadro no vídeo"]
        ]
      },
      cards: [
        { num: "01", title: "Toggle squash (chave que estica)", time: "0:00 a 0:04", lead: "O botão de liga e desliga estica enquanto desliza e volta a ficar redondo quando chega ao lado.", steps: ["Ao clicar, a bolinha começa a deslizar e se alonga na direção do movimento, virando uma pílula.", "O fundo da chave muda de cinza para verde durante o trajeto.", "Ao chegar ao outro lado, a bolinha encolhe de volta ao círculo com um pequeno quique."], when: "Chaves de configuração, preferências e planos com opção mensal ou anual.", tech: "Largura da bolinha animada com keyframes (estica no meio, volta no fim) ou spring do Framer Motion" },
        { num: "02", title: "Hold to confirm (segure para confirmar)", time: "0:04 a 0:08", lead: "Um botão de ação perigosa que só executa se a pessoa segurar; se soltar antes, o preenchimento escorre de volta.", steps: ["O botão mostra “Hold to delete” com ícone de lixeira em vermelho.", "Enquanto a pessoa segura, um fundo rosa enche o botão da esquerda para a direita.", "Se ela solta antes do fim, o preenchimento volta até zero; se segura até o fim, a ação acontece."], when: "Excluir conta, apagar arquivos ou qualquer ação que não dá para desfazer. Substitui o modal “Tem certeza?”.", tech: "Evento pointerdown inicia o preenchimento (scaleX ou width); pointerup antes do fim reverte com transição" },
        { num: "03", title: "Magnetic button (botão magnético)", time: "0:09 a 0:12", lead: "O botão se inclina na direção do cursor quando ele chega perto, e o texto se inclina ainda mais.", steps: ["Quando o cursor entra numa área em volta do botão, o botão se desloca alguns pixels na direção dele.", "O texto dentro do botão se desloca um pouco mais que o próprio botão, criando profundidade.", "Quando o cursor sai, tudo volta ao lugar com uma mola suave."], when: "O botão de ação principal do hero. Use em um botão só; em vários, cansa e atrapalha.", tech: "pointermove calcula a distância do cursor; translate no botão e um translate maior no texto, com spring" },
        { num: "04", title: "Tab pill glide (pílula que desliza entre abas)", time: "0:13 a 0:17", lead: "O destaque da aba ativa desliza até a nova aba, com a borda da frente saindo primeiro e a de trás alcançando depois.", steps: ["As abas ficam numa barra cinza e a ativa tem uma pílula branca atrás.", "Ao clicar em outra aba, a borda da pílula do lado do destino avança primeiro, esticando a pílula.", "Em seguida, a borda de trás alcança e a pílula volta ao tamanho da nova aba."], when: "Seletores de período, filtros e alternância de planos na página de preços.", tech: "Bordas esquerda e direita animadas com atrasos diferentes (ou Framer Motion layoutId com spring)" },
        { num: "05", title: "Skeleton handoff (esqueleto que revela)", time: "0:17 a 0:22", lead: "O brilho do carregamento é o próprio efeito que revela o conteúdo, sem troca brusca do esqueleto para o card pronto.", steps: ["O card aparece em cinza, com blocos no lugar da imagem, do avatar e do texto, e um brilho passando por cima.", "Quando os dados chegam, a faixa de brilho passa mais uma vez e, por onde passa, o conteúdo real aparece.", "Imagem e título surgem primeiro; as linhas de texto aparecem por último."], when: "Listas de cards, painéis e feeds que carregam dados de uma API.", tech: "Máscara com gradiente animado que passa pelo card; conteúdo real por baixo revelado onde a máscara passa" },
        { num: "06", title: "Button to progress (botão que vira barra)", time: "0:22 a 0:26", lead: "O botão se transforma na barra de progresso da ação e volta a ser botão quando ela termina.", steps: ["Ao clicar, o botão se estica e afina até virar uma barra fina.", "A barra se enche da esquerda para a direita, com a porcentagem ao lado.", "Ao chegar a 100%, a barra se recolhe e vira botão de novo, geralmente com um estado de concluído."], when: "Enviar formulário, fazer upload, exportar arquivo ou qualquer ação que leva alguns segundos.", tech: "Animação de layout do botão para a barra (width, height, border-radius) e barra ligada ao progresso real" },
        { num: "07", title: "Origin-aware menu (menu que nasce do botão)", time: "0:26 a 0:31", lead: "O menu cresce a partir do botão que foi clicado, e não do nada no meio da tela.", steps: ["Ao clicar no botão de três pontos, o menu começa pequeno exatamente no canto do botão.", "Ele cresce em escala a partir desse ponto até o tamanho cheio.", "Ao fechar, encolhe de volta para o mesmo ponto. A opção perigosa (Delete) fica em vermelho no fim."], when: "Menus de contexto, dropdowns, popovers e menus de perfil.", tech: "transform-origin no canto do botão clicado; scale de 0.9 a 1 com opacity" },
        { num: "08", title: "Search expand (busca que se desenrola)", time: "0:32 a 0:36", lead: "O ícone de lupa se desenrola até virar o campo de busca e desliza para o lado.", steps: ["No início há só um botão redondo com a lupa.", "Ao clicar, o botão se alarga para a direita e vira um campo de texto, com a lupa deslizando para a ponta esquerda.", "O campo já fica pronto para digitar e mostra o atalho de teclado (⌘K) à direita."], when: "Cabeçalhos com pouco espaço, blogs, lojas e documentação.", tech: "width do container animada; ícone com translate; foco automático no input ao terminar" },
        { num: "09", title: "Velocity tilt (inclinação pela velocidade)", time: "0:37 a 0:40", lead: "O balão com o valor de um slider balança de acordo com a velocidade com que a pessoa arrasta.", steps: ["Ao arrastar o controle do slider, um balão escuro mostra o valor atual acima dele.", "Quanto mais rápido o arraste, mais o balão se inclina para trás, como se tivesse peso.", "Quando a pessoa para, o balão balança um pouco e se endireita."], when: "Sliders de preço, volume, calculadoras e configuradores. Fica melhor em produtos com tom lúdico.", tech: "Velocidade do arraste calculada a cada frame; rotate do balão proporcional, com spring para voltar" },
        { num: "10", title: "Liquid heart (coração líquido)", time: "0:41 a 0:47", lead: "O coração de curtir se enche como um copo, o líquido balança e depois assenta.", steps: ["O coração começa só com o contorno preto.", "Ao clicar, um líquido vermelho sobe de baixo para cima, com a superfície ondulando.", "Quando enche, o líquido balança mais uma vez e para, e o contorno some."], when: "Curtir, favoritar ou salvar em apps e lojas. Vale para momentos de recompensa, não para ações sérias.", tech: "SVG com clipPath no formato do coração; onda em SVG que sobe com translateY e balança em loop curto" },
        {
          "num": "Tema",
          "difficulty": "Média",
          "title": "Troca de tema que escorre",
          "subtitle": "Claro e escuro com uma onda",
          "simple": "Ao trocar de claro para escuro, a cor nova se espalha pela tela a partir do botão em vez de piscar.",
          "steps": [
            "A pessoa toca no botão de tema.",
            "Uma forma arredondada nasce do botão.",
            "Ela cobre a tela e o tema novo fica."
          ],
          "when": "Site ou painel com modo escuro.",
          "avoid": "Demorar mais de 0,6 segundo.",
          "tech": "View Transitions API com clip-path: circle(). Sem suporte, troca direta.",
          "ask": "Crie a troca de tema claro e escuro em que o tema novo se espalha em círculo a partir do botão, com View Transitions. Sem suporte ou com movimento reduzido, troque na hora. Lembre a escolha.",
          "links": [
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Dgz3A-WSu2P/"
            },
            {
              "label": "Painel de exemplo (Talmo)",
              "url": "https://codeandchill.store/templates/talmo",
              "subtle": true
            }
          ]
        },
        {
          "num": "Progresso",
          "difficulty": "Baixa",
          "title": "Passos ligados por uma linha",
          "subtitle": "Connected progress",
          "simple": "Num formulário em etapas, a linha entre os passos se enche e o passo concluído ganha um certo.",
          "steps": [
            "Bolinhas numeradas ligadas por linha.",
            "Ao avançar, a linha se enche até a próxima.",
            "O número vira um certo."
          ],
          "when": "Cadastro, orçamento, agendamento.",
          "avoid": "Mais de cinco passos.",
          "tech": "scaleX na linha e aria-current no passo atual.",
          "ask": "Crie um indicador de etapas em que a linha se enche até o próximo passo e o passo feito mostra um certo. Leitores de tela precisam ouvir em que passo estão.",
          "links": [
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Dgz3A-WSu2P/"
            }
          ]
        },
        {
          "num": "Digitando",
          "difficulty": "Baixa",
          "title": "Resposta enquanto a pessoa digita",
          "subtitle": "Input feedback",
          "simple": "Os requisitos do campo vão ficando verdes um a um enquanto se escreve.",
          "steps": [
            "Campo com uma lista de requisitos embaixo.",
            "Cada requisito atendido acende.",
            "O botão libera quando todos acendem."
          ],
          "when": "Senha, documento, nome de usuário.",
          "avoid": "Mostrar erro em vermelho antes de a pessoa terminar.",
          "tech": "Evento input, lista com aria-live polite.",
          "ask": "No campo [senha], mostre os requisitos abaixo e marque cada um conforme a pessoa digita. Não mostre erro antes de ela sair do campo.",
          "links": [
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Dgz3A-WSu2P/"
            }
          ]
        },
        {
          "num": "Elástico",
          "difficulty": "Média",
          "title": "Fim da lista com elástico",
          "subtitle": "Elastic overscroll",
          "simple": "Ao chegar no fim, a lista estica um pouco e volta, mostrando que acabou.",
          "steps": [
            "A pessoa arrasta além do fim.",
            "A lista acompanha com resistência.",
            "Ao soltar, volta com mola."
          ],
          "when": "Listas em tela de toque.",
          "avoid": "Atrapalhar a rolagem normal da página.",
          "tech": "Gesto de arrastar com deslocamento reduzido e volta com spring. Use overscroll-behavior: contain.",
          "ask": "Numa lista rolável, adicione resistência elástica ao passar do fim e volta com mola, sem interferir na rolagem da página.",
          "links": [
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Dgz3A-WSu2P/"
            }
          ]
        },
        {
          "num": "Arrastar",
          "difficulty": "Média",
          "title": "Arrastar para agir",
          "subtitle": "Swipe actions",
          "simple": "Arrastar uma linha para o lado revela a ação escondida, como arquivar.",
          "steps": [
            "A linha segue o dedo.",
            "Aparece a cor e o ícone da ação.",
            "Passou do ponto, a ação acontece, com opção de desfazer."
          ],
          "when": "Caixa de entrada, lista de tarefas no celular.",
          "avoid": "Ser o único jeito de fazer a ação.",
          "tech": "Pointer events com touch-action: pan-y e um botão equivalente.",
          "ask": "Permita arrastar a linha para [arquivar], revelando cor e ícone, com desfazer. Ofereça também um botão visível para quem usa teclado.",
          "links": [
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Dgz3A-WSu2P/"
            }
          ]
        },
        {
          "num": "Barra",
          "difficulty": "Média",
          "title": "Barra que aparece na seleção",
          "subtitle": "Floating toolbar",
          "simple": "Ao selecionar um texto, uma barrinha de ações surge logo acima dele.",
          "steps": [
            "A pessoa seleciona um trecho.",
            "A barra aparece em cima, com poucos botões.",
            "Some quando a seleção acaba."
          ],
          "when": "Editor de texto, leitor de artigos.",
          "avoid": "Cobrir o texto selecionado.",
          "tech": "selectionchange e getBoundingClientRect() da seleção.",
          "ask": "Mostre uma barra flutuante com [negrito, copiar, compartilhar] acima do texto selecionado, sem sair da tela no celular.",
          "links": [
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Dgz3A-WSu2P/"
            }
          ]
        },
        {
          "num": "Confete",
          "difficulty": "Baixa",
          "title": "Estouro de partículas ao concluir",
          "subtitle": "Particle feedback",
          "simple": "Marcar uma tarefa solta umas partículas rápidas, como uma pequena comemoração.",
          "steps": [
            "A pessoa marca a caixa.",
            "Pontinhos saltam dela e somem.",
            "O texto fica riscado."
          ],
          "when": "Conquistas reais: tarefa feita, pedido enviado.",
          "avoid": "Comemorar qualquer clique.",
          "tech": "Poucos spans animados com transform e opacity, removidos ao terminar.",
          "ask": "Ao marcar uma tarefa, solte 8 a 12 partículas por menos de meio segundo e risque o texto. Com movimento reduzido, só o risco.",
          "links": [
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Dgz3A-WSu2P/"
            }
          ]
        },
        {
          "num": "Pilha",
          "difficulty": "Média",
          "title": "Itens selecionados que se empilham",
          "subtitle": "Multi-selection stacking",
          "simple": "Vários arquivos escolhidos se juntam numa pilha com o total, prontos para mover.",
          "steps": [
            "A pessoa marca vários itens.",
            "Eles se juntam num montinho com um número.",
            "A pilha voa para o destino."
          ],
          "when": "Galeria, gerenciador de arquivos.",
          "avoid": "Esconder quais itens estão na pilha.",
          "tech": "Animação FLIP: medir antes e depois e animar com transform.",
          "ask": "Permita selecionar vários itens, juntá-los numa pilha com contador e movê-los juntos para uma pasta, com desfazer.",
          "links": [
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Dgz3A-WSu2P/"
            }
          ]
        },
        {
          "num": "Vazio",
          "difficulty": "Baixa",
          "title": "Do cheio ao vazio sem susto",
          "subtitle": "Empty state transition",
          "simple": "Quando o último item sai, o aviso de lista vazia entra suavemente no lugar.",
          "steps": [
            "O último item é concluído.",
            "Ele sai e o espaço fecha.",
            "Entra uma frase e um botão do próximo passo."
          ],
          "when": "Listas, carrinho, caixa de entrada.",
          "avoid": "Tela vazia sem dizer o que fazer.",
          "tech": "Transição de opacity e altura, ou View Transitions.",
          "ask": "Ao remover o último item, mostre com uma transição curta uma frase sobre o que fazer agora e um botão para isso.",
          "links": [
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Dgz3A-WSu2P/"
            }
          ]
        },
        {
          "num": "Painel",
          "difficulty": "Baixa",
          "title": "Painel que entra em cascata",
          "subtitle": "Cartões e gráficos um depois do outro",
          "simple": "Os cartões de um painel entram em sequência e os gráficos sobem em seguida.",
          "steps": [
            "Entram os cartões, da esquerda para a direita.",
            "Os gráficos se desenham depois.",
            "Tudo termina em menos de um segundo."
          ],
          "when": "Painéis e telas de resultado.",
          "avoid": "Repetir a entrada a cada atualização de dado.",
          "tech": "animation-delay crescente por índice.",
          "ask": "Faça os cartões do painel entrarem em cascata, com 60 ms entre cada um, e os gráficos em seguida. Só na primeira abertura.",
          "links": [
            {
              "label": "Painel de exemplo (Talmo)",
              "url": "https://codeandchill.store/templates/talmo"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhBi2KNTJPP/"
            }
          ]
        }
      ],
      blocks: [
        {
          type: "table",
          title: "Como cada uma é feita por baixo",
          headers: ["Microinteração", "Técnica provável"],
          rows: [
            ["1. Toggle squash", "Largura da bolinha animada com keyframes (estica no meio, volta no fim) ou spring do Framer Motion"],
            ["2. Hold to confirm", "Evento pointerdown inicia o preenchimento (scaleX ou width); pointerup antes do fim reverte com transição"],
            ["3. Magnetic button", "pointermove calcula a distância do cursor; translate no botão e um translate maior no texto, com spring"],
            ["4. Tab pill glide", "Bordas esquerda e direita animadas com atrasos diferentes (ou Framer Motion layoutId com spring)"],
            ["5. Skeleton handoff", "Máscara com gradiente animado que passa pelo card; conteúdo real por baixo revelado onde a máscara passa"],
            ["6. Button to progress", "Animação de layout do botão para a barra (width, height, border-radius) e barra ligada ao progresso real"],
            ["7. Origin-aware menu", "transform-origin no canto do botão clicado; scale de 0.9 a 1 com opacity"],
            ["8. Search expand", "width do container animada; ícone com translate; foco automático no input ao terminar"],
            ["9. Velocity tilt", "Velocidade do arraste calculada a cada frame; rotate do balão proporcional, com spring para voltar"],
            ["10. Liquid heart", "SVG com clipPath no formato do coração; onda em SVG que sobe com translateY e balança em loop curto"]
          ]
        },
        {
          type: "callout",
          title: "Cuidados que valem para todas",
          items: [
            "Respeite <code>prefers-reduced-motion</code>: troque o movimento por uma mudança direta de estado.",
            "Mantenha tudo rápido (200 a 400 ms). Microinteração lenta parece travada.",
            "Use com moderação. Duas ou três por página já dão sensação de capricho; dez juntas cansam."
          ]
        },
        {
          type: "prompt",
          title: "Prompt pronto para reaproveitar",
          label: "Microinterações",
          text: `No site de [marca], adicione estas microinterações nos componentes indicados:

- [componente, ex.: botão principal do hero]: "[nome da microinteração]"
  [cole aqui o bloco "Como funciona"]

Requisitos:
1. Duração entre 200 e 400 ms, com easing suave ou spring.
2. Siga a identidade visual do site: [cores, raios, sombras].
3. Funcione com teclado e toque, não só com mouse.
4. Respeite prefers-reduced-motion com troca direta de estado.`
        }
      ]
    },
    {
      id: "efeitos",
      num: "12",
      short: "Efeitos de site (10)",
      title: "Efeitos de site (10 efeitos)",
      pages: "p. 95–102",
      count: "10",
      desc: "Dez efeitos de nível alto, vistos em sites de estúdios e marcas conhecidas. São mais ousados que as animações de scroll: pedem 3D, shader ou interação do cursor. Use poucos, e só onde combinam com a marca.",
      origin: {
        fields: [
          ["Vídeo", "Reel de talescavalcanti.ia, 30/11/2026, 1 min 7 s"],
          ["Título no vídeo", "10 efeitos de site que não têm cara de IA"],
          ["Créditos citados na legenda", "offbrand.studio, Lando, Shopify, jhey.dev, Lusion, igloo.inc, synchronized.studio, manayerbamate, joshpuckett.me, Metalab, outpacestudios.com, sahirveerancheri, joelcalifa.com"],
          ["Como li o vídeo", "Legenda e quadros. Os trechos são aproximados. A ligação entre cada crédito e cada efeito não está confirmada."]
        ]
      },
      cards: [
        { num: "01", title: "Liquid cursor reveal", time: "0 s a 7 s", difficulty: "Alta", appears: "O cursor passa pela tela e revela outra imagem por baixo, com borda fluida, como se a tinta escorresse.", howText: "Duas imagens empilhadas. A de cima é recortada por uma máscara que segue o cursor, com bordas distorcidas por ruído (shader WebGL ou filtro SVG feTurbulence). O movimento tem inércia para parecer líquido.", when: "Hero de marca pessoal, esporte, moda ou música. Não serve em celular (não há cursor), então precisa de alternativa por toque.", tech: "WebGL/3D: Sim (shader) · Risco no celular: Alto, sem cursor" },
        { num: "02", title: "3D page flythrough", time: "7 s a 13 s", difficulty: "Alta", appears: "Ao rolar, a câmera atravessa a página como num túnel em perspectiva, passando por cartões e textos em 3D.", howText: "Os blocos ficam em profundidades diferentes (eixo Z) numa cena 3D (three.js ou CSS 3D). A rolagem move a câmera para frente. Cada seção entra no foco quando a câmera chega perto.", when: "Lançamento de produto, tecnologia, evento. Precisa de poucas seções (de 3 a 6), senão enjoa.", tech: "WebGL/3D: Sim · Risco no celular: Alto" },
        { num: "03", title: "Object click momentum", time: "cerca de 13,8 s a 19 s", difficulty: "Alta", appears: "Objetos 3D flutuando que reagem ao clique e ao arraste, com peso e inércia.", howText: "Física em tempo real (por exemplo uma engine de física no navegador) ligada a modelos 3D. O clique aplica uma força, e os objetos se afastam e voltam.", when: "Estúdio criativo, brinquedo, produto lúdico. Exige modelos 3D leves.", tech: "WebGL/3D: Sim, com física · Risco no celular: Alto" },
        { num: "04", title: "Particle disintegration", time: "cerca de 19,3 s a 25 s", difficulty: "Muito alta", appears: "Uma criatura 3D cinza que se dissolve em partículas quando o cursor passa por cima.", howText: "O modelo vira uma nuvem de pontos. O cursor empurra os pontos próximos (shader de partículas), e eles voltam à posição original depois.", when: "Hero tecnológico ou artístico. É pesado, então precisa de alternativa estática em celulares fracos.", tech: "WebGL/3D: Sim · Risco no celular: Muito alto" },
        { num: "05", title: "Genie scroll", time: "cerca de 25 s a 32 s", difficulty: "Alta", appears: "Ao rolar, as seções se afunilam e se deformam, como o efeito de minimizar janelas do macOS.", howText: "A seção é desenhada numa textura (WebGL) ou deformada com clip-path e transform por faixas. A deformação segue a velocidade da rolagem.", when: "Site de coletivo, estúdio ou portfólio. Muito marcante, então uma vez por página.", tech: "WebGL/3D: Sim ou CSS avançado · Risco no celular: Alto" },
        { num: "06", title: "3D product flip", time: "cerca de 32 s a 36 s", difficulty: "Média", appears: "O produto (uma lata) gira em 3D enquanto você rola, mostrando os lados.", howText: "Modelo 3D do produto (three.js, ou sequência de imagens girando). A rotação é ligada ao progresso da rolagem.", when: "E-commerce e marcas de produto físico. Precisa de modelo 3D ou fotos em sequência.", tech: "WebGL/3D: Sim, ou sequência de imagens · Risco no celular: Médio" },
        { num: "07", title: "Hyperspace tunnel", time: "cerca de 36,3 s a 43 s", difficulty: "Alta", appears: "Um túnel circular de miniaturas de sites. Os cartões saem do centro em direção ao visitante.", howText: "Cartões posicionados em círculo com profundidade crescente. A rolagem avança a câmera pelo túnel, e cada cartão ganha escala conforme chega perto.", when: "Galeria de projetos ou de clientes. Boa para impressionar, ruim para quem quer comparar com calma.", tech: "WebGL/3D: Sim · Risco no celular: Alto" },
        { num: "08", title: "Clip-path reveal", time: "44 s a 51 s", difficulty: "Baixa", appears: "Uma fenda vertical estreita com a imagem; ao rolar, ela se abre e preenche a tela.", howText: "clip-path: inset() animado de uma faixa fina até 0. É a versão mais simples desta lista e roda sem WebGL.", when: "Troca entre seções, em qualquer tipo de site. É o efeito mais seguro para começar.", tech: "WebGL/3D: Não · Risco no celular: Baixo" },
        { num: "09", title: "Cylinder carousel", time: "cerca de 52 s a 57 s", difficulty: "Média", appears: "Cartões de projetos curvados como se estivessem na superfície de um cilindro que gira.", howText: "Cada cartão fica em um ângulo de um cilindro (CSS 3D com rotateY e translateZ, ou three.js). A rolagem ou o arraste gira o cilindro.", when: "Lista de projetos, cases, serviços. Alternativa de impacto ao carrossel comum.", tech: "WebGL/3D: Opcional (CSS 3D) · Risco no celular: Médio" },
        { num: "10", title: "Agentic build", time: "cerca de 57,8 s a 66 s", difficulty: "Baixa", appears: "Vários cursores coloridos de agentes montam a página diante do visitante, como num editor colaborativo.", howText: "Cursores falsos animados (SVG com nome e cor) que percorrem a página e “ativam” blocos em sequência. É uma animação roteirizada, não há agentes de verdade.", when: "Site de produto de IA, ferramenta colaborativa ou estúdio que quer mostrar processo.", tech: "WebGL/3D: Não · Risco no celular: Baixo" }
      ],
      blocks: [
        {
          type: "table",
          title: "Quais são seguros de reproduzir",
          headers: ["Efeito", "Precisa de WebGL ou 3D", "Dificuldade", "Risco no celular"],
          rows: [
            ["Clip-path reveal", "Não", "Baixa", "Baixo"],
            ["Agentic build", "Não", "Baixa", "Baixo"],
            ["Cylinder carousel", "Opcional (CSS 3D)", "Média", "Médio"],
            ["Genie scroll", "Sim ou CSS avançado", "Alta", "Alto"],
            ["Liquid cursor reveal", "Sim (shader)", "Alta", "Alto, sem cursor"],
            ["3D product flip", "Sim, ou sequência de imagens", "Média", "Médio"],
            ["3D page flythrough", "Sim", "Alta", "Alto"],
            ["Hyperspace tunnel", "Sim", "Alta", "Alto"],
            ["Object click momentum", "Sim, com física", "Alta", "Alto"],
            ["Particle disintegration", "Sim", "Muito alta", "Muito alto"]
          ]
        },
        {
          type: "callout",
          title: "Cuidados",
          items: [
            "Use no máximo um ou dois efeitos desta lista por página. Vários juntos viram bagunça.",
            "Tudo que depende do cursor precisa de equivalente para toque ou ser desligado no celular.",
            "WebGL pesa. Carregue a cena só quando a seção estiver perto e mantenha uma imagem estática de reserva.",
            "Respeite <code>prefers-reduced-motion</code>.",
            "Os sites de referência foram feitos por equipes grandes e com meses de trabalho. Copie a ideia, não o visual: o tratamento tem que vir da identidade da sua marca."
          ]
        },
        {
          type: "prompt",
          title: "Prompt pronto para reaproveitar",
          label: "Efeito de site",
          text: `Crie a seção [nome] do site [marca] com o efeito "[nome do efeito, por exemplo Clip-path reveal]".
Conteúdo: [textos e imagens].
Regras:
1. Use [CSS e GSAP | three.js] e carregue só quando a seção estiver perto da tela.
2. Entregue também a versão de reserva sem animação para celular e para prefers-reduced-motion.
3. Mantenha 60 fps em um celular de entrada: reduza partículas, resolução e sombras se precisar.
4. As cores e a tipografia vêm dos tokens da marca: [lista].
5. Explique em uma linha como ajustar a intensidade do efeito.`
        }
      ]
    },
    {
      id: "bibliotecas",
      num: "13",
      short: "Bibliotecas e sites de UI",
      title: "Bibliotecas e sites de UI",
      pages: "p. 103–109",
      count: "21",
      desc: "Bibliotecas de componentes e sites de referência para montar uma página com menos cara de IA. Aqui entram dez bibliotecas de um Reel, quatro recursos de um post do Threads, o Awwwards, a galeria de portfólios do One Page Love e o Dribbble.",
      origin: {
        fields: [
          ["Vídeo", "Reel de artofthepossible.ai, 18/12/2026, 1 min 1 s"],
          ["Frase da legenda", "Dez bibliotecas de UI contra o visual de IA, a maioria com plano gratuito, todas compatíveis com Claude Code."],
          ["Post", "Threads de aadarshhx8, só texto"],
          ["Como li", "Legenda e quadros do vídeo. Quando a biblioteca aparece com nome e site, busquei a página oficial para confirmar. Onde não consegui confirmar, está escrito “não verificado”."]
        ]
      },
      cards: [
        { num: "01", title: "affectUI", time: "cerca de 3,5 s a 9 s", site: "affectui.com", howText: "Biblioteca React (MIT) de componentes para interfaces de agentes de IA, como árvore de agentes, cartão de chamada de ferramenta, cascata de rastros, mapa de contexto, caixa de entrada e cartão de aprovação. Usa React 19 e instala pela CLI do shadcn ou por MCP. Tem 75 itens gratuitos e plano Pro a partir de US$ 249 (verificado no site).", when: "Produto de IA com agentes, painel de automação, dashboard de observabilidade. Não serve para site institucional." },
        { num: "02", title: "HorizonX", time: "cerca de 9 s a 14 s", howText: "Biblioteca premium de UI e código para quem programa por vibe, com React, Tailwind e Figma, mostrada no vídeo com visuais de textura e gradiente. Detalhes não verificados fora do vídeo.", when: "Hero e fundos com textura e gradiente, quando se quer sair do gradiente liso padrão." },
        { num: "03", title: "Libraries.dev", time: "cerca de 14 s a 19 s", howText: "Biblioteca mostrada com esferas 3D pontilhadas interativas. Não verificado fora do vídeo.", when: "Hero com elemento 3D leve e interativo, tecnologia e dados." },
        { num: "04", title: "Bencho", time: "cerca de 19 s a 24 s", site: "bencho.dev · GitHub", howText: "Componentes React interativos com microinterações e sons de interface sintetizados, de Lorenzo Cabra. Modelo freemium, com a parte gratuita em MIT (verificado). O vídeo cita “Works well with Astra 6.3” logo depois, sem deixar claro a que isso se refere.", when: "Quando o site precisa de detalhe tátil, como troca de cartões, botões e feedback sonoro opcional." },
        { num: "05", title: "BoardUI", time: "cerca de 26 s a 29 s", site: "boardui.com", howText: "Componentes de dashboard (funil, medidores, gráficos) distribuídos como registro do shadcn.", when: "Painel interno, tela de métricas, mockup de produto dentro da landing." },
        { num: "06", title: "beUI", time: "cerca de 30 s a 33 s", site: "beui.dev", howText: "Componentes animados para React e React Native (72 componentes, MIT, por Saurabh, também na 21st.dev), como o “card dealer” mostrado no vídeo (verificado).", when: "Seções de cartões com entrada animada, depoimentos, galeria de planos." },
        { num: "07", title: "Transitions.dev", time: "cerca de 33 s a 37 s", site: "transitions.dev", howText: "18 transições CSS para copiar e colar, por Jakub Antalik, open source. Também existe como skill de agente (veja a aba Skills) (verificado).", when: "Entradas e saídas de elementos, troca de estados, menus. Leve, sem biblioteca extra." },
        { num: "08", title: "Arc UI", time: "cerca de 39 s a 43,5 s", howText: "Biblioteca mostrada com um cartão holográfico e um mapa de clientes em formato de galáxia. Não verificado. Existe outra biblioteca chamada ARC UI (componentes web em Lit), e não tenho certeza de que seja a mesma.", when: "Prova social e seção de clientes com apelo visual." },
        { num: "09", title: "Kobra", time: "cerca de 44 s a 47 s", howText: "Biblioteca mostrada com um componente de paleta de cores. Não verificado fora do vídeo.", when: "Páginas de design system, seletor de tema, demonstração de marca." },
        { num: "10", title: "Evil Charts", time: "cerca de 48 s a 52 s", site: "evilcharts.com · GitHub", howText: "Gráficos animados sobre shadcn/ui e Recharts, com 49 componentes (verificado).", when: "Seção de resultados, relatórios, qualquer gráfico dentro da página." },
        { num: "Galeria", title: "One Page Love, portfólios", subtitle: "onepagelove.com", simple: "Galeria de portfólios de verdade feitos em uma página só, para ver como outras pessoas se apresentam.", steps: ["Abra o link e role a galeria.", "Escolha três sites de que gostou.", "Anote uma coisa de cada um: a primeira tela, a lista de projetos ou o contato.", "Peça a página usando essas anotações."], when: "Antes de começar um portfólio, seu ou de cliente.", avoid: "Copiar o visual inteiro de um site. Leve a ideia, não o desenho.", tech: "Os sites pertencem aos autores. Use só como referência.", ask: "Crie um portfólio de uma página para [nome e área]. Ordem: quem sou em uma frase, de três a seis projetos reais, como trabalho e contato. Das referências que escolhi, quero: [suas anotações]. Não copie o visual de nenhum site.", links: [{ label: "Ver a galeria", url: "https://onepagelove.com/genre/portfolio" }] },
        {"num":"Galeria","title":"Dribbble, ideias visuais","subtitle":"dribbble.com","simple":"Galeria onde designers publicam telas, identidades e animações. Boa para escolher cores, composição e estilo.","steps":["Abra o link e busque pelo que vai fazer, como landing page ou dashboard.","Separe três imagens de que gostou.","Anote uma coisa de cada uma: cor, letra ou arrumação.","Peça a página usando essas anotações."],"when":"Antes de definir o visual de um site, sistema ou marca.","avoid":"Copiar a arte de alguém. Muitas telas são só conceito e não funcionariam num site real.","tech":"As artes pertencem aos autores. Use só como referência.","ask":"Crie [o que é] para [nome e público]. Das referências que escolhi no Dribbble, quero: [suas anotações de cor, letra e arrumação]. Não copie nenhum desenho, garanta boa leitura e funcione no celular.","links":[{"label":"Abrir o Dribbble","url":"https://dribbble.com"}]},
        {
          "num": "Shader",
          "difficulty": "Média",
          "title": "Canvas UI",
          "subtitle": "canvasui.dev",
          "simple": "Efeitos em WebGL aplicados a elementos de verdade: dá para estilhaçar uma tabela de preços como vidro e os botões continuam clicáveis.",
          "when": "Um momento de destaque numa página.",
          "avoid": "Usar na tabela de preços que a pessoa precisa ler com calma.",
          "tech": "Copia o código do componente. Existe para React, Vue, Svelte e JavaScript puro.",
          "ask": "Use a Canvas UI (canvasui.dev) para aplicar o efeito [nome] em [elemento]. Mantenha os botões clicáveis, pause fora da tela e mostre a versão normal sem WebGL.",
          "links": [
            {
              "label": "Site",
              "url": "https://canvasui.dev"
            },
            {
              "label": "Post do mengto no Threads",
              "url": "https://www.threads.com/@mengto/post/DhVk4hsIsa4",
              "subtle": true
            }
          ]
        },
        {
          "num": "Shader",
          "difficulty": "Média",
          "title": "Shaders (mais de 200 componentes)",
          "subtitle": "shader-effects-inc/shaders",
          "simple": "Componentes prontos em WebGPU para fundos e rastros de cursor, que dá para empilhar em camadas.",
          "when": "Fundo vivo no hero de uma marca de tecnologia.",
          "avoid": "Empilhar muitas camadas: pesa no celular barato.",
          "tech": "WebGPU. Confira o suporte e deixe uma imagem parada de reserva.",
          "ask": "Use a biblioteca Shaders para um fundo com [efeito] nas cores [hex]. Meça o desempenho num celular simples e deixe uma imagem de reserva.",
          "links": [
            {
              "label": "GitHub",
              "url": "https://github.com/shader-effects-inc/shaders"
            },
            {
              "label": "Site",
              "url": "https://shaders.com",
              "subtle": true
            },
            {
              "label": "Post do mengto no Threads",
              "url": "https://www.threads.com/@mengto/post/DhVk4hsIsa4",
              "subtle": true
            }
          ]
        },
        {
          "num": "Shader",
          "difficulty": "Baixa",
          "title": "Paper Shaders",
          "subtitle": "shaders.paper.design",
          "simple": "Shaders leves e sem dependências, por exemplo uma foto vista através de vidro canelado.",
          "when": "Fundo ou foto de destaque com textura.",
          "avoid": "Deixar o texto em cima de um fundo que se mexe muito.",
          "tech": "Sem dependências. Ajuste os valores no site e copie o código.",
          "ask": "Aplique o efeito de vidro canelado do Paper Shaders na foto [arquivo], com texto legível por cima e versão parada para movimento reduzido.",
          "links": [
            {
              "label": "Site",
              "url": "https://shaders.paper.design"
            },
            {
              "label": "Post do mengto no Threads",
              "url": "https://www.threads.com/@mengto/post/DhVk4hsIsa4",
              "subtle": true
            }
          ]
        },
        {
          "num": "Shader",
          "difficulty": "Alta",
          "title": "vgpu",
          "subtitle": "vgpu.sh, da Vercel",
          "simple": "Roda o mesmo shader no navegador e no Node, então o site e a imagem de compartilhamento usam o mesmo efeito.",
          "when": "Quando você quer gerar imagens com o efeito do site.",
          "avoid": "Começar por aqui sem precisar disso.",
          "tech": "Para quem já programa shaders em WebGPU.",
          "ask": "Explique em passos simples como usar o vgpu para mostrar o shader [descrição] no site e gerar a imagem de compartilhamento com o mesmo código.",
          "links": [
            {
              "label": "Site",
              "url": "https://vgpu.sh"
            },
            {
              "label": "Post do mengto no Threads",
              "url": "https://www.threads.com/@mengto/post/DhVk4hsIsa4",
              "subtle": true
            }
          ]
        }
      ],
      blocks: [
        {
          type: "table",
          title: "Recursos do post do Threads (3 sinais de que o site vai falhar)",
          note: "O post de aadarshhx8 lista três sinais de alerta: o site parece feito por IA, parece mil outros sites, ou você mesmo não compraria dele. Ele indica quatro recursos como solução.",
          headers: ["Para quê", "Recurso", "Quando usar"],
          rows: [
            ["Design", "outclass.design", "Gerar telas de app com IA e levar camada por camada para o Figma. Teste grátis de 3 dias, depois US$ 9 por mês, com cartão (verificado no site)."],
            ["Componentes", "21st.dev", "Buscar componentes React prontos para copiar."],
            ["Animações", "aceternity.com", "Componentes animados para hero, cartões e fundos."],
            ["Inspiração", "mobbin.com", "Ver telas e fluxos reais de apps e sites conhecidos."]
          ]
        },
        {
          type: "table",
          title: "Site para buscar referências premiadas",
          headers: ["Para quê", "Recurso", "Quando usar"],
          rows: [
            ["Referência visual de sites premiados", "awwwards.com", "Antes de desenhar, para ver como sites reconhecidos resolvem hero, scroll, transições e tipografia. Serve para tirar o nome de um efeito e colar no briefing. Copie a ideia, não o visual."]
          ]
        },
        {
          type: "table",
          title: "Como escolher uma biblioteca",
          headers: ["Se a seção precisa de", "Comece por"],
          rows: [
            ["Entrada de cartões e depoimentos", "beUI, Bencho"],
            ["Gráficos e métricas", "Evil Charts, BoardUI"],
            ["Transições e microinterações leves", "Transitions.dev, Aceternity"],
            ["Interface de produto de IA", "affectUI"],
            ["Fundos e texturas", "HorizonX, Aceternity"],
            ["Referência visual antes de desenhar", "Mobbin, Outclass"]
          ]
        },
        {
          type: "callout",
          title: "Cuidados",
          items: [
            "Bibliotecas com plano pago: confirme a licença antes de usar num projeto de cliente.",
            "Misturar duas bibliotecas de visual forte na mesma página cria sensação de colcha de retalhos. Escolha uma como base e use as outras só em detalhes.",
            "Componentes prontos continuam parecendo genéricos se você não trocar cores, tipografia e textos pelos da marca."
          ]
        },
        {
          type: "prompt",
          title: "Prompt pronto para reaproveitar",
          label: "Biblioteca de UI",
          text: `Monte a seção [nome] do site [marca] usando componentes da biblioteca [nome].
Conteúdo: [textos e imagens].
Regras:
1. Instale só os componentes necessários, sem trazer a biblioteca inteira.
2. Troque cores, tipografia e raios pelos tokens da marca: [lista].
3. Reescreva os textos de exemplo com o conteúdo real.
4. Acessível: foco visível, contraste e prefers-reduced-motion.
5. Diga ao final quais arquivos foram adicionados.`
        }
      ]
    },
    {
      id: "skills",
      num: "14",
      short: "Skills",
      title: "Skills e ferramentas para o Claude",
      pages: "p. 110–127",
      count: "54",
      desc: "Skills, MCPs e repositórios citados em Reels e posts, organizados por tarefa. Cada item diz o que faz, quando usar e com quais outras ele se confunde. Regra prática: use uma skill de direção visual por projeto.",
      blocks: [
        {
          type: "table",
          title: "Como ler esta aba",
          headers: ["Campo", "O que significa"],
          rows: [
            ["O que faz", "A função real da skill, em uma ou duas frases."],
            ["Quando usar", "Em que momento do projeto ela entra."],
            ["Não confunda com", "Skills que parecem fazer o mesmo, e o que muda entre elas."],
            ["Visto em", "O Reel ou post onde ela apareceu."],
            ["GitHub", "O repositório."]
          ]
        },
        {
          type: "table",
          title: "Mapa rápido: qual skill para qual tarefa",
          headers: ["Tarefa", "Skill principal", "Complemento"],
          rows: [
            ["Criar o visual de uma página nova, fugindo do genérico", "Hallmark ou Antialgorithm", "Impeccable e Taste Skill (já instaladas)"],
            ["Revisar uma página pronta que parece feita por IA", "unslop-anything", "Hallmark (comando audit)"],
            ["Escolher estilo, paleta e tipografia com critério", "ui-ux-pro-max", "Hallmark"],
            ["Animação ligada à rolagem", "gsap-skills", "emilkowalski/skills"],
            ["Transições curtas de elementos e estados", "Transitions.dev (skill)", "emilkowalski/skills"],
            ["Acabamento fino de interação e movimento", "emilkowalski/skills", "Skills de animação já instaladas"],
            ["Levar um design do Figma para código", "Figma MCP", "Playwright CLI para conferir"],
            ["Ilustrações em linha para usar no site", "hairline", "Line Art Animation"],
            ["Personagem ou ilustração que reage ao clique", "Line Art Animation", "Sprite Stacking"],
            ["Explicador 3D interativo", "Visualize", "Sprite Stacking"],
            ["Vídeo de lançamento a partir do código", "Brag", "HyperFrames"],
            ["Vídeo promocional com cenas prontas", "video-shotcraft", "Remotion"],
            ["Filme 3D de produto com câmera", "astra-animation", "FFmpeg Skill"],
            ["Editar, legendar e exportar vídeo", "FFmpeg Skill", "Whisper"],
            ["Testar o site no navegador", "Playwright CLI", "Agent Browser"],
            ["Auditoria de SEO", "Claude SEO", "geo-seo-claude (não pesquisada)"],
            ["Pesquisa de tema e referências", "Last 30 Days", "Mobbin e 21st.dev (aba de bibliotecas)"],
            ["Textos com cara de humano", "humanizer", "Skills de escrita já instaladas"],
            ["Diagramas de processo e arquitetura", "diagram-design", "archify"],
            ["Segurança do código", "Security Audit da Cloudflare", "Claude BugHunter"],
            ["Ver opções de tela a partir de um texto", "Stitch Skills", "Hallmark para o acabamento"],
            ["Planejar uma função complicada antes do código", "Elephant-Goldfish Model", "Agent Skills"],
            ["Usar Gmail, Drive e Agenda pela IA", "Google Workspace CLI", "Conectores da sua conta do Claude"]
          ]
        },
        {
          type: "table",
          title: "1. Direção visual e anti genérico — Tabela de decisão",
          headers: ["Skill", "Age em que momento", "O que entrega", "Escolha quando"],
          rows: [
            ["Antialgorithm", "Antes de desenhar", "Uma ideia de design diferente da primeira que viria", "Você quer uma proposta ousada para o hero ou o conceito"],
            ["Hallmark", "Antes, durante e depois", "Estrutura variada, tokens e uma auditoria", "Você quer um fluxo completo, do briefing à revisão"],
            ["unslop-anything", "Depois, com a página pronta", "Nota de 0 a 24 e plano de correção", "Você já tem a página e quer saber o que corrigir"],
            ["ui-ux-pro-max", "Antes de desenhar", "Estilo, paleta e fonte escolhidos por regras", "Você não sabe que estilo seguir"],
            ["AI Studio (Scrolltide)", "Durante", "Site com movimento ligado ao scroll", "Você quer um site animado sem montar tudo à mão"],
            ["Impeccable e Taste Skill", "Antes e durante", "Direção e acabamento", "Já instaladas no seu Claude"]
          ]
        },
        {
          type: "table",
          title: "2. Animação e movimento na página — Resumo",
          note: "Scroll vai para gsap-skills, transição curta de elemento vai para Transitions.dev, acabamento e sensação vai para emilkowalski/skills.",
          headers: ["Skill", "Foco", "Usa para"],
          rows: [
            ["gsap-skills", "Animação por rolagem e linhas do tempo", "Pinned carousel, parallax, expanding card, media scale"],
            ["Transitions.dev (skill)", "18 transições CSS prontas", "Entradas, saídas, troca de estado"],
            ["emilkowalski/skills", "Princípios de movimento e acabamento", "Revisar e polir animações"],
            ["Line Art Animation", "Figuras em traço que reagem ao clique", "Personagem dentro do site"],
            ["Sprite Stacking", "Pixel art vira sprite 3D", "Elemento lúdico, jogo, brinde"],
            ["Visualize", "Modelo 3D explicativo com voz", "Explicador de produto ou conceito"]
          ]
        },
        {
          type: "table",
          title: "3. Vídeo e filme — Resumo",
          headers: ["Skill", "Entrega", "Escolha quando"],
          rows: [
            ["Brag", "Vídeo de lançamento de 15 a 25 segundos a partir do seu código", "Você quer divulgar um projeto rápido"],
            ["HyperFrames", "MP4 montado em HTML e animação", "Você descreve o vídeo e quer editar o texto depois"],
            ["video-shotcraft", "Vídeo promocional a partir das páginas reais do produto, com cenas prontas", "Você quer um filme de produto com ritmo de trailer"],
            ["Remotion", "Vídeo por código React", "Você é desenvolvedor e quer controle total"],
            ["astra-animation", "Filme 3D de produto com câmera", "Você precisa de cinema 3D, não de página"],
            ["Claude Animated Shorts", "Shorts animados a partir de uma história", "Conteúdo de redes sociais"],
            ["FFmpeg Skill", "Edição: cortar, legendar, vertical, estabilizar", "Você já tem o vídeo gravado"],
            ["Whisper com FFmpeg", "Transcrição e legendas", "Você precisa de legenda automática"]
          ]
        }
      ],
      cards: [
        { num: "1 · Direção visual", title: "Antialgorithm", subtitle: "mankidev/antialgorithm", howText: "Faz o Claude pular a primeira ideia, que costuma ser a mais comum, e entregar uma solução de design que se destaca.", when: "No começo, quando você quer conceito e não só execução. Bom para o hero e para a direção geral da página.", tech: "Não confunda com: Hallmark (que traz processo completo com tokens e auditoria). Visto em: Reel do nocode.joshua." },
        { num: "1 · Direção visual", title: "Hallmark", subtitle: "nutlope/hallmark", howText: "Skill contra o visual genérico de IA, da Together AI (MIT). Pergunta público, uso e tom, escolhe estrutura e roda teste de “slop”. Tem 22 temas e gera tokens. Comandos: padrão (criar), hallmark audit, hallmark redesign e hallmark study.", when: "Quando você quer um fluxo único para criar e revisar. Instalação: npx skills add nutlope/hallmark.", tech: "Não confunda com: unslop-anything (só avalia e corrige) e Antialgorithm (só ideia). Visto em: pirâmide de 40 skills." },
        { num: "1 · Direção visual", title: "unslop-anything", subtitle: "erkamyaman/unslop-anything", howText: "Revisa e corrige interfaces com cara de IA. Nota de 0 a 24 com gravidade (crítico, perceptível, leve). Detector com 33 regras sem modelo e sem rede. Comandos: /unslop-anything review my app, treat checkout, style editorial, scan src/, chart, follow-up home.", when: "Depois que a página está pronta, como revisão final. Instalação: npx unslop-anything (Node 18+).", tech: "Não confunda com: Hallmark (que também cria). Não mede desempenho nem conserta bug funcional." },
        { num: "1 · Direção visual", title: "ui-ux-pro-max-skill", subtitle: "nextlevelbuilder/ui-ux-pro-max-skill", howText: "Banco de inteligência de design para web e mobile, com dezenas de estilos, 97 paletas, regras de raciocínio e 9 stacks. Gera um sistema de design completo. Precisa de Python 3.", when: "No início, quando ainda não decidiu estilo, cor e tipografia. Instalação: npx skills add nextlevelbuilder/ui-ux-pro-max-skill.", tech: "Responde “que estilo combina com este produto”." },
        { num: "1 · Direção visual", title: "AI Studio by Scrolltide", subtitle: "scrolltide/ai-studio-skill", howText: "Cria sites que se movem conforme a rolagem, com animações ligadas ao scroll. É gratuita.", when: "Para um site inteiro animado por scroll, rápido, sem desenhar cada seção.", tech: "Não confunda com: gsap-skills (que escreve seção por seção). Visto em: Reel do nocode.joshua." },
        { num: "1 · Direção visual", title: "Figma MCP", subtitle: "figma/mcp-server-guide", howText: "Conecta o Claude ao Figma. Lê os arquivos de design e transforma telas em código seguindo o layout original.", when: "Quando o design já existe no Figma e você quer a versão em código fiel.", tech: "Guia oficial, servidor hospedado pela Figma. Visto em: Reel do nateherkai." },
        { num: "1 · Direção visual", title: "hairline", subtitle: "lucasmarkes/hairline", howText: "Biblioteca de 33 ilustrações isométricas em traço fino (cofre, cadeado, servidores, dispositivos), organizadas por tema.", when: "Quando a seção precisa de ilustração e você quer evitar ícones de emoji ou fotos genéricas.", tech: "Visto em: Reel do ox8erlin." },
        { num: "2 · Animação", title: "gsap-skills", subtitle: "greensock/gsap-skills", howText: "Oito skills oficiais da GreenSock: núcleo, timelines, ScrollTrigger, plugins (Flip, SplitText, ScrollSmoother), utilitários, React, outros frameworks e desempenho. O GSAP é gratuito.", when: "Em qualquer padrão de Animações de scroll, Seções de imagem e Efeitos de site que dependa de rolagem.", tech: "Instalação: npx skills add https://github.com/greensock/gsap-skills" },
        { num: "2 · Animação", title: "Transitions.dev (skill)", subtitle: "Jakubantalik/transitions.dev", howText: "18 transições CSS para copiar e colar, também instaláveis como skill de agente. Comandos: transitions reveal e transitions review.", when: "Para dar vida a menus, cartões, modais e mudanças de estado sem biblioteca de animação.", tech: "Instalação: npx skills add Jakubantalik/transitions.dev" },
        { num: "2 · Animação", title: "emilkowalski/skills", subtitle: "emilkowalski/skills", howText: "Coleção de skills para designers e engenheiros, focada em acabamento de interface e animações (57k+ estrelas no GitHub).", when: "No fim, para polir o movimento (curva, duração, interrupção). Confira se já não estão instaladas.", tech: "Visto em: Reel do nateherkai." },
        { num: "2 · Animação", title: "Line Art Animation", subtitle: "JDhruv14/line-art-animation", howText: "O Claude desenha figuras em traço de nanquim que andam e reagem ao clique, como personagens animados dentro do site.", when: "Mascote, ilustração de apoio, página de marca com personalidade. Combina com hairline.", tech: "Visto em: Reel do wonx.ai." },
        { num: "2 · Animação", title: "Sprite Stacking", subtitle: "danielwh2/sprite-stacking", howText: "Transforma um carrinho em pixel art pequeno num sprite 3D que dá para dirigir (2k+ estrelas em menos de um mês).", when: "Peça lúdica dentro da página, brinde interativo, estética retrô.", tech: "Visto em: Reel do nocode.joshua." },
        { num: "2 · Animação", title: "Visualize", subtitle: "Aaryan1524/Visualize", howText: "Transforma uma frase num modelo 3D que você gira com o mouse, com voz explicando o que está na tela (ex.: motor a jato em 3D).", when: "Seção “como funciona” de produto complexo, explicadores.", tech: "Visto em: Reel do nocode.joshua." },
        { num: "3 · Vídeo e filme", title: "Brag", subtitle: "latent-spaces/brag", howText: "Lê o código do projeto e cria um vídeo de lançamento curto (15 a 25 s) com música, animação e texto, usando o HyperFrames. Comando: /brag.", when: "Para anunciar um produto ou ferramenta sem editar vídeo.", tech: "Visto em: Reel do itstundeanthony (fonte: skillselion.com)." },
        { num: "3 · Vídeo e filme", title: "HyperFrames", subtitle: "heygen-com/hyperframes", howText: "Você descreve o vídeo e sai o MP4 montado em HTML e animação, sem gerador de vídeo por IA.", when: "Quando o vídeo precisa ser editável e consistente com a identidade do site.", tech: "Visto em: Reel do falandonerd e Reel do wonx.ai." },
        { num: "3 · Vídeo e filme", title: "video-shotcraft", subtitle: "Vincentwei1021/video-shotcraft", howText: "Skill de vídeo promocional (Apache-2.0). Parte das páginas reais do produto, faz storyboard, animação e som com Remotion e 100+ “cartões de cena” prontos. Modelo Ink Press.", when: "Vídeo de lançamento com acabamento de trailer.", tech: "Instalação: npx skills add Vincentwei1021/video-shotcraft" },
        { num: "3 · Vídeo e filme", title: "Remotion", subtitle: "remotion-dev/skills", howText: "Framework para criar vídeos com código React: cada cena é um componente.", when: "Base técnica por baixo de skills como video-shotcraft.", tech: "Visto em: Reel do falandonerd." },
        { num: "3 · Vídeo e filme", title: "astra-animation", subtitle: "systoai-design/astra-animation", howText: "Skill para filmes 3D de produto com three.js renderizado offline num Chrome sem tela (ou Blender). Três modos: filme novo, revisar e continuar. Licença MIT.", when: "Só quando o entregável é um vídeo 3D de produto. Não serve para animar a página.", tech: "Clonar para ~/.claude/skills/astra-animation" },
        { num: "3 · Vídeo e filme", title: "Claude Animated Shorts", subtitle: "mromidev/claude-animated-shorts", howText: "Monta Shorts animados completos, até desenho em 3D, a partir de uma ideia de história.", when: "Conteúdo para redes sociais, não para landing page.", tech: "Também bate com fahniazz/claude-shorts-skills." },
        { num: "3 · Vídeo e filme", title: "FFmpeg Skill", subtitle: "kajisho5/ffmpeg-skill", howText: "Edita vídeo no computador: corta, legenda, deixa na vertical, estabiliza, limpa granulação, remove silêncios e exporta sem chave de API.", when: "Preparar vídeo de fundo e demos para o site (comprimir, cortar, exportar WebM).", tech: "Visto em: Reel do lowcodepedro e Reel do wonx.ai." },
        { num: "3 · Vídeo e filme", title: "Whisper com FFmpeg 8.0", subtitle: "openai/whisper · FFmpeg/FFmpeg", howText: "Transcreve áudio de vídeos e gera legendas automáticas (suportado nativamente no FFmpeg 8.0).", when: "Legenda para vídeo de depoimento ou demonstração.", tech: "Visto em: Reel do falandonerd." },
        { num: "4 · Texto e conteúdo", title: "humanizer", subtitle: "blader/humanizer", howText: "Reescreve textos para tirar sinais de escrita de IA, com base em 35 padrões da Wikipédia (“Signs of AI writing”). Aceita amostra do seu texto para imitar sua voz.", when: "Nos textos da página, depois que estão escritos.", tech: "Original é o de blader. Visto em: pirâmide de 40 skills." },
        { num: "4 · Texto e conteúdo", title: "diagram-design", subtitle: "cathrynlavery/diagram-design", howText: "Gera diagramas editoriais (arquitetura, fluxo, sequência, mapas) como um único arquivo HTML com SVG, na cor da marca, sem visual padrão do Mermaid.", when: "Ilustrar a seção “Como funciona” ou documentar um fluxo do produto.", tech: "Não confunda com: archify (mapas de sistema e código)." },
        { num: "4 · Texto e conteúdo", title: "archify", subtitle: "tt-a1i/archify", howText: "Transforma a descrição de um sistema ou repositório num mapa técnico interativo em HTML, tema claro/escuro e exportação em alta resolução.", when: "Páginas de produto técnico (API, infraestrutura, dev tools).", tech: "Visto em: pirâmide de 40 skills." },
        { num: "4 · Texto e conteúdo", title: "Last 30 Days", subtitle: "mvanhorn/last30days-skill", howText: "Vasculha Reddit, X, YouTube e TikTok para mostrar o que as pessoas falaram sobre um assunto no último mês.", when: "Antes de escrever o copy, para ouvir como o público fala do problema.", tech: "Visto em: Reel do lowcodepedro." },
        { num: "4 · Texto e conteúdo", title: "Claude SEO", subtitle: "AgriciDaniel/claude-seo", howText: "Faz uma auditoria completa de SEO de um site em 10 a 15 minutos.", when: "Com o site no ar ou em homologação, antes de publicar.", tech: "Visto em: Reel do wonx.ai." },
        { num: "4 · Texto e conteúdo", title: "Instagram Agent Skill", subtitle: "Jakeschincariol/instagram-agent-skill", howText: "Conjunto de 13 skills que cuidam do seu Instagram. Nada é publicado sem aprovação.", when: "Gestão do perfil, não do site.", tech: "Visto em: Reel do wonx.ai." },
        { num: "5 · Agentes e segurança", title: "Playwright CLI", subtitle: "microsoft/playwright-cli", howText: "Linha de comando de automação de navegador feita para agentes de código: abre páginas, digita, clica e tira prints, gastando menos tokens.", when: "Para o Claude testar o site que ele mesmo construiu, em celular e desktop, antes de entregar.", tech: "Não confunda com: Agent Browser. Playwright CLI é da Microsoft." },
        { num: "5 · Agentes e segurança", title: "Agent Browser", subtitle: "vercel-labs/agent-browser", howText: "Faz o Claude ler a página como texto e clicar no botão certo, para automatizar tarefas no navegador.", when: "Automação de tarefas em sites, mais do que teste do seu próprio site.", tech: "Visto em: Reel do wonx.ai." },
        { num: "5 · Agentes e segurança", title: "Orca", subtitle: "stablyai/orca", howText: "Uma frota de agentes trabalhando ao mesmo tempo usando a assinatura que você já paga. Chama no celular quando precisa de você.", when: "Projeto grande, com várias partes em paralelo.", tech: "Visto em: Reel do lowcodepedro." },
        { num: "5 · Agentes e segurança", title: "T3 Code (app)", subtitle: "pingdotgg/t3code", howText: "Junta Claude Code, Codex e Cursor num app só, com aprovação das ações pelo celular.", when: "Quando você alterna entre agentes de código e quer um painel único.", tech: "Visto em: Reel do wonx.ai." },
        { num: "5 · Agentes e segurança", title: "Security Audit Skill da Cloudflare", subtitle: "cloudflare/security-audit-skill", howText: "Um agente caça a falha e outro tenta derrubar o achado, para reduzir falsos positivos.", when: "Antes de publicar um site com formulário, login ou pagamento.", tech: "Abordagem de dois agentes (distinta da security-audit já instalada)." },
        { num: "5 · Agentes e segurança", title: "Claude BugHunter", subtitle: "elementalsouls/Claude-BugHunter", howText: "Conjunto de 84 skills que fazem o Claude Code agir como red team, procurando falhas de segurança no código.", when: "Auditoria mais agressiva, em código seu.", tech: "Visto em: Reel do wonx.ai." },
        {"num":"1 · Direção visual","title":"unslop","subtitle":"heydamir/unslop","howText":"Skill para Claude que transforma interfaces com cara de IA (vibecoded) em telas com acabamento de design profissional (32k+ estrelas no GitHub).","when":"Quando uma página gerada por IA precisa perder a aparência genérica e ganhar direção visual real.","tech":"JavaScript · 32.6k★ no GitHub · Visto em: Reel DhNirg5qY40"},
        {"num":"6 · UI & Arte Generativa","title":"dimensional-drawing","subtitle":"enesozturk/dimensional-drawing","howText":"Skill para criar desenhos técnicos dimensionais no estilo Apple para componentes de interface.","when":"Documentação visual, showcases de produto, apresentações de design system e heros técnicos.","tech":"HTML/SVG · 2.4k★ no GitHub · Visto em: Reel DhNirg5qY40"},
        {"num":"6 · UI & Arte Generativa","title":"shadcn/ui","subtitle":"shadcn-ui/ui","howText":"Coleção de componentes acessíveis e composáveis (React + Tailwind) que você copia direto para o projeto e personaliza sem ficar preso a uma lib fechada.","when":"Base de qualquer app, dashboard ou landing page moderna em React/Next.js.","tech":"TypeScript · 131k★ no GitHub · ui.shadcn.com"},
        {"num":"6 · UI & Arte Generativa","title":"canvas-ui","subtitle":"DavidHDev/canvas-ui","howText":"Biblioteca de componentes criativos que combina HTML real com efeitos WebGL rodando por cima. Funciona em React, Vue, Svelte e vanilla.","when":"Botões, cards e seções que precisam de efeitos visuais WebGL sem perder SEO ou acessibilidade do HTML.","tech":"TypeScript · 6k★ no GitHub · canvasui.dev"},
        {"num":"6 · UI & Arte Generativa","title":"liquid-glass","subtitle":"bilalgursen/liquid-glass","howText":"Controles de vidro open-source para React: botões, switches e sliders com refração real em lente WebGL e física de mola (spring).","when":"Interfaces inspiradas em Apple Liquid Glass, microinterações táteis e demos premium.","tech":"TypeScript/WebGL · 7.6k★ no GitHub · liquidglass.onemorethink.dev"},
        {"num":"6 · UI & Arte Generativa","title":"looseleaf","subtitle":"kevintngo/looseleaf","howText":"123 componentes acessíveis do shadcn/ui desenhados à mão com estética de papel e rascunho, distribuídos via registro shadcn.","when":"Sites autorais, projetos criativos, educação ou marcas que querem fugir totalmente do visual corporativo limpo.","tech":"TypeScript · shadcn registry · kevintngo.github.io/looseleaf"},
        {"num":"2 · Animação","title":"tegaki","subtitle":"gkurt/tegaki","howText":"Transforma qualquer fonte comum em animação de escrita à mão traço por traço na web (React, Vue, Svelte, Astro, Remotion) via WebAssembly.","when":"Assinaturas animadas, títulos manuscritos em heros e intros editoriais sem desenhar paths SVG manualmente.","tech":"WebAssembly/SVG · CLI npx tegaki · tegaki.ink"},
        {"num":"6 · UI & Arte Generativa","title":"ascii","subtitle":"bas3line/ascii","howText":"Arte ASCII animada para páginas web em TypeScript — roda em React, Next.js, Astro ou com uma única tag HTML.","when":"Sites de tecnologia, developer tools, portfólios minimalistas e estéticas brutalistas/terminal.","tech":"TypeScript · 1.4k★ no GitHub · ascii.rest"},
        {"num":"6 · UI & Arte Generativa","title":"css-doodle","subtitle":"css-doodle/css-doodle","howText":"Web component para arte visual generativa e padrões geométricos usando apenas CSS puro.","when":"Fundos abstratos leves, texturas geométricas e detalhes visuais sem carregar WebGL.","tech":"JavaScript/CSS · 6.1k★ no GitHub · css-doodle.com"},
        {"num":"6 · UI & Arte Generativa","title":"spectral.js","subtitle":"rvanwijnen/spectral.js","howText":"Biblioteca de mistura realista de cores baseada na teoria de Kubelka-Munk (mistura pigmentos como tinta de verdade, evitando tons cinzentos no meio).","when":"Degradês sofisticados, paletas dinâmicas, ferramentas de cor e sites artísticos.","tech":"JavaScript · 1.3k★ no GitHub · spectraljs.com"},
        {"num":"6 · UI & Arte Generativa","title":"glsl-studies","subtitle":"gokayfem/glsl-studies","howText":"Coleção de 1000 estudos procedurais em GLSL ES 3.00 para WebGL2 (tecidos, terreno glacial, óptica atmosférica), cada um com código-fonte e prévia.","when":"Inspiração e base direta de shaders para fundos interativos e efeitos de alto impacto.","tech":"GLSL/WebGL2 · 2.2k★ no GitHub"},
        {"num":"6 · UI & Arte Generativa","title":"maptoposter","subtitle":"originalankur/maptoposter","howText":"Transforma qualquer cidade em pôsteres minimalistas de mapa via código (OpenStreetMap + exportação em alta resolução).","when":"Sites de arquitetura, imóveis, turismo, eventos locais ou peças editoriais com mapas estilizados.","tech":"Python/OpenStreetMap · 14.4k★ no GitHub"},
        {"num":"6 · UI & Arte Generativa","title":"three.js","subtitle":"mrdoob/three.js","howText":"A principal biblioteca 3D em JavaScript para WebGL/WebGPU no navegador.","when":"Qualquer cena 3D interativa, produto girando em 3D, túneis, partículas ou shaders customizados.","tech":"JavaScript/WebGL · 121k★ no GitHub · threejs.org"},
        {"num":"2 · Animação","title":"pixelcore","subtitle":"xikhar/pixelcore","howText":"Agent Skill voltada para criar jogos e animações em pixel art direto com IA.","when":"Mini-jogos interativos, easter eggs retrô, mascotes em pixel art e páginas lúdicas.","tech":"JavaScript · 3.3k★ no GitHub · Visto em: Reel DhNirg5qY40"},
        {"num":"6 · UI & Arte Generativa","title":"anatomy","subtitle":"wheresryan22/anatomy","howText":"Agent Skill para criar ilustrações isométricas detalhadas e interativas de máquinas e sistemas complexos em SVG (com shaders WebGL e efeitos 3D opcionais).","when":"Explicadores visuais técnicos, seções 'Como funciona' de engenharia e produtos complexos.","tech":"JavaScript/SVG · 32.3k★ no GitHub · skills.wheresryan.sh/anatomy"},
        { num: "1 · Direção visual", title: "Stitch Skills", subtitle: "google-labs-code/stitch-skills", simple: "Você descreve a tela e o Stitch, do Google, desenha. A skill traz o desenho para o seu projeto.", ask: "Use as Stitch Skills para desenhar 3 versões da tela inicial de [marca] e passe a escolhida para componentes.", howText: "Coleção do Google Labs que liga o Claude Code ao Stitch, gera telas a partir de texto e converte para código, inclusive componentes React.", when: "Para ver opções de tela rápido, antes de escolher um caminho.", avoid: "Aceitar a primeira tela pronta. Passe por uma skill de direção visual para não ficar genérico.", tech: "Precisa de uma chave do Stitch, guardada fora do projeto. Instalação: npx skills add google-labs-code/stitch-skills. Licença Apache-2.0. Visto em: Reel do nick_saraev.", links: [{ label: "GitHub", url: "https://github.com/google-labs-code/stitch-skills" }, { label: "Reel", url: "https://www.instagram.com/reel/DhQYMHcvjAz/", subtle: true }] },
        { num: "5 · Agentes e segurança", title: "Elephant-Goldfish Model", subtitle: "google/elephant-goldfish-model", simple: "Um elefante que lembra de tudo escreve o plano. Um peixinho sem memória lê e aponta o que ficou confuso.", ask: "/egm:egm Quero planejar [funcionalidade] antes de escrever código.", howText: "Plugin do Google em que um agente com todo o contexto escreve a especificação e revisores sem contexto conferem. Você aprova antes de qualquer código.", when: "Funções com muitas regras: área de cliente, agendamento, pagamento.", avoid: "Para uma landing page simples. O planejamento fica maior que o trabalho.", confuse: "Agent Skills, que cobre o caminho inteiro até publicar. Este cuida só do plano e da revisão.", tech: "Instalação: claude plugin marketplace add google/elephant-goldfish-model e depois claude plugin install egm@egm. Licença Apache-2.0. Visto em: Reel do nick_saraev.", links: [{ label: "Site", url: "https://egm.dev" }, { label: "GitHub", url: "https://github.com/google/elephant-goldfish-model" }, { label: "Reel", url: "https://www.instagram.com/reel/DhQYMHcvjAz/", subtle: true }] },
        { num: "5 · Agentes e segurança", title: "Agent Skills", subtitle: "addyosmani/agent-skills", simple: "Um roteiro de trabalho completo: definir, planejar, construir, testar, revisar e publicar.", ask: "/spec Quero criar [descreva o projeto]. Faça as perguntas que faltam antes de planejar.", howText: "Pacote com 26 skills que se ativam conforme a etapa, com comandos como /spec, /plan, /build, /test, /review e /ship.", when: "Projeto com código de verdade, que vai receber manutenção.", avoid: "Junto com a superpowers, que já faz esse papel. Escolha uma.", tech: "Fica na conta de Addy Osmani no GitHub, e não numa conta do Google, embora o vídeo apresente junto com os plugins do Google. Instalação: npx skills add addyosmani/agent-skills. Licença MIT. Visto em: Reel do nick_saraev.", links: [{ label: "Site", url: "https://skills.addy.ie" }, { label: "GitHub", url: "https://github.com/addyosmani/agent-skills" }, { label: "Reel", url: "https://www.instagram.com/reel/DhQYMHcvjAz/", subtle: true }] },
        { num: "5 · Agentes e segurança", title: "Google Workspace CLI", subtitle: "googleworkspace/cli", simple: "Deixa a IA usar seu Gmail, Drive, Documentos e Agenda por comando.", ask: "Use o Google Workspace CLI, só em modo de leitura, para listar os arquivos da pasta [nome] no Drive.", howText: "Ferramenta de linha de comando com mais de 100 skills para as APIs do Google Workspace.", when: "Buscar fotos e textos do cliente no Drive ou registrar pedidos numa planilha.", avoid: "Dar acesso completo logo no começo. Ela pode enviar e-mail e apagar arquivo em seu nome.", tech: "O repositório do vídeo (gws) é da comunidade. O Google já lançou a versão oficial, gwscli, indicada pelo próprio projeto: npm install -g @googleworkspace/gwscli. Visto em: Reel do nick_saraev.", links: [{ label: "Versão oficial", url: "https://developers.google.com/workspace/guides/workspace-cli" }, { label: "GitHub", url: "https://github.com/googleworkspace/cli" }, { label: "Reel", url: "https://www.instagram.com/reel/DhQYMHcvjAz/", subtle: true }] },
        {
          "num": "1 · Direção visual",
          "title": "Astryx",
          "subtitle": "meta/astryx",
          "simple": "Sistema de design aberto, criado na Meta, com componentes prontos e temas. O Claude monta telas com peças consistentes.",
          "howText": "Sistema de design aberto, criado na Meta, com componentes prontos e temas. O Claude monta telas com peças consistentes.",
          "when": "Em aplicativos e painéis em React que precisam de padrão desde a primeira tela.",
          "avoid": "Usar numa landing page simples, onde ele é peso demais. O projeto ainda está em beta.",
          "ask": "Use o design system Astryx (github.com/meta/astryx) neste projeto. Antes de instalar, diga o que entra, quanto pesa e espere meu ok.",
          "links": [
            {
              "label": "GitHub",
              "url": "https://github.com/meta/astryx"
            },
            {
              "label": "Reel nick_saraev",
              "url": "https://www.instagram.com/reel/Dgc2pEQAIr2/"
            }
          ]
        },
        {
          "num": "1 · Direção visual",
          "title": "21st.dev MCP",
          "subtitle": "21st.dev/mcp",
          "simple": "Dá ao Claude a busca numa biblioteca grande de componentes e modelos prontos.",
          "howText": "Dá ao Claude a busca numa biblioteca grande de componentes e modelos prontos.",
          "when": "Quando você quer um componente bonito sem desenhar do zero.",
          "avoid": "Buscar é grátis, mas pegar o código tem limite diário no plano gratuito. Pede uma chave: crie você mesmo.",
          "ask": "Procure no 21st um componente de [tipo], me mostre três opções e só adicione a que eu escolher, com as cores da minha marca.",
          "links": [
            {
              "label": "Site oficial",
              "url": "https://21st.dev/mcp"
            },
            {
              "label": "Reel nick_saraev",
              "url": "https://www.instagram.com/reel/Dgc2pEQAIr2/"
            }
          ]
        }
      ],
      blocksAfter: [
        {
          type: "table",
          title: "Pirâmide de 40 skills (post do charliehills)",
          note: "Cinco níveis de skills do GitHub escolhidas por estrelas e crescimento. Para site e landing page, os níveis 1 e 2 são os que importam.",
          headers: ["Nível", "Skills", "Situação neste documento"],
          rows: [
            ["1. Visual e voz profissionais (12)", "anthropics/skills, humanizer, hallmark, impeccable, taste-skill, unslop, ui-ux-pro-max-skill, emilkowalski/skills, diagram-design, archify, anatomy, i-have-adhd", "Descritas acima: humanizer, hallmark, unslop, ui-ux-pro-max, emilkowalski, diagram-design, archify. Já instaladas: anthropics/skills, impeccable, taste-skill. Não pesquisadas: anatomy, i-have-adhd"],
            ["2. Crescer e criar (9)", "marketingskills, claude-seo, geo-seo-claude, pm-skills, social-media-skills, hyperframes, video-shotcraft, ffmpeg-skill, gsap-skills", "Descritas acima: claude-seo, hyperframes, video-shotcraft, ffmpeg-skill, gsap-skills. Não pesquisadas: marketingskills, geo-seo-claude, pm-skills, social-media-skills"],
            ["3. Pesquisar qualquer coisa (8)", "graphify, Understand-Anything, obsidian-skills, book-to-skill, notebooklm-py, last30days-skill, academic-research-skills, scientific-agent-skills", "Descrita acima: last30days-skill. Não pesquisadas: as outras sete"],
            ["4. Entregar código confiável (6)", "addyosmani/agent-skills, security-audit-skill, caveman, wshobson/agents, janestreet/agent_skills, Claude-Code-Game-Studios", "Descritas acima: security-audit-skill e addyosmani/agent-skills. Não pesquisadas: as outras quatro"],
            ["5. Trabalhar como dev sênior (5)", "mattpocock/skills (grill-me), ponytail, ECC, superpowers, gstack", "Não pesquisadas (superpowers já aparece no seu Claude)"]
          ]
        },
        {
          type: "table",
          title: "Já instaladas no seu Claude (ficaram de fora)",
          headers: ["Skill", "Observação"],
          rows: [
            ["Impeccable", "Já instalada. Direção e acabamento de interface."],
            ["Taste Skill (design-taste-frontend)", "Já instalada. Sites profissionais com variedade de estrutura."],
            ["frontend-design da Anthropic", "Já instalada."],
            ["security-audit", "Já instalada. A da Cloudflare acima é outra, com dois agentes."],
            ["Seis skills de animação do Reel da joanna.stoffregen", "O vídeo mostra os resultados, mas não diz os nomes. Eles só vêm por mensagem para quem comenta."]
          ]
        }
      ]
    },
    {
      id: "skills-instaladas",
      num: "15",
      short: "Skills instaladas no Claude",
      title: "Skills instaladas no seu Claude",
      pages: "p. 128–134",
      count: "42",
      desc: "Lista das skills que já estão ativas nesta conta, organizadas por tarefa. Para usar uma delas, cite o nome no pedido (por exemplo “use a impeccable”). Lista da conta em 21/12/2026.",
      origin: {
        fields: [
          ["Atualização", "21/12/2026"],
          ["Nota sobre Ponytail", "A Ponytail aparece ativa na conta em dezembro de 2026. Peça a menor mudança que resolve, com “use a ponytail” (ela também aparece na pirâmide de 40 skills, nível 5)."]
        ]
      },
      blocks: [
        {
          type: "table",
          title: "Fluxo sugerido para uma landing page",
          headers: ["Etapa", "Skill", "O que faz nessa etapa"],
          rows: [
            ["1. Direção visual", "antislop, depois design-taste-frontend ou impeccable", "Define o visual e filtra o genérico"],
            ["2. Construção", "frontend-design", "Faz escolhas intencionais de tipografia e layout"],
            ["3. Movimento", "animate", "Cria as animações com decisão de curva, duração e saída"],
            ["4. Revisão do movimento", "review-animations, animation-performance", "Confere qualidade e fluidez"],
            ["5. Copy", "design:ux-copy", "Textos de botão, erro e estados vazios"],
            ["6. Acessibilidade", "design:accessibility-review", "Contraste, teclado e leitor de tela"],
            ["7. Conferir o resultado", "artifact-emulator", "Ver a página como o visitante verá"]
          ]
        },
        {
          type: "table",
          title: "Direção visual e anti genérico",
          headers: ["Skill", "O que faz", "Quando usar", "Não confunda com"],
          rows: [
            ["antislop", "Filtro central contra o visual e o texto de IA. Carrega depois a skill específica (antislop-ui, antislop-layoutmobile, antislop-human, antislop-copywriting ou antislop-code)", "Sempre que construir ou revisar interface ou texto, e quando alguém disser que ficou genérico", "impeccable, que desenha e pole. A antislop filtra"],
            ["design-taste-frontend (Taste Skill)", "Constrói sites de empresa com nível de figma.com e x.ai: texto simples, um sistema, uma seção por tela, fotos reais, uma entrada no hero e um ou dois momentos marcantes. Tem verificador num navegador real", "Landing page, site de empresa, loja, hotel, estúdio, SaaS, jogo", "impeccable. Ambas criam, mas a Taste Skill tem regras mais rígidas de estrutura"],
            ["impeccable", "Projeta, refaz, critica, audita, pole e anima frontends, telas de app e design systems (DESIGN.md)", "Quando já existe algo para refinar, ou para montar um design system", "Hallmark, da aba Skills, que é externa e parecida"],
            ["frontend-design (Anthropic)", "Orienta escolhas intencionais de estética e tipografia, para não sair com cara de modelo padrão", "Base ao construir qualquer interface nova", "design-taste-frontend, que é mais específica"],
            ["apple-design", "Revisor de UI e UX baseado nas diretrizes da Apple (123 páginas) mais um olhar de design autoral. Cobre iOS, Flutter, React Native, macOS, Tauri e Electron", "Auditar apps e telas. Também serve para modo escuro, Liquid Glass, onboarding e formulários", "Skills de site. Esta é mais voltada a app"],
            ["apple-motion-design", "A abordagem da Apple para interface e movimento físico, traduzida para a web: springs, arraste, momentum, materiais translúcidos e tipografia", "Interações por gesto, sheets, transições interruptíveis", "animate, que decide a animação em geral"]
          ]
        },
        {
          type: "table",
          title: "Animação e movimento",
          note: "Decisão rápida: criar usa animate, avaliar o que já existe usa review-animations, achar onde falta movimento usa find-animation-opportunities, corrigir engasgo usa animation-performance.",
          headers: ["Skill", "O que faz", "Quando usar"],
          rows: [
            ["animate", "Constrói uma animação do zero, decidindo na ordem certa: se deve animar, para quê, com qual ferramenta, propriedades, curva, duração, interrupção e saída. Escreve o código", "Pedido de animação, transição ou componente “vivo”"],
            ["review-animations", "Revisa código de movimento com padrão alto: justificativa, easing, duração, origem, interrupção, desempenho e reduced motion. Tende a apontar problemas", "Logo depois de escrever animação nova, ou ao revisar um PR"],
            ["find-animation-opportunities", "Procura lugares que deveriam animar e rejeita os que não devem. Só leitura, propõe valores exatos e não implementa", "“O que dá para animar aqui?”"],
            ["animation-performance", "Mantém a animação dentro do orçamento de quadros: propriedades que não travam, tirar trabalho da thread principal, achar a causa de queda de fps", "Animação travando, ou escolha entre CSS e JS por desempenho"],
            ["animate-expo", "Animações em React Native e Expo (Reanimated, Gesture Handler, Expo Router, haptics)", "Só para apps Expo. Para web use animate"]
          ]
        },
        {
          type: "table",
          title: "Design e produto (plugin design)",
          headers: ["Skill", "O que faz", "Quando usar"],
          rows: [
            ["design:design-critique", "Feedback estruturado sobre usabilidade, hierarquia e consistência", "Ao compartilhar um print, mockup ou link do Figma"],
            ["design:design-system", "Audita, documenta ou amplia um design system", "Conferir nomes e valores soltos, documentar variantes e estados"],
            ["design:design-handoff", "Gera especificação para desenvolvimento: layout, tokens, props, estados, breakpoints e animações", "Design pronto para engenharia"],
            ["design:accessibility-review", "Auditoria WCAG 2.1 AA: contraste, teclado, toque e leitor de tela", "Antes de entregar"],
            ["design:ux-copy", "Escreve ou revisa microcopy, erros, estados vazios e chamadas", "Nomear botões, escrever mensagens"],
            ["design:user-research", "Plano de pesquisa, roteiro de entrevista, teste de usabilidade", "Entender o usuário antes de desenhar"],
            ["design:research-synthesis", "Transforma entrevistas e pesquisas em temas e recomendações", "Depois de coletar dados"]
          ]
        },
        {
          type: "table",
          title: "Vídeo, visual e conferir",
          headers: ["Skill", "O que faz", "Quando usar"],
          rows: [
            ["video-making", "Orienta a criação de um vídeo novo", "Antes de fazer qualquer vídeo. Não serve para editar um arquivo seu"],
            ["artifact-emulator", "Mostra um artefato visual como o usuário vai ver", "Para conferir página, design, deck ou vídeo que você fez"],
            ["dataviz", "Método para gráficos, dashboards e visualizações consistentes, acessíveis, claros e escuros", "Qualquer gráfico ou painel"]
          ]
        },
        {
          type: "table",
          title: "Documentos e arquivos",
          headers: ["Skill", "O que faz"],
          rows: [
            ["docs", "Cria e edita documentos vivos, como este"],
            ["docx", "Cria, lê e edita Word"],
            ["pptx", "Cria e edita PowerPoint"],
            ["xlsx", "Cria e edita planilhas e CSV"],
            ["pdf", "Lê, une, divide e cria PDF"],
            ["pdf-reading e file-reading", "Leem arquivos enviados quando o conteúdo não está visível"],
            ["google-workspace", "Cria e altera Docs, Sheets e Slides no Google Drive"]
          ]
        },
        {
          type: "table",
          title: "Navegador e computador",
          headers: ["Skill", "O que faz", "Quando usar"],
          rows: [
            ["built-in-browser", "Usa o navegador embutido no app do Claude", "Ler páginas, testar o site"],
            ["chrome-browser", "Usa o seu Chrome, com suas contas logadas", "Sites que exigem seu login"],
            ["computer-use", "Controla apps do seu computador", "Tarefas em aplicativos desktop"]
          ]
        },
        {
          type: "table",
          title: "Pesquisa, código e organização",
          headers: ["Skill", "O que faz"],
          rows: [
            ["deep-research", "Pesquisa em várias fontes e escreve um relatório"],
            ["security-audit", "Revisão de segurança de código, APIs e serviços"],
            ["github:github-medcall", "Fluxos de GitHub da MEDCALL e do Ecossistema NOVVA: publicar site, abrir PR, versionar"],
            ["skill-creator", "Cria, melhora e testa skills"],
            ["find-skills", "Procura skills instaláveis para uma necessidade"],
            ["import-memory", "Importa memória de outro assistente"],
            ["morning", "Resumo da manhã em HTML, só quando pedido"],
            ["superpowers (brainstorming, writing-plans, executing-plans, test-driven-development, systematic-debugging, requesting-code-review, receiving-code-review, verification-before-completion, using-git-worktrees, dispatching-parallel-agents, subagent-driven-development, finishing-a-development-branch, writing-skills, diagnosing-superpowers, using-superpowers)", "Conjunto de método de trabalho para desenvolvimento: planejar, testar, depurar, revisar e verificar antes de dar algo como pronto. Cobre processo de dev, não design."]
          ]
        },
        {
          type: "table",
          title: "Seções onde cada uma ajuda",
          headers: ["Seção da página", "Skills instaladas"],
          rows: [
            ["Hero", "antislop, design-taste-frontend, animate"],
            ["Serviços, portfólio, como funciona", "impeccable, frontend-design, animate"],
            ["Números e gráficos", "dataviz"],
            ["Textos e botões", "design:ux-copy, antislop-copywriting"],
            ["Microinterações e gestos", "apple-motion-design, animate, animation-performance"],
            ["Revisão final", "review-animations, design:accessibility-review, design:design-critique, artifact-emulator"]
          ]
        }
      ]
    },
    {
      id: "alternativas",
      num: "17",
      short: "Alternativas gratuitas",
      title: "9 programas de código aberto no lugar de assinaturas",
      pages: "conteúdo novo",
      count: "9",
      desc: "Programas de código aberto que fazem o papel de ferramentas pagas conhecidas. Cada ficha diz também o que o vídeo não conta: licença, custo escondido e se precisa de servidor.",
      origin: {
        fields: [
          ["Vídeo", "Reel de yurigambogi.ia, 44 segundos"],
          ["Como li", "Os pares de programas vêm dos quadros do vídeo. Licença, instalação e limites foram conferidos na página de cada projeto no GitHub em 23/12/2026."]
        ],
        note: "Os preços e a economia total citados no vídeo ficaram de fora porque não foram conferidos.",
        links: [{ label: "Assistir Reel (yurigambogi.ia)", url: "https://www.instagram.com/reel/DgX5CsRp9q9/" }]
      },
      cards: [
        { num: "01", title: "Open Higgsfield", subtitle: "No lugar de Higgsfield", simple: "Um painel único para gerar imagem e vídeo com vários modelos de IA.", howText: "Você escreve o pedido numa barra só, escolhe entre 38 modelos (8 de imagem e 30 de vídeo) e tudo que foi gerado fica guardado numa galeria.", when: "Criar fundo de hero, foto conceitual ou vídeo curto para uma página, comparando modelos.", avoid: "Se você espera gerar sem pagar nada. O painel é grátis, mas ele pede a chave da sua conta na plataforma de geração.", tech: "O projeto se diz aberto, mas não traz arquivo de licença no GitHub. Leia os termos antes de usar o código em trabalho de cliente. Roda no navegador ou com pnpm.", links: [{ label: "Abrir site", url: "https://openhiggsfield.ai" }, { label: "GitHub", url: "https://github.com/wide-trace/open-higgsfield" }] },
        { num: "02", title: "VoiceStudio", subtitle: "No lugar de ElevenLabs", simple: "Gera narração, clona voz e dubla vídeo dentro do seu computador.", howText: "Você baixa o programa, escolhe os modelos de voz e gera o áudio sem mandar o arquivo para a internet. Também transcreve e faz ditado.", when: "Narração de vídeo de apresentação, dublagem de um conteúdo seu ou versão em áudio de um texto.", avoid: "Em trabalho de cliente com a voz padrão, porque esse modelo é só para uso não comercial. E nunca clone a voz de alguém sem autorização.", tech: "Programa em AGPL-3.0. A licença dos modelos é separada: o padrão, OmniVoice, é CC-BY-NC. Confira cada modelo no gerenciador antes de usar.", links: [{ label: "Abrir site", url: "https://voicestudio.sh" }, { label: "GitHub", url: "https://github.com/debpalash/VoiceStudio" }] },
        { num: "03", title: "OpenSEO", subtitle: "No lugar de Semrush", simple: "Mostra que palavras as pessoas buscam e em que posição o seu site aparece.", howText: "Pesquisa palavras-chave, acompanha a posição no Google e pode ser consultado pelo Claude por MCP.", when: "Antes de escrever os textos da página, para usar as palavras que o público usa.", avoid: "Se você quer custo zero. Os dados vêm da DataForSEO, que cobra pelo uso.", tech: "Licença MIT. Roda com Docker ou no Cloudflare. A versão hospedada pelos autores é paga.", links: [{ label: "Abrir site", url: "https://openseo.so" }, { label: "GitHub", url: "https://github.com/every-app/open-seo" }] },
        { num: "04", title: "AppFlowy", subtitle: "No lugar de Notion", simple: "Notas, tarefas e quadros de projeto num aplicativo só.", howText: "Você cria páginas, listas e quadros parecidos com os do Notion, com os dados sob o seu controle.", when: "Guardar briefing, textos, referências e tarefas de cada site.", avoid: "Se a equipe já depende de integrações prontas do Notion.", tech: "Licença AGPL-3.0. Use o aplicativo pronto ou hospede a parte de sincronização no seu servidor.", links: [{ label: "Abrir site", url: "https://appflowy.com" }, { label: "GitHub", url: "https://github.com/AppFlowy-IO/AppFlowy" }] },
        { num: "05", title: "OpenWhispr", subtitle: "No lugar de Wispr Flow", simple: "Você fala e o texto aparece onde o cursor está.", howText: "Aperte um atalho, fale e o que você disse entra em qualquer programa. Pode funcionar só no computador, sem enviar o áudio.", when: "Ditar briefing, resposta de cliente ou pedido longo para a IA.", avoid: "No modo de nuvem, para falar dados pessoais de clientes. Prefira o modo local.", tech: "Licença MIT. Instalador para Windows, macOS e Linux. Os modelos locais são baixados uma vez.", links: [{ label: "Abrir site", url: "https://openwhispr.com" }, { label: "GitHub", url: "https://github.com/OpenWhispr/openwhispr" }] },
        { num: "06", title: "OpenProject", subtitle: "No lugar de Asana", simple: "Organiza tarefas, prazos e quem faz o quê.", howText: "Tem lista de tarefas, quadro, linha do tempo e registro de horas, tudo ligado ao mesmo projeto.", when: "Projetos com várias pessoas e etapas que dependem umas das outras.", avoid: "Se você trabalha só. Uma lista simples resolve com menos trabalho.", tech: "Licença GPL-3.0. A versão gratuita precisa de servidor próprio, por exemplo com Docker.", links: [{ label: "Abrir site", url: "https://www.openproject.org" }, { label: "GitHub", url: "https://github.com/opf/openproject" }] },
        { num: "07", title: "Cal.com (versão aberta: Cal.diy)", subtitle: "No lugar de Calendly", simple: "A pessoa escolhe um horário livre na sua agenda, sem troca de mensagens.", howText: "Você define os dias e horários, manda o link ou coloca a agenda dentro da página, e a reserva entra no calendário.", when: "Botão “Agendar” de landing page de serviço, aula ou consultoria.", avoid: "Usar o Cal.diy num negócio. Os próprios autores recomendam essa versão só para uso pessoal e indicam o Cal.com hospedado para uso comercial.", tech: "O repositório que o vídeo chama de Cal.com agora é o Cal.diy, em licença MIT, sem recursos de equipe e sem versão hospedada.", links: [{ label: "Cal.com", url: "https://cal.com" }, { label: "GitHub do Cal.diy", url: "https://github.com/calcom/cal.diy" }] },
        { num: "08", title: "Chatwoot", subtitle: "No lugar de Intercom", simple: "Junta chat do site, e-mail, Instagram e WhatsApp numa caixa de entrada só.", howText: "O visitante escreve no balão do site e a equipe responde de um painel, junto com as mensagens dos outros canais.", when: "Site com muitas dúvidas antes da compra e mais de uma pessoa atendendo.", avoid: "Se ninguém vai responder na hora. Um botão de WhatsApp é mais honesto.", tech: "Licença MIT, menos a pasta enterprise. Precisa de servidor próprio ou do plano hospedado. O balão é um script externo: libere o endereço dele no arquivo _headers do site.", links: [{ label: "Abrir site", url: "https://www.chatwoot.com" }, { label: "GitHub", url: "https://github.com/chatwoot/chatwoot" }] },
        { num: "09", title: "Cap", subtitle: "No lugar de Loom", simple: "Grava a tela com a sua câmera no canto e gera um link para mandar.", howText: "Você grava, corta as pontas e compartilha. Também dá para guardar o vídeo só no computador.", when: "Mostrar a prévia de um site ao cliente ou gravar a seção “como funciona”.", avoid: "Gravar tela com senha ou dado de cliente à vista.", tech: "Licença AGPL-3.0, com partes em MIT. Aplicativo para Windows, macOS e Linux. O link usa a nuvem deles, o seu armazenamento ou o seu servidor.", links: [{ label: "Baixar", url: "https://cap.so/download" }, { label: "GitHub", url: "https://github.com/CapSoftware/Cap" }] }
      ],
      blocks: [
        {
          type: "table",
          title: "Qual dá para usar hoje, sem servidor",
          headers: ["Programa", "Como começar", "O que pode custar"],
          rows: [
            ["OpenWhispr", "Instalar no computador", "Nada no modo local"],
            ["Cap", "Instalar no computador", "Compartilhar pela nuvem deles pode ter limite de plano"],
            ["VoiceStudio", "Instalar no computador", "Nada para uso pessoal; confira a licença do modelo para uso comercial"],
            ["AppFlowy", "Instalar no computador", "Sincronizar pela nuvem deles pode ter limite de plano"],
            ["Open Higgsfield", "Abrir no navegador", "Cada imagem ou vídeo gerado, na sua conta da plataforma"],
            ["OpenSEO", "Docker ou Cloudflare", "Os dados da DataForSEO"],
            ["OpenProject", "Servidor próprio", "O servidor"],
            ["Chatwoot", "Servidor próprio", "O servidor"],
            ["Cal.diy", "Servidor próprio, só uso pessoal", "O servidor"]
          ]
        },
        {
          type: "callout",
          title: "Cuidados",
          items: [
            "Código aberto não é sinônimo de custo zero. Some servidor, chave de serviço e o seu tempo de manutenção.",
            "Quem hospeda cuida da segurança: atualização, cópia de segurança e senha forte ficam por sua conta.",
            "Baixe só do site oficial ou do repositório indicado na ficha. Programas famosos têm cópias falsas.",
            "Antes de guardar dados de clientes, confirme onde eles ficam e quem tem acesso.",
            "Para achar outras opções, procure no GitHub o nome da ferramenta seguido de “open source” e confira a data da última atualização."
          ]
        },
        {
          type: "prompt",
          title: "Prompt para avaliar antes de trocar",
          label: "Alternativa gratuita",
          text: `Quero trocar [ferramenta paga] por [alternativa de código aberto].
Eu uso a ferramenta para: [liste as 3 funções que você mais usa].

Leia o README e a licença no repositório oficial e responda em português simples:
1. As 3 funções que eu uso existem nela? O que falta?
2. Posso usar em trabalho comercial?
3. Preciso de servidor, chave paga ou placa de vídeo? Qual o custo por mês?
4. Quando foi a última atualização?
5. Como levo meus dados para lá, e como saio se não gostar?

Diga a fonte de cada resposta. Não instale nada antes de eu confirmar.`
        }
      ]
    },
    {
      id: "video",
      num: "18",
      short: "Vídeo com IA",
      title: "Editor de vídeo com o Claude: 5 passos e 6 decisões",
      pages: "conteúdo novo",
      count: "19",
      desc: "Um jeito de editar vídeo conversando com o Claude Code: você grava, ele corta os erros, propõe as cenas, monta e guarda o processo para o próximo vídeo. No começo, o guia para vídeos animados de nível cinema, e no fim as oito cenas que dão esse acabamento. Depois dos passos, seis decisões de edição que tiram a cara de vídeo feito por IA.",
      origin: {
        fields: [
          ["Os 5 passos", "Reel de chase.h.ai, 1 min 52 s"],
          ["As 6 decisões", "Reel de osantosslucas, 22 de dezembro de 2026, 1 min 39 s. Ele mostra um vídeo todo em preto e branco, feito com a skill de edição dele, que passou por cinco versões."],
          ["Como li", "Legenda e quadros do vídeo. Os pedidos prontos foram escritos para o Ref, em português, seguindo a ideia de cada passo."]
        ],
        links: [{ label: "Assistir Reel (chase.h.ai)", url: "https://www.instagram.com/reel/DhNknrdgPp3/" }, { label: "Assistir Reel (osantosslucas)", url: "https://www.instagram.com/reel/DhQygU6o78e/" }]
      },
      first: [{"type":"callout","title":"Como fazer um vídeo de nível cinema com o Claude","items":["O Claude escreve e anima as cenas em código, confere quadro a quadro e exporta. Ele não filma, e imagens, voz e música vêm de outro lugar.","No vídeo do relógio, a tela do autor mostra Claude Code com o modelo Opus 5.6, um projeto de motion com um estilo “documentário” estudado antes, pelo menos 5 versões e conferência a cada meio segundo. O vídeo final tem cerca de 1 min 30 s.","As skills e os agentes que ele usa não aparecem no vídeo. A lista abaixo é a recomendação do Ref para chegar a um resultado parecido.","Espere várias rodadas. Qualidade assim vem de revisar e ajustar, não de um pedido só."]},{"type":"table","title":"O que você precisa","headers":["Peça","Para quê","Onde conseguir"],"rows":[["Claude Code","Escreve, anima, confere e exporta","O mesmo que você já usa"],["HyperFrames (skill)","Cenas feitas em página web viram MP4","Gratuito, licença Apache 2.0. Pede Node 22.19+ e FFmpeg"],["Remotion (alternativa)","Vídeo feito em React","Grátis para pessoa ou empresa de até 3 pessoas; acima disso é pago"],["faster-whisper","Marca o tempo de cada palavra falada","Gratuito (MIT), roda em Python"],["Imagens","Objeto, miniaturas, texturas","Fotos suas, ou IA como o Gemini. O Claude escreve os prompts"],["Voz","Narração que comanda o ritmo","Grave a sua, ou use uma voz de IA com licença de uso"],["Música e efeitos","Clima e impacto em cada movimento","Somente com licença para uso comercial"]]},{"type":"prompt","label":"Pedido mestre: fazer o filme","text":"Quero um vídeo de [duração] em [deitado 16:9 ou em pé 9:16] contando [assunto] para [público]. Siga estas etapas e pare para eu aprovar cada uma: 1) pesquise e confira os fatos, com as fontes; 2) escreva o roteiro de narração em frases curtas; 3) faça o guia de estilo: cores, fontes, tipo de imagem e tipo de movimento; 4) monte o storyboard: cena, fala, o que aparece, como entra e como vira a próxima; 5) liste as imagens que faltam e escreva o prompt de cada uma; 6) com a narração gravada, marque o tempo de cada palavra; 7) anime uma cena de teste; 8) só depois anime o resto, um arquivo por cena; 9) confira um quadro a cada meio segundo: texto cortado, texto sobre o objeto, área segura, piscadas; 10) exporte uma cópia leve para eu ver no celular e outra em qualidade cheia. Não invente fato, número nem documento."}],
      cards: [
        { num: "Passo 1", title: "Preparar as pastas e as ferramentas", simple: "Arrume a mesa antes de cozinhar: um lugar para cada arquivo e as ferramentas à mão.", steps: ["Crie uma pasta para o projeto com três subpastas: gravação original, referências e imagens de apoio.", "O Claude confere se as quatro ferramentas estão instaladas e avisa o que falta.", "Um teste curto mostra se tudo funciona antes de mexer no vídeo de verdade."], when: "Uma vez só, antes do primeiro vídeo.", avoid: "Colocar a única cópia da gravação na pasta. Guarde outra em um lugar separado.", tech: "HyperFrames (gráficos), faster-whisper (transcrição), FFmpeg (corte e junção), Playwright (conferir os quadros)", ask: `Monte um projeto de edição de vídeo na pasta [caminho], no [Windows ou Mac].
1. Crie as subpastas "original", "referencias" e "apoio". Nunca altere nem apague nada em "original".
2. Verifique se HyperFrames, faster-whisper, FFmpeg e Playwright estão instalados. Liste o que falta e peça minha confirmação antes de instalar.
3. Faça um teste com [vídeo curto]: transcreva, corte 5 segundos, coloque um título e tire uma foto de um quadro.
4. Mostre as pastas criadas, a foto do teste e o que não funcionou.`, links: [{ label: "HyperFrames", url: "https://github.com/heygen-com/hyperframes" }, { label: "faster-whisper", url: "https://github.com/SYSTRAN/faster-whisper" }] },
        { num: "Passo 2", title: "Fazer o corte bruto", simple: "Tira os silêncios e as frases erradas, e deixa você desfazer qualquer corte.", steps: ["O Claude transcreve a gravação com o tempo de cada palavra.", "Ele marca silêncios, repetições e tomadas ruins, e monta uma versão limpa.", "Um tocador simples mostra o som em ondas. Você arrasta as pontas ou devolve o que foi cortado."], when: "Vídeos falados: aula, depoimento, apresentação de serviço.", avoid: "Cortar toda pausa. Algumas dão peso ao que foi dito.", tech: "Transcrição por palavra; lista de cortes num arquivo separado; tocador local em HTML ligado à lista", ask: `Transcreva [nome do arquivo], na pasta "original", com o tempo de cada palavra.
Monte um corte bruto:
1. Retire silêncios longos, falsos começos e frases repetidas. Quando eu repetir uma frase, fique com a última tomada completa.
2. Mantenha as pausas que dão ênfase e marque os cortes em que você ficou em dúvida.
3. Crie um tocador local com o vídeo, a onda do som e as pontas de cada trecho para eu arrastar, dividir, desfazer e restaurar.
4. Salve a lista de cortes num arquivo separado, sem mexer no original.
Espere minha aprovação antes de seguir.`, links: [{ label: "FFmpeg", url: "https://ffmpeg.org" }] },
        { num: "Passo 3", title: "Planejar as cenas", simple: "Um rascunho do que aparece na tela em cada frase, antes de gastar tempo montando.", steps: ["A fala aprovada é dividida em trechos, um para cada ideia.", "Para cada trecho, o Claude propõe o texto, a imagem e o movimento.", "Você aprova ou troca olhando o quadro, enquanto ainda é barato mudar."], when: "Sempre que o vídeo tiver texto, gráfico ou imagem por cima da fala.", avoid: "Encher todos os trechos. Deixe momentos só com a pessoa falando.", tech: "Página HTML local com um cartão por trecho, ligada às palavras da transcrição e não ao segundo", ask: `Com o corte bruto aprovado, crie um roteiro visual em uma página local.
1. Divida a transcrição por ideia. Em cada trecho mostre: a frase, o que aparece na tela e como se mexe.
2. Use [referência ou identidade da marca] para cor, fonte e ritmo.
3. Prenda cada cena às palavras em que ela começa, para acompanhar se o corte mudar.
4. Deixe pelo menos um terço do vídeo sem nada por cima da fala.
5. Aponte onde falta foto, vídeo ou dado real. Não invente números.
Atualize a página conforme eu pedir e espere minha aprovação.` },
        { num: "Passo 4", title: "Montar cena por cena", simple: "Cada cena é um arquivo. Mudou uma, só ela é refeita.", steps: ["Cada cena aprovada vira um pedaço de vídeo separado.", "O Claude junta os pedaços com a fala.", "Quando você pede um ajuste, ele refaz só aquela cena e junta de novo."], when: "Vídeos com mais de três cenas ou com várias versões do começo.", avoid: "Pedir “refaça tudo” por causa de um detalhe. Diga o número da cena.", tech: "HyperFrames para as cenas; FFmpeg para juntar; guardar cada cena pronta com um nome fixo", ask: `Monte o vídeo a partir do corte e do roteiro aprovados, em [formato, por exemplo 1080x1920 a 30 quadros por segundo].
1. Gere cada cena como um arquivo separado, com um número fixo, e guarde as que já estão prontas.
2. Junte tudo com a fala e confira se imagem e som continuam no tempo certo em cada emenda.
3. Quando eu pedir uma mudança, refaça só a cena afetada.
4. Tire uma foto do meio de cada cena e confira se há texto cortado ou cobrindo o rosto.
Mostre a prévia antes da versão final.`, links: [{ label: "HyperFrames", url: "https://github.com/heygen-com/hyperframes" }] },
        { num: "Passo 5", title: "Guardar o processo como skill", simple: "Ensina o Claude a repetir o mesmo processo no próximo vídeo, com o seu estilo.", steps: ["O que funcionou vira uma skill com os quatro passos.", "Fonte, cor, legenda e movimento ficam guardados como modelo da marca.", "No próximo vídeo, você cita o nome da skill e entrega a gravação."], when: "Depois do primeiro vídeo aprovado.", avoid: "Guardar o assunto do vídeo junto com o estilo. Só o processo deve se repetir.", tech: "Arquivo SKILL.md em .claude/skills, com os scripts que funcionaram e um arquivo de modelo visual", ask: `Transforme este processo de edição numa skill do projeto chamada [nome].
1. Inclua os passos: corte bruto, roteiro visual, montagem por cena e conferência, com as paradas para minha aprovação.
2. Reaproveite os scripts que funcionaram.
3. Guarde fontes, cores, legenda e movimento como o modelo [nome do estilo], separado do conteúdo deste vídeo.
4. Teste a skill com [outra gravação] e me mostre só o corte bruto.` },
        { num: "Decisão 1", difficulty: "Baixa", title: "Ilustre a ideia e não a palavra", subtitle: "Decisão de edição", simple: "Se a frase fala de tempo, não precisa aparecer um relógio. Mostre o que a frase inteira quer dizer.", steps: ["Leia a frase toda e escreva a ideia dela em poucas palavras.", "Escolha uma imagem que faça sentido mesmo sem o som.", "Se a imagem só repete uma palavra, tire. A fala sozinha é melhor."], when: "Em todo vídeo com gráficos por cima da fala. É o erro que mais entrega o uso de IA.", avoid: "Um desenho para cada palavra. Cansa e tira a atenção da mensagem.", tech: "No roteiro visual, inclua uma coluna “ideia da frase” antes da coluna “o que aparece”", ask: `Revise o roteiro visual deste vídeo.
Para cada trecho, escreva: a frase falada, a ideia da frase em até 8 palavras e a imagem que prova essa ideia.
- Marque toda imagem que só repete uma palavra dita e proponha outra, ou nenhuma.
- Deixe pelo menos um terço do vídeo sem nada por cima da fala.
Mostre a tabela antes de mexer nas cenas.`, links: [{ label: "Assistir Reel (osantosslucas)", url: "https://www.instagram.com/reel/DhQygU6o78e/" }] },
        { num: "Decisão 2", difficulty: "Baixa", title: "Segure a última palavra", subtitle: "Decisão de edição", simple: "A legenda não pode contar o final antes da voz. A palavra importante só aparece quando é falada.", steps: ["A frase entra aos poucos, junto com a voz.", "A palavra do desfecho fica escondida.", "Ela aparece no instante exato em que é dita."], when: "Piada, revelação de preço, resultado, virada na história.", avoid: "Esconder palavra em aviso importante ou em preço que a pessoa precisa conferir.", tech: "Tempo por palavra vindo da transcrição. A palavra-chave entra em um elemento separado", ask: `Ajuste as legendas do vídeo [arquivo].
- Use o tempo de cada palavra da transcrição.
- Em cada frase com surpresa, segure a palavra do desfecho até o instante em que ela é falada.
- Liste as frases em que você fez isso e a palavra segurada, para eu conferir.
- Nas outras frases, a legenda aparece em blocos de 2 a 4 palavras.` },
        { num: "Decisão 3", difficulty: "Média", title: "Objeto que vira outro", subtitle: "Decisão de edição", simple: "Em vez de corte, o objeto da cena se transforma no objeto da próxima. O vídeo parece uma coisa só.", steps: ["O celular gira e vira uma nota de dinheiro.", "A nota entra na maquininha, que solta o recibo.", "O recibo dobra até virar um quadrado, e o quadrado vira um cubo."], when: "Explicações com várias etapas e vídeos sem muita filmagem.", avoid: "Forçar uma ligação sem sentido. Se os objetos não têm relação, use corte seco.", tech: "Os dois objetos dividem posição, tamanho e ângulo no quadro da troca. O giro ou o desfoque esconde a emenda", ask: `Planeje as passagens entre as cenas deste vídeo usando objetos.
- Liste o objeto principal de cada cena, na ordem.
- Para cada troca, diga como um objeto vira o próximo: gira, dobra, encaixa, aproxima ou enche a tela.
- Os dois precisam estar na mesma posição e no mesmo tamanho no instante da troca.
- Onde não houver ligação natural, use corte seco e me avise.
Mostre a lista antes de animar.` },
        { num: "Decisão 4", difficulty: "Alta", title: "3D que explica", subtitle: "Decisão de edição", simple: "O objeto em 3D se abre para mostrar o que tem dentro. Girar sozinho não diz nada.", steps: ["O objeto aparece inteiro e a pessoa reconhece.", "Ele se abre ou se desmonta.", "O que está dentro responde à frase que está sendo falada."], when: "Mostrar o que existe por trás de um produto, de um preço ou de um método.", avoid: "Cubo, esfera ou logo girando só para parecer moderno.", tech: "Formas simples em three.js ou CSS 3D, com luz e sombra. Não precisa de programa de modelagem", ask: `Crie uma cena em 3D que explique a frase “[frase]”.
- Objeto: [objeto conhecido do público].
- Ele aparece inteiro, se abre em até 1 segundo e mostra [o que está dentro].
- Use formas simples, uma luz principal e uma sombra no chão, em até 3 cores.
- O movimento para quando a informação aparece, para dar tempo de ler.
- Se a mesma ideia funcionar em 2D, me diga antes de começar.` },
        { num: "Decisão 5", difficulty: "Baixa", title: "Legenda em dois pesos", subtitle: "Decisão de edição", simple: "A frase em letra fina e a palavra que importa em letra grossa. O olho vai direto ao ponto.", steps: ["De duas a quatro palavras por vez na tela.", "Só uma delas em negrito.", "Elas sobem de trás de uma linha invisível, junto com a voz."], when: "Vídeos falados que muita gente assiste sem som.", avoid: "Palavra colorida, emoji e contorno, tudo junto. Escolha um destaque só.", tech: "Uma família de fonte com pesos 300 e 700. Entrada com translateY dentro de uma máscara, em 0,2 s", ask: `Crie as legendas do vídeo [arquivo] em dois pesos.
- Fonte [nome]: peso 300 para a frase e 700 para a palavra principal.
- De 2 a 4 palavras por vez, com só uma em destaque.
- Entram subindo de uma máscara em 0,2 s, no tempo da fala.
- Ficam na mesma altura, sem cobrir o rosto, dentro da área segura de [Reels ou vídeo deitado].
- Contraste de 4,5 para 1. Se o fundo variar, escureça a imagem atrás em vez de colocar contorno.` },
        { num: "Decisão 6", difficulty: "Baixa", title: "Som no ponto certo", subtitle: "Decisão de edição", simple: "Cada movimento importante tem um som curto que cai exatamente junto com ele.", steps: ["Escolha poucos momentos: a troca de cena, o objeto que encaixa, o texto que bate.", "Cada som combina com o material: papel, metal, tecla.", "O volume fica abaixo da voz.", "Um segundo de silêncio antes da frase mais importante aumenta o peso dela."], when: "Na última etapa, com o corte e as cenas já aprovados.", avoid: "Som em todo movimento. O ouvido cansa antes do olho.", tech: "Lista de sons com o tempo de cada um. FFmpeg para misturar, com a voz sempre à frente", ask: `Monte a trilha de efeitos do vídeo [arquivo].
- Liste até [12] momentos que merecem som, com o tempo e o motivo.
- Para cada um, sugira o tipo de som conforme o material do objeto.
- Use só os arquivos da pasta [sons], que têm licença. Diga o que falta em vez de baixar.
- O som começa no mesmo quadro do movimento e fica abaixo da voz.
- Deixe um instante de silêncio antes de “[frase principal]”.
Espere minha aprovação da lista antes de misturar.` },
        {"num":"Cena 1","title":"Um objeto conta a história","simple":"Um relógio abre o filme, reaparece no meio e fecha. Tudo gira em volta dele.","steps":["Escolha o objeto que representa o assunto.","Faça ele voltar nos momentos de virada.","Termine na mesma imagem do começo."],"when":"História de marca, produto ou pessoa.","avoid":"Trocar de assunto visual a cada frase.","tech":"Uma imagem de alta qualidade do objeto, reaproveitada em várias cenas.","ask":"Neste roteiro, escolha um objeto que represente a história, mostre onde ele reaparece e faça o fim voltar à imagem do começo.","links":[{"label":"Vídeo","url":"https://www.instagram.com/reel/DhfeBCDNN2U/"},{"label":"HyperFrames","url":"https://github.com/heygen-com/hyperframes"}]},
        {"num":"Cena 2","title":"Palavras que entram com a voz","simple":"Cada palavra aparece na hora em que é falada, posicionada ao lado do objeto, sem cobrir.","steps":["Transcreva a narração com o tempo de cada palavra.","Divida a frase em dois lados do objeto.","Mostre só o que já foi dito."],"when":"Qualquer vídeo narrado.","avoid":"Legenda parada embaixo o tempo todo, ou texto que adianta o final.","tech":"faster-whisper para os tempos; texto animado em HTML.","ask":"Use os tempos de cada palavra da narração para o texto entrar junto com a voz, em volta do objeto, sem cobrir nada e dentro da área segura.","links":[{"label":"Vídeo","url":"https://www.instagram.com/reel/DhfeBCDNN2U/"},{"label":"HyperFrames","url":"https://github.com/heygen-com/hyperframes"}]},
        {"num":"Cena 3","title":"Forma que vira a próxima cena","simple":"Uma pílula clara com o relógio dentro desliza, escurece e cresce até virar a cena seguinte.","steps":["Escolha uma forma presente nas duas cenas.","Anime tamanho, cor e posição.","Só então troque o conteúdo."],"when":"Ligar duas ideias sem corte seco.","avoid":"Usar em toda passagem: cansa.","tech":"Máscara ou elemento que escala, com curva de entrada e saída suave.","ask":"Na passagem da cena [A] para a [B], em vez de cortar, faça [forma] deslizar, mudar de cor e crescer até virar a cena B.","links":[{"label":"Vídeo","url":"https://www.instagram.com/reel/DhfeBCDNN2U/"},{"label":"HyperFrames","url":"https://github.com/heygen-com/hyperframes"}]},
        {"num":"Cena 4","title":"Palavra gigante como cenário","simple":"O nome ocupa a tela atrás da pessoa; em outro momento, um valor conta até $189.000.","steps":["Reserve para um nome ou número importante.","Coloque o recorte da pessoa na frente.","Deixe o número subir e parar."],"when":"Apresentar alguém, um marco, um preço.","avoid":"Número inventado ou tela inteira gritando o tempo todo.","tech":"Texto grande atrás de uma imagem sem fundo; contador animado.","ask":"Quando a narração disser [nome ou número], mostre em tamanho gigante atrás de [imagem recortada], com contagem até o valor. Use só dados conferidos.","links":[{"label":"Vídeo","url":"https://www.instagram.com/reel/DhfeBCDNN2U/"},{"label":"HyperFrames","url":"https://github.com/heygen-com/hyperframes"}]},
        {"num":"Cena 5","title":"Miniaturas que encenam a ação","simple":"Bonequinhos em fila, peças como guardas e fileiras de figuras mostram o que a voz conta.","steps":["Defina um estilo de miniatura só.","Gere as imagens com a mesma luz e ângulo.","Anime a câmera e a entrada de cada peça."],"when":"Contar o que não tem foto: filas, fugas, processos.","avoid":"Misturar estilos de imagem diferentes.","tech":"Imagens geradas por IA ou 3D, animadas por código.","ask":"Para as cenas sem foto real, escreva prompts de imagem de miniaturas no mesmo estilo, luz e ângulo, e diga como cada uma se move.","links":[{"label":"Vídeo","url":"https://www.instagram.com/reel/DhfeBCDNN2U/"},{"label":"HyperFrames","url":"https://github.com/heygen-com/hyperframes"}]},
        {"num":"Cena 6","title":"Arquivo e documento em movimento","simple":"Gaveta de arquivo que abre, pasta marcada como secreta, fotos antigas e uma data circulada à mão.","steps":["Junte material que você pode usar.","Aproxime devagar.","Desenhe círculos e sublinhados na hora da fala."],"when":"Documentário, história da empresa, antes e depois.","avoid":"Foto de terceiros sem autorização, ou imagem gerada passando por registro real.","tech":"Zoom lento, camadas e traço SVG desenhado.","ask":"Monte uma cena de arquivo com [fotos e documentos meus]: aproximação lenta e a data circulada quando for falada. Marque o que for imagem criada por IA.","links":[{"label":"Vídeo","url":"https://www.instagram.com/reel/DhfeBCDNN2U/"},{"label":"HyperFrames","url":"https://github.com/heygen-com/hyperframes"}]},
        {"num":"Cena 7","title":"Cor só no momento forte","simple":"O filme é quase preto e branco, e o vermelho aparece nas viradas.","steps":["Defina uma base neutra.","Escolha uma única cor.","Use em poucos momentos."],"when":"Criar tensão e marcar o que importa.","avoid":"Cor em todo quadro, que perde o efeito.","tech":"Variáveis de cor por cena.","ask":"Faça o vídeo em tons neutros e use [a cor da marca] só em [dois ou três] momentos de virada.","links":[{"label":"Vídeo","url":"https://www.instagram.com/reel/DhfeBCDNN2U/"},{"label":"HyperFrames","url":"https://github.com/heygen-com/hyperframes"}]},
        {"num":"Cena 8","title":"Recapitulação no final","simple":"Os cartões das cenas principais se juntam em volta do objeto antes do fim.","steps":["Guarde uma miniatura de cada momento forte.","Reúna em volta do objeto.","Feche com a frase final."],"when":"Vídeos acima de um minuto.","avoid":"Repetir o vídeo inteiro.","tech":"Reaproveitar os quadros já renderizados.","ask":"No final, reúna miniaturas das cenas principais em volta do objeto e feche com [frase final].","links":[{"label":"Vídeo","url":"https://www.instagram.com/reel/DhfeBCDNN2U/"},{"label":"HyperFrames","url":"https://github.com/heygen-com/hyperframes"}]}
      ],
      blocks: [
        {
          type: "table",
          title: "As quatro ferramentas e o papel de cada uma",
          headers: ["Ferramenta", "O que faz", "Equivale a"],
          rows: [
            ["HyperFrames", "Transforma código de página em cenas de vídeo", "O programa de animação"],
            ["faster-whisper", "Escreve o que foi falado, com o tempo de cada palavra", "O transcritor"],
            ["FFmpeg", "Corta, junta e exporta", "A tesoura e a cola"],
            ["Playwright", "Abre a cena e tira uma foto para conferir", "O revisor"]
          ]
        },
        {
          type: "callout",
          title: "Cuidados",
          items: [
            "Trabalhe sempre em cópia. A gravação original não deve ser alterada.",
            "Aprove o corte antes das cenas. Mudar a fala depois desloca tudo.",
            "Para usar o vídeo no site, exporte uma versão leve, sem som, com imagem de capa e botão de pausar.",
            "Depoimento de cliente só com autorização por escrito, e sem cortes que mudem o sentido."
          ]
        },
        {"type":"table","title":"Instalar (peça ao Claude e confirme antes)","headers":["O que","Comando"],"rows":[["HyperFrames, passo 1","claude plugin marketplace add heygen-com/hyperframes"],["HyperFrames, passo 2","claude plugin install hyperframes@hyperframes"],["Skills do Remotion","npx skills add remotion-dev/skills"],["Transcrição","pip install faster-whisper"],["FFmpeg","Peça: instale o FFmpeg neste computador e confira se funciona"]]},
        {"type":"table","title":"Equipe de agentes (opcional, para vídeos longos)","headers":["Agente","Tarefa"],"rows":[["Pesquisador","Junta os fatos com as fontes e aponta o que não conseguiu confirmar"],["Diretor de arte","Define o guia de estilo e o storyboard"],["Animadores","Um por bloco de cenas, todos seguindo o mesmo guia"],["Revisor","Olha os quadros exportados e lista defeitos, sem corrigir"]]},
        {"type":"prompt","label":"Criar os agentes","text":"Crie neste projeto, em .claude/agents/, quatro agentes: pesquisador, diretor-de-arte, animador e revisor-de-video. O revisor só aponta defeitos, com o segundo exato e a foto do quadro. Mostre os arquivos antes de usar."},
        {"type":"prompt","label":"Estudar o estilo de um vídeo de referência","text":"Estude o vídeo de referência em [arquivo]. Extraia um quadro a cada meio segundo e descreva o estilo: cores, fontes, tamanho dos textos, como entram e saem, passagens entre cenas, ritmo e sons. Salve como guia em estilos/[nome].md. Use como inspiração: não copie imagens, textos nem marcas."},
        {"type":"prompt","label":"Guardar o estilo para os próximos","text":"O vídeo foi aprovado. Transforme este processo e este estilo em uma skill do projeto, com o guia visual, os tempos de animação, as cenas reaproveitáveis e a lista de conferência."}
      ]
    },
    {
      id: "economia",
      num: "19",
      short: "Economia de tokens",
      title: "15 hábitos para gastar menos com a IA",
      pages: "conteúdo novo",
      count: "15",
      desc: "O limite do seu plano é gasto em tokens, os pedacinhos de texto que a IA lê e escreve. Aqui estão os hábitos que mais economizam ao criar uma landing page, sem piorar o resultado. Quando há número, a fonte está na ficha.",
      origin: {
        fields: [
          ["Pesquisa", "Dezembro de 2026, em guias oficiais do Claude e em textos de engenheiros conhecidos: Simon Willison, Addy Osmani e a equipe da HumanLayer."],
          ["Como escrevi", "Resumo com palavras próprias, voltado para criar páginas. As fichas que vieram de um guia ou estudo trazem o link da fonte."],
          ["Validade", "Comandos e limites mudam. Na dúvida, vale o guia oficial."]
        ],
        links: [
          { label: "Guia oficial de custos", url: "https://code.claude.com/docs/en/costs" },
          { label: "Sessões que rendem mais (Anthropic)", url: "https://claude.com/blog/maximizing-the-value-of-your-claude-code-sessions" },
          { label: "Engenharia de contexto (Anthropic)", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
          { label: "Skills, por Simon Willison", url: "https://simonwillison.net/2025/Oct/16/claude-skills/" },
          { label: "Bom CLAUDE.md (HumanLayer)", url: "https://www.humanlayer.dev/blog/writing-a-good-claude-md" },
          { label: "AGENTS.md, por Addy Osmani", url: "https://addyosmani.com/agents/15-agents-md/" }
        ]
      },
      cards: [
        { num: "Base", title: "O que é um token", simple: "É um pedacinho de palavra. A IA lê e escreve em pedacinhos, e cada um conta no seu limite.", steps: ["Tudo que entra conta: seu pedido, os arquivos lidos, as fotos e a conversa inteira até ali.", "Tudo que sai conta mais: escrever custa cerca de cinco vezes o que custa ler.", "A cada mensagem, a conversa toda é relida. Por isso a décima pergunta gasta mais que a primeira.", "O espaço onde tudo isso fica se chama contexto. Contexto cheio também piora a atenção da IA."], when: "Leia esta ficha primeiro. As outras 14 são consequência dela.", avoid: "Achar que economizar é escrever pedidos curtos. O pedido é a menor parte. O que pesa é o que a IA precisa ler e refazer.", ask: "Use /context e me explique, em português simples, o que está ocupando esta conversa e o que eu poderia tirar sem perder nada.", links: [{ label: "Guia da Anthropic", url: "https://claude.com/blog/maximizing-the-value-of-your-claude-code-sessions" }] },
        { num: "Conversa", title: "Um assunto por conversa", simple: "Terminou a página? Abra outra conversa. Assunto velho é relido a cada mensagem nova.", steps: ["Um projeto, ou uma etapa grande dele, por conversa.", "Mudou de assunto: abra uma conversa nova ou digite /clear.", "É o mesmo assunto, mas ficou longo: digite /compact e diga o que guardar.", "Antes de trocar, peça um resumo do que foi decidido e salve num arquivo do projeto."], when: "Sempre. É o hábito mais simples e um dos que mais economizam.", avoid: "Usar a mesma conversa por dias para site, planilha e e-mail.", ask: "Vamos encerrar esta etapa. Escreva em DECISOES.md, em até 20 linhas: o que está pronto, o que foi decidido e por quê, o que falta e quais arquivos importam. Vou continuar numa conversa nova a partir desse arquivo.", links: [{ label: "Guia oficial de custos", url: "https://code.claude.com/docs/en/costs" }] },
        { num: "Pedido", title: "Pedido com endereço", simple: "Diga o lugar exato da mudança. Pedido vago faz a IA abrir a casa toda para achar uma lâmpada.", steps: ["Diga onde: a página, a seção e, se souber, o arquivo.", "Diga o que está errado e como fica quando estiver certo.", "Diga o que não pode mudar.", "Junte de três a cinco ajustes da mesma seção num pedido só."], when: "Ajustes, correções e trocas de texto.", avoid: "“Melhore o site.” Serve para pedir ideias, mas não para pedir mudanças.", ask: `Na página [endereço], seção [nome], faça só isto:
1. [mudança] e, quando estiver certo, deve ficar assim: [resultado].
2. [mudança].
Não mexa em [o que está bom]. Altere só o trecho necessário e não cole o arquivo inteiro na resposta.`, links: [{ label: "Boas práticas oficiais", url: "https://code.claude.com/docs/en/best-practices" }] },
        { num: "Pedido", title: "Plano antes do código", simple: "Corrigir dez linhas de plano é barato. Refazer uma página pronta é caro.", steps: ["Peça que a IA faça perguntas até entender o projeto.", "Ela escreve um plano curto, com as seções, o texto de cada uma e o que falta.", "Você corrige o plano, que ainda é só texto.", "Salve como PLANO.md e abra uma conversa nova para construir, já com tudo decidido."], when: "Página nova, seção nova ou mudança grande.", avoid: "Pedir plano para trocar a cor de um botão. Tarefa pequena vai direto.", ask: "Quero criar [página] para [público]. Antes de escrever código, me faça perguntas, uma de cada vez, até ter o necessário. Depois escreva PLANO.md em até 40 linhas: objetivo, seções na ordem, o texto principal de cada uma, visual e o que ainda falta eu enviar. Espere meu ok.", links: [{ label: "Boas práticas oficiais", url: "https://code.claude.com/docs/en/best-practices" }] },
        { num: "Construção", title: "Uma seção por vez", simple: "Faça, veja, aprove e siga. Erro achado cedo é erro barato.", steps: ["Comece pela base: cores, fontes, menu e rodapé.", "Depois a primeira tela, que define o estilo do resto.", "As outras seções seguem o que já foi aprovado.", "Deixe as animações para o fim, quando o texto e as fotos não mudam mais."], when: "Toda página com mais de três seções.", avoid: "Pedir a página inteira com todos os efeitos de uma vez e depois refazer metade.", ask: "Siga o PLANO.md. Faça agora só a seção [nome], usando as cores, fontes e espaços já definidos. Confira no celular e no computador, me mostre e espere meu ok antes da próxima.", links: [{ label: "Guia oficial de custos", url: "https://code.claude.com/docs/en/costs" }] },
        { num: "Construção", title: "Reaproveitar o que já está pronto", simple: "Escrever é a parte cara. Entregue a peça pronta e peça só a adaptação.", steps: ["Escolha as fichas aqui e copie o prompt de cada uma.", "Pegue o código em Código pronto e entregue junto com o pedido.", "Peça para adaptar cor, texto e tamanho, sem recriar.", "Guarde suas melhores seções numa pasta para o próximo site."], when: "Menu, perguntas, galeria, depoimentos, rodapé e efeitos que já existem aqui.", avoid: "Descrever um efeito em três parágrafos quando o código dele cabe em um clique.", ask: `Adapte o código abaixo para a minha página. Troque só cores, fontes, textos e tamanhos pelos que já usamos. Não reescreva a lógica nem acrescente biblioteca.

[cole aqui o código copiado do Ref]` },
        { num: "Escolha", title: "Modelo e esforço na medida", simple: "Tarefa simples pede modelo menor. Tarefa difícil pede o melhor. Escolha antes de começar.", steps: ["Trocar textos, cores e links: um modelo mais leve, como o Sonnet.", "Criar a página, decidir o visual ou achar um erro difícil: o Opus.", "Errou por não saber fazer: suba o modelo. Errou por pressa, sem ler ou testar: suba o esforço.", "Escolha no começo da conversa. Trocar no meio faz a IA reler tudo pelo preço cheio."], when: "No início de cada conversa.", avoid: "Usar o menor modelo na parte difícil. Três tentativas erradas custam mais que uma certa.", ask: "Vou fazer estas tarefas hoje: [lista]. Separe em simples e difíceis e sugira o modelo e o nível de esforço para cada grupo, com uma frase de motivo.", links: [{ label: "Modelo e esforço (Anthropic)", url: "https://claude.com/blog/claude-model-and-effort-level-in-claude-code" }] },
        { num: "Skills", title: "Skill no lugar do textão", simple: "A skill fica fechada na estante. A IA lê só a etiqueta e abre o manual quando precisa.", steps: ["No começo da conversa, entram só o nome e a descrição de cada skill. Simon Willison calcula poucas dezenas de tokens por skill.", "O conteúdo completo só é lido quando a skill é usada. Dali em diante, fica na conversa.", "Por isso, cite uma skill por função. Cinco skills de design juntas gastam mais e dão ordens diferentes.", "Uma explicação que você repete todo mês merece virar skill."], when: "Instruções que você repete: jeito de escrever, revisão, publicação, estilo da marca.", avoid: "Pedir “use todas as skills de design”. Escolha uma de direção visual e uma de revisão.", ask: "Transforme em skill o processo que acabamos de fazer. Deixe o SKILL.md com menos de 500 linhas, só com o que você não descobriria sozinho, e ponha exemplos longos em arquivos separados. Na descrição, diga quando usar.", links: [{ label: "Skills, por Simon Willison", url: "https://simonwillison.net/2025/Oct/16/claude-skills/" }, { label: "Guia oficial de skills", url: "https://code.claude.com/docs/en/skills" }] },
        { num: "Skills", title: "Memória curta do projeto", simple: "O arquivo CLAUDE.md é lido em toda conversa. Guarde nele só o que vale para tudo.", steps: ["Fique abaixo de 200 linhas. Menos é melhor.", "Escreva o que a IA não descobre sozinha: a ação principal, o tom, o que nunca mudar e como testar.", "Passo a passo longo vai para uma skill, que só abre na hora.", "Apague regras velhas a cada projeto."], when: "Um arquivo por projeto, criado no primeiro dia.", avoid: "Descrever a lista de pastas e arquivos. A IA já enxerga. Um estudo de 2026 mediu mais de 20% de custo extra com arquivos de contexto, sem melhora geral no resultado.", ask: "Leia o CLAUDE.md deste projeto e sugira cortes: o que você descobriria sozinho, o que está repetido ou velho e o que deveria virar skill. Mostre a lista e espere meu ok antes de apagar.", links: [{ label: "Guia oficial de memória", url: "https://code.claude.com/docs/en/memory" }, { label: "Estudo sobre AGENTS.md", url: "https://arxiv.org/abs/2602.11988" }] },
        { num: "Imagem", title: "Foto recortada", simple: "Imagem também gasta. Mande só o pedaço que importa.", steps: ["A conta é por tamanho: cada quadradinho de 28 por 28 pontos vale um token.", "Uma tela de 1440 por 900 gasta até cerca de 1.700 tokens, conforme o modelo.", "O recorte de 700 por 420 da mesma tela gasta 375, e a IA enxerga melhor o detalhe.", "A foto continua na conversa e volta a contar nas próximas mensagens."], when: "Mostrar um erro, um espaço torto ou uma referência.", avoid: "Mandar dez fotos da página inteira para falar de um botão.", ask: "Na imagem anexa, olhe só [o botão, o título, o espaço]. O problema é [descrição]. Corrija e confira com uma foto apenas dessa área.", links: [{ label: "Como imagens são contadas", url: "https://platform.claude.com/docs/en/build-with-claude/vision" }] },
        { num: "Escolha", title: "Só os conectores do dia", simple: "Cada conector ligado ocupa um pouco da conversa, mesmo parado.", steps: ["Veja quais conectores estão ligados: agenda, e-mail, desenho, banco.", "Desligue os que não servem para o site de hoje.", "Digite /context para ver quanto cada um ocupa.", "Quando existir um programa de linha de comando para a mesma tarefa, como o do GitHub, ele costuma ser mais leve."], when: "No começo de um projeto de site.", avoid: "Desligar algo que você vai usar dali a pouco. Mudar no meio da conversa também tem custo.", ask: "Use /context e liste os conectores e ferramentas que ocupam espaço nesta conversa. Diga quais não servem para criar esta landing page. Não desligue nada, só me mostre.", links: [{ label: "Guia oficial de custos", url: "https://code.claude.com/docs/en/costs" }] },
        { num: "Escolha", title: "Ajudante só para busca grande", simple: "O subagente lê a pilha toda e traz um bilhete. Ótimo para pilha, desperdício para uma folha.", steps: ["Ele trabalha numa conversa separada, então a leitura não enche a sua.", "Você recebe só o resumo.", "Mas ele gasta do mesmo limite, e começa sem saber o que você já explicou.", "Para tarefas simples, peça um modelo menor para ele."], when: "Pesquisar muitos sites, ler relatórios longos ou revisar a página com olhos novos.", avoid: "Vários agentes em equipe para uma página simples. O guia oficial fala em cerca de 7 vezes mais tokens em equipes de agentes.", ask: "Use um único subagente, com um modelo mais leve, para [pesquisa ou leitura longa]. Quero de volta só um resumo de até 15 linhas, com os links.", links: [{ label: "Guia oficial de custos", url: "https://code.claude.com/docs/en/costs" }] },
        { num: "Conversa", title: "Parar cedo e voltar", simple: "Foi para o lado errado? Pare na hora. Consertar por cima acumula erro e gasto.", steps: ["Viu que não era aquilo: aperte Esc ou o botão de parar.", "No terminal, /rewind volta a conversa e os arquivos para antes do erro.", "Refaça o pedido com o que faltou dizer.", "Errou duas vezes a mesma coisa: abra uma conversa nova com um pedido melhor."], when: "Assim que perceber o desvio, sem esperar terminar.", avoid: "Mandar “não, não era isso” cinco vezes. As tentativas erradas continuam sendo relidas.", ask: "Pare. O que você fez não é o que eu queria. Desfaça só a última mudança. Depois me diga, em até 5 linhas, o que entendeu do pedido abaixo e espere meu ok: [pedido refeito].", links: [{ label: "Guia da Anthropic", url: "https://claude.com/blog/maximizing-the-value-of-your-claude-code-sessions" }] },
        { num: "Conversa", title: "Pausa sem desperdício", simple: "A IA guarda a conversa numa memória rápida e barata, que vence depois de um tempo parada.", steps: ["Reler o que está nessa memória custa um décimo do preço normal. O nome técnico é cache.", "Nos planos por assinatura, ela dura cerca de uma hora sem uso.", "Vai almoçar? Digite /compact antes, enquanto ainda está barato resumir.", "Voltou no dia seguinte? Comece uma conversa nova a partir do seu arquivo de decisões."], when: "Antes de pausas longas, em conversas grandes.", avoid: "Voltar a uma conversa enorme de ontem para fazer uma pergunta pequena.", ask: "/compact Guarde: decisões de visual, textos aprovados, arquivos alterados e o que falta fazer. Pode descartar tentativas antigas e resultados de testes.", links: [{ label: "Guia da Anthropic", url: "https://claude.com/blog/maximizing-the-value-of-your-claude-code-sessions" }] },
        { num: "Medir", title: "Medir antes de cortar", simple: "Veja para onde foi o gasto. Quase sempre é uma coisa só.", steps: ["No aplicativo, clique no medidor perto da caixa de mensagem para ver a conversa e o limite do plano.", "Digite /context para ver o que ocupa a conversa atual.", "No terminal, /usage mostra o gasto por skill, conector e subagente, com sugestões.", "Corrija o maior primeiro e meça de novo na semana seguinte."], when: "Uma vez por semana, ou quando o limite acabar cedo.", avoid: "Cortar testes e explicações no escuro. Costuma ser a parte barata e a que evita retrabalho.", ask: "Use a skill explain-usage e me mostre para onde foram os tokens desta conversa. Depois sugira só as duas mudanças que mais economizariam.", links: [{ label: "Guia oficial de custos", url: "https://code.claude.com/docs/en/costs" }] }
      ],
      blocks: [
        {
          type: "recipes",
          title: "Uma landing page econômica, da ideia ao ar",
          items: [
            { title: "1. Briefing, neste site", text: "Escolha aqui as referências e copie o prompt de cada ficha. Decidir antes não gasta nenhum token." },
            { title: "2. Plano, primeira conversa", text: "Cole o briefing, responda às perguntas e aprove o PLANO.md. Separe textos e fotos reais agora." },
            { title: "3. Base e primeira tela, segunda conversa", text: "Cores, fontes, menu, rodapé e hero. É aqui que vale o melhor modelo." },
            { title: "4. As outras seções, uma por vez", text: "Entregue o código pronto do Ref quando existir. Ficou longo? Resuma e siga numa conversa nova." },
            { title: "5. Movimento", text: "Só depois do texto fechado. Um efeito de impacto e pequenos detalhes bastam." },
            { title: "6. Revisão, conversa nova", text: "Sem o histórico, a IA olha a página como visitante. Peça uma lista de problemas, escolha os que importam e publique." }
          ]
        },
        {
          type: "table",
          title: "Gasta muito, gasta pouco",
          headers: ["Situação", "Gasta muito", "Gasta pouco"],
          rows: [
            ["Pedir ajuste", "“Melhore a página”", "“Na seção de preços, aumente o título e alinhe os botões”"],
            ["Referência visual", "Dez fotos de tela inteira", "Um recorte e o nome do padrão no Ref"],
            ["Efeito", "Descrever e deixar a IA inventar", "Colar o código pronto e pedir a adaptação"],
            ["Skills", "Cinco de design ao mesmo tempo", "Uma de direção e uma de revisão"],
            ["Correção", "Cinco mensagens de “não era isso”", "Parar, voltar e refazer o pedido"],
            ["Resposta", "O arquivo inteiro colado de novo", "Só o trecho mudado e uma explicação clara"],
            ["Histórico", "Uma conversa por mês", "Uma conversa por etapa"]
          ]
        },
        {
          type: "table",
          title: "Skills que ajudam a economizar",
          note: "Skill também ocupa espaço quando é usada. Chame uma por vez, na etapa certa.",
          headers: ["Skill", "Como economiza", "Quando chamar"],
          rows: [
            ["ponytail", "Pede a menor mudança que resolve e uma resposta que se lê de uma vez", "Código, correções e ajustes. Tem os níveis lite, full e ultra"],
            ["superpowers", "Planeja antes de construir, o que evita refazer", "Projetos grandes. Em ajuste pequeno, o método pesa mais que a tarefa"],
            ["Playwright CLI", "Testa a página por linha de comando, com menos texto de volta", "Conferir formulário, celular e links"],
            ["impeccable ou Hallmark", "Resolve a direção visual de uma vez, com menos idas e vindas", "Início do visual. Use só uma das duas"],
            ["explain-usage", "Mostra para onde foram os tokens da conversa", "Quando o limite acabar cedo"],
            ["skill-creator", "Transforma um processo repetido em skill", "Depois do segundo projeto igual"]
          ]
        },
        {
          type: "prompt",
          title: "Regras de economia para colar no começo do projeto",
          label: "Regras de economia",
          text: `Trabalhe assim neste projeto:
- Antes de mudança grande, mostre um plano curto e espere meu ok. Ajuste pequeno, faça direto.
- Faça uma seção por vez e altere só o trecho necessário.
- Procure antes de abrir. Em arquivo grande, leia só a parte que importa.
- Não cole o arquivo inteiro na resposta. Diga o que mudou, onde e por quê, em português simples.
- Use só a skill que eu citar. Se outra ajudaria, sugira o nome em uma linha.
- Não crie subagentes para tarefa pequena.
- Ao testar, mostre só os erros. Fotografe apenas a área alterada.
- Não pule testes nem corte o que eu pedi para economizar. Qualidade vem primeiro.`
        },
        {
          type: "prompt",
          title: "Modelo curto de CLAUDE.md para uma landing page",
          label: "CLAUDE.md",
          text: `# [Nome do projeto]
Landing page de [marca] para [público]. Ação principal: [agendar, comprar, chamar no WhatsApp].

## O que não dá para descobrir lendo o código
- Tom de voz: [três palavras]. Trate o leitor por você.
- Preços, prazos e depoimentos só os de [arquivo ou pasta]. Faltou dado, deixe [entre colchetes].
- Não mude: [logo, telefone, texto legal].

## Como conferir
- Abrir em 375 e 1440 px de largura. Nada rola para o lado.
- Botões e formulário funcionam por toque e por teclado.

## Jeito de trabalhar
- Uma seção por vez. Altere só o trecho pedido.
- As decisões ficam em DECISOES.md.`
        },
        {
          type: "callout",
          title: "Onde não vale economizar",
          items: [
            "Nos testes de celular, formulário e links. Um erro no ar custa mais que qualquer token.",
            "No briefing. Meia hora respondendo perguntas evita refazer a página.",
            "Na explicação que você precisa para decidir.",
            "Na revisão final, feita numa conversa nova.",
            "No modelo da parte mais difícil: visual da primeira tela e erros teimosos."
          ]
        }
      ]
    },
    {
      id: "premiados",
      num: "20",
      short: "Páginas premiadas",
      title: "8 sites premiados e o que copiar de cada um",
      pages: "conteúdo novo",
      count: "8",
      desc: "Oito vencedores do prêmio Site do Dia do Awwwards em dezembro de 2026. Para cada um, uma ideia que serve para página de verdade, como fazer e o que deixar de fora.",
      origin: {
        fields: [
          ["Prêmio", "Site do Dia, Awwwards, de 3 a 22 de dezembro de 2026"],
          ["Como li", "Abri cada site em 23 de dezembro de 2026. Em Loopsii e premotio, a animação de abertura não terminou aqui, então analisei a ordem das seções e os títulos."],
          ["Direitos", "As ilustrações são desenhos do Ref, não prints. Os sites pertencem aos seus autores e podem mudar."]
        ],
        links: [
          { label: "Sites do Dia", url: "https://www.awwwards.com/websites/sites_of_the_day/" },
          { label: "Landing pages no Awwwards", url: "https://www.awwwards.com/websites/landing-page/" },
          { label: "Medidas de velocidade do Google", url: "https://web.dev/articles/vitals" }
        ]
      },
      cards: [
        { num: "Hero", title: "Pessoa com o produto em volta", subtitle: "Autopilot, por OFF+BRAND. 21 dez 2026", simple: "Um rosto no centro e telas do produto flutuando ao redor. Em um olhar, você entende para quem é e o que faz.", steps: ["Fundo escuro e uma pessoa em destaque, com luz de lado.", "Pedaços reais do produto giram em volta dela.", "Nome da marca enorme embaixo, com o botão ao lado.", "Na cena seguinte, a mesma pessoa usa o produto no celular."], when: "Aplicativo, curso, consultoria ou serviço digital, que não têm um objeto para fotografar.", avoid: "Telas inventadas sem aviso. O Autopilot avisa no topo que as imagens são ilustrativas.", tech: "Foto recortada em WebP, telas em camadas com transform 3D e parallax leve. O título é texto e aparece antes da foto.", ask: `Crie um hero com uma pessoa no centro e de quatro a seis telas do produto em volta.
- Título e botão são texto e aparecem primeiro. A foto entra depois, sem empurrar nada.
- As telas são recortes reais de [produto]. Se forem de exemplo, inclua o aviso “imagens ilustrativas”.
- No computador, as telas se movem de leve com o mouse. No celular, ficam paradas, no máximo três.
- Botão principal: [ação], fixo no topo ao rolar.`, links: [{ label: "Ver o site", url: "https://launch.joinautopilot.com/" }, { label: "No Awwwards", url: "https://www.awwwards.com/sites/autopilot" }] },
        { num: "Estrutura", title: "Funções na ordem da vida do cliente", subtitle: "Loopsii, por Stas Bondar. 22 dez 2026", simple: "Em vez de uma lista solta de funções, a página acompanha o dia do cliente, do começo ao fim.", steps: ["Primeiro o problema: por que isso existe.", "Depois o custo do jeito atual, com várias ferramentas pagas.", "As funções aparecem por etapa: começar o projeto, tocar, entregar e receber, planejar o próximo.", "No fim: opiniões, um plano só, o que ainda vem e dúvidas.", "O mesmo botão, com o mesmo nome, em todas as partes."], when: "Produto ou serviço com muitas funções ou muitas etapas.", avoid: "Copiar a tela de abertura com contagem até 100%. Quem veio de um anúncio não espera.", tech: "Seções com título fixo e cartões empilhados. Combina com as fichas de Como funciona.", ask: `Organize a página pela jornada do cliente, não pela lista de funções.
1. O problema, com as palavras do cliente.
2. Quanto custa continuar como está, só com dados reais.
3. Funções em três ou quatro etapas: [antes], [durante], [entrega], [depois].
4. Opiniões reais, preço, dúvidas e chamada final.
Use o mesmo botão em toda a página: [ação].`, links: [{ label: "Ver o site", url: "https://loopsii.com/" }, { label: "No Awwwards", url: "https://www.awwwards.com/sites/loopsii" }] },
        { num: "Prova", title: "Comparar com o jeito antigo", subtitle: "Dwell, por Uncommon Design Group. 19 dez 2026", simple: "A oferta é nova e difícil de entender? Coloque ao lado do que todo mundo já conhece.", steps: ["A abertura mostra um sonho: paisagem, frase curta e um vídeo no meio.", "Uma pergunta sozinha na tela prepara a virada.", "Depois vem a explicação em um parágrafo, com o botão “como funciona”.", "Uma seção compara com a compra tradicional.", "Uma barra fixa oferece dois caminhos: tirar dúvida ou se cadastrar."], when: "Ideia nova, serviço pouco conhecido ou preço diferente do comum.", avoid: "Comparar com um concorrente pelo nome, ou só nos pontos em que você ganha.", tech: "Tabela de duas colunas no computador e cartões no celular. Barra fixa com dois botões, sem cobrir o conteúdo.", ask: `Crie uma seção que compara [minha oferta] com [o jeito tradicional].
- De quatro a seis linhas, com o que o cliente mais pergunta: preço, prazo, risco, esforço.
- Inclua um ponto em que o jeito tradicional é melhor. Isso dá confiança.
- No celular, cada linha vira um cartão.
- Embaixo, dois botões: [tirar dúvida] e [ação principal].`, links: [{ label: "Ver o site", url: "https://dwell.au/" }, { label: "No Awwwards", url: "https://www.awwwards.com/sites/dwell-a-new-way-home" }] },
        { num: "Portfólio", title: "Foto real com ficha técnica", subtitle: "PDA, por Thomas Monavon. 5 dez 2026", simple: "A foto ocupa tudo e o texto diz só o que importa: onde, o quê e quanto.", steps: ["Foto do trabalho na tela inteira, com o nome da empresa espalhado por cima.", "Uma frase resume a promessa.", "Cada projeto traz uma linha: endereço, tipo e cidade.", "As novidades mostram um dado concreto, como a área reformada.", "Os serviços são só palavras grandes, sem ícones."], when: "Arquitetura, reforma, eventos, clínicas, restaurantes e tudo que se prova por foto.", avoid: "Foto de banco de imagem. Aqui a foto é a prova.", tech: "Imagem em AVIF ou WebP com tamanho definido, texto em HTML por cima e contraste conferido na área mais clara da foto.", ask: `Crie uma seção de projetos em que a foto manda.
- Uma foto grande por projeto, sem moldura.
- Abaixo, uma linha: [local], [tipo de trabalho], [medida ou prazo real].
- Nada de texto sobre a foto se o contraste ficar abaixo de 4,5 para 1.
- No fim, um botão: [falar sobre um projeto].`, links: [{ label: "Ver o site", url: "https://pda.archi/en" }, { label: "No Awwwards", url: "https://www.awwwards.com/sites/pda-architecture" }] },
        { num: "Texto", title: "Título em dois tons", subtitle: "Baseline Studio. 20 dez 2026", simple: "A mesma frase em duas forças: o problema em cinza, a virada em preto. O olho pula para a parte forte.", steps: ["Escreva o problema na primeira metade e a virada na segunda.", "Deixe a primeira metade mais apagada e a segunda na cor cheia.", "Ao lado, um texto pequeno e dois botões: marcar conversa ou mandar mensagem.", "Ao rolar, o fundo passa de claro a escuro e marca a mudança de assunto."], when: "Consultorias, agências e serviços que resolvem uma dor conhecida.", avoid: "Cinza tão claro que não dá para ler. A parte apagada também precisa de contraste.", tech: "Um h1 só, com span para a parte apagada. Contraste mínimo de 3 para 1 em título grande.", ask: `Escreva cinco opções de título em duas partes para [serviço] e [público].
- Parte 1: o problema, como o cliente falaria.
- Parte 2: como fica depois. Sem exagero e sem promessa que eu não possa provar.
Depois monte o hero com a parte 1 mais apagada, contraste mínimo de 3 para 1, e a parte 2 na cor cheia. Ao lado, dois botões: [conversar] e [mandar mensagem].`, links: [{ label: "Ver o site", url: "https://www.baseline.agency/" }, { label: "No Awwwards", url: "https://www.awwwards.com/sites/baseline-studio" }] },
        { num: "Texto", title: "Uma frase do tamanho da tela", subtitle: "Kiss Branding, por Beaucoup. 3 dez 2026", simple: "A frase é a imagem. Três ou quatro palavras ocupam tudo, sobre um fundo de cor em movimento.", steps: ["Escolha a frase que a pessoa vai lembrar.", "Deixe que ela passe das bordas e ande de leve para o lado.", "Atrás, manchas de cor borradas, que mudam devagar.", "Nada mais compete com ela nessa tela."], when: "Marcas com nome forte e pouca foto boa.", avoid: "Deixar só a frase. Quem chega precisa saber o que você faz sem rolar muito. Inclua uma linha e um botão.", tech: "Tipografia com clamp(), translateX no movimento e gradiente borrado em CSS. Pausa com prefers-reduced-motion.", ask: `Crie uma primeira tela em que a frase “[frase curta]” ocupa a largura toda e passa das bordas.
- Movimento lateral lento, com versão parada para quem reduz movimento.
- Fundo com duas ou três cores da marca, borradas.
- Embaixo, uma linha que explica o que fazemos e o botão [ação], visíveis sem rolar em 375 px.`, links: [{ label: "Ver o site", url: "https://kissbranding.co.uk/" }, { label: "No Awwwards", url: "https://www.awwwards.com/sites/kiss-branding" }] },
        { num: "Conversão", title: "Dúvidas que vencem a objeção", subtitle: "The Content Architecture, por Edoardo Lunardi. 15 dez 2026", simple: "As perguntas são as que travam a compra, inclusive a mais incômoda: “isso é mesmo para mim?”.", steps: ["Logo no começo, um título diz quanto tempo o problema toma do cliente.", "Os recursos são numerados, fáceis de citar numa conversa.", "Trabalhos reais aparecem antes do preço.", "As dúvidas vêm logo depois do preço, onde a pessoa hesita.", "Elas respondem “por que não uso um grátis?” e “fico preso a isso?”."], when: "Qualquer oferta com preço na página.", avoid: "Perguntas de enfeite, como “seus produtos têm qualidade?”.", tech: "details e summary do HTML. Veja a ficha Perguntas em sanfona, em Essenciais.", ask: `Escreva as dúvidas da página de [produto ou serviço] para quem está quase comprando.
Quero de seis a oito perguntas, nesta ordem: para quem não serve, por que não usar algo grátis, o que está incluído, prazo, e se eu quiser parar, preço extra.
Responda em até três frases, com honestidade. O que você não souber, deixe [entre colchetes] para eu completar.`, links: [{ label: "Ver o site", url: "https://www.contentarchitecture.dev/" }, { label: "No Awwwards", url: "https://www.awwwards.com/sites/the-content-architecture" }] },
        { num: "Conversão", title: "Testar antes de pedir o e-mail", subtitle: "premotio, por Emotion Agency. 7 dez 2026", simple: "A pessoa experimenta primeiro e se cadastra depois, quando já quer guardar o que fez.", steps: ["O primeiro passo é usar, sem cadastro.", "O segundo é criar conta grátis para salvar.", "O terceiro é pagar para tirar os limites.", "O nome de cada plano diz o que a pessoa ganha.", "Perto do preço, a regra de reembolso em uma linha."], when: "Ferramentas, simuladores, orçamentos e diagnósticos. Em serviços, vale mostrar o preço estimado antes do contato.", avoid: "Pedir telefone para liberar um resultado sem avisar no começo.", tech: "Resultado calculado no navegador e formulário só depois. Veja a ficha Formulário em etapas, em Essenciais.", ask: `Crie um [simulador, orçamento ou teste] que funciona sem cadastro.
1. De três a cinco perguntas simples.
2. O resultado aparece na hora, na mesma página.
3. Só então ofereça: [receber por e-mail ou falar com a equipe].
Diga como o resultado foi calculado e peça apenas os dados necessários.`, links: [{ label: "Ver o site", url: "https://premotio.com/" }, { label: "No Awwwards", url: "https://www.awwwards.com/sites/premotio" }] }
      ],
      blocks: [
        {
          type: "list",
          title: "12 dicas para a sua próxima landing page",
          numbered: true,
          items: [
            "Uma página, um público, uma ação. Se há dois públicos, faça duas páginas.",
            "O título responde: o que é, para quem e o que melhora. Teste com alguém de fora em cinco segundos.",
            "O anúncio e a página usam as mesmas palavras. Quem clicou precisa reconhecer que chegou certo.",
            "O botão principal aparece sem rolar, com o mesmo nome do começo ao fim.",
            "Mostre o produto ou o trabalho real na primeira tela.",
            "Coloque prova perto de cada promessa, não só numa seção de depoimentos.",
            "Escreva o texto antes do visual. Visual bonito não salva mensagem confusa.",
            "Fale de preço, ou explique como ele é calculado.",
            "Responda à maior objeção logo depois do preço.",
            "Peça no formulário só o que você vai usar no primeiro contato.",
            "Meta de velocidade: o conteúdo principal na tela em até 2,5 segundos, medida do próprio Google.",
            "Um momento de impacto por página. Se tudo se mexe, nada chama atenção."
          ]
        },
        {
          type: "table",
          title: "O que fica bonito no prêmio e atrapalha na venda",
          note: "Vencer um prêmio e vender são objetivos diferentes. Alguns desses sites são a vitrine do próprio estúdio.",
          headers: ["O que vi", "Por que atrapalha", "Troque por"],
          rows: [
            ["Tela de abertura com contagem até 100%", "A pessoa do anúncio vai embora antes de ler", "Título e botão na hora. A foto e o efeito chegam depois"],
            ["Título com letras animadas uma a uma", "Leitores de tela podem ler letra por letra", "Animar por palavra e manter a frase inteira para leitura"],
            ["Cena 3D na página toda", "Pesa no celular e trava aparelho simples", "Um vídeo curto e leve, ou uma foto"],
            ["Rolagem presa em cada cena", "Cansa quem procura o preço", "Uma cena presa no máximo, com menu sempre à vista"],
            ["Aviso de cookies grande por cima de tudo", "Esconde a promessa na chegada", "Faixa pequena, com recusar tão fácil quanto aceitar"]
          ]
        },
        {
          type: "list",
          title: "Como garimpar no Awwwards em 10 minutos",
          numbered: true,
          items: [
            "Abra Sites do Dia ou busque por “landing page”. Os links estão em “De onde veio esta referência”.",
            "Procure o seu setor primeiro. Depois, um setor bem diferente.",
            "Escolha três sites e anote uma coisa só de cada: a primeira tela, a ordem das seções ou um movimento.",
            "Abra no celular. Se ali não funciona, a ideia não serve para venda.",
            "Descubra o nome do efeito aqui no Ref e use a ficha. É mais barato que descrever com foto.",
            "Leve a ideia, nunca o texto, as fotos ou a identidade."
          ]
        },
        {
          type: "prompt",
          title: "Estudar um site premiado sem copiar",
          label: "Pedido de estudo",
          text: `Abra [endereço do site] no navegador e estude como referência. Não copie texto, fotos nem identidade.
Responda em até 25 linhas:
1. O que a primeira tela comunica em cinco segundos.
2. A ordem das seções e o papel de cada uma.
3. Uma ideia que serviria para [minha página] e como adaptar.
4. O que deixaria a página lenta ou confusa no celular.
Use no máximo duas fotos de tela. Não escreva código ainda.`
        }
      ]
    },
    {
      id: "menus",
      num: "21",
      short: "Menus diferentes",
      title: "10 menus que fogem do comum",
      pages: "conteúdo novo",
      count: "10",
      desc: "Dez jeitos de abrir o menu, vistos em sites reais. Para cada um: como se move, quando combina, como fica no celular e um pedido pronto para a IA.",
      origin: {
        fields: [
          ["Vídeo", "Reel de li.on.ai, 22 de dezembro de 2026"],
          ["Como escrevi", "Vi o vídeo quadro a quadro e expliquei cada movimento com palavras próprias. As dicas de uso, celular e teclado são acréscimos do Ref."],
          ["Sites", "Oito dos dez sites foram reconhecidos pelos textos e marcas que aparecem no vídeo. Os outros dois estão como “site não identificado”. Os menus podem mudar com o tempo."]
        ],
        links: [
          { label: "Assistir ao Reel", url: "https://www.instagram.com/reel/DhRTV57ATUN/" }
        ]
      },
      cards: [
        { num: "Topo", difficulty: "Alta", title: "Menu em blocos que se transforma", subtitle: "Morphing navigation. PrimeAsia", simple: "O menu abre como um painel ao lado de fotos. Ao escolher um item, os blocos se rearrumam e trocam de foto.", steps: ["Um painel claro cresce a partir do canto direito e a página escurece atrás.", "Embaixo dos links entra uma foto, também clicável.", "Ao escolher um link, o lado esquerdo vira uma pilha de blocos com as opções daquele assunto.", "Cada bloco tem foto, nome e uma seta."], when: "Marcas com várias linhas de produto e boas fotos.", avoid: "Páginas de uma ação só. Tanta opção no menu tira a pessoa do caminho.", tech: "Dialog com CSS Grid. Os blocos entram com transform e opacity, um depois do outro. As fotos carregam só quando o menu abre.", ask: `Crie um menu em blocos para o computador.
- Ao abrir, um painel claro cresce do canto superior direito em até 0,5 s e o fundo escurece.
- À direita, os links: [lista]. Embaixo deles, um bloco com foto e o link [contato].
- Ao escolher um link com subitens, três blocos com foto entram à esquerda, em sequência.
- No celular, use uma lista simples em tela cheia, com uma foto no máximo.
- Carregue as fotos só quando o menu abrir. Esc fecha e devolve o foco ao botão.`, links: [{ label: "Ver o site", url: "https://www.primeasialeather.com/" }, { label: "Reel", url: "https://www.instagram.com/reel/DhRTV57ATUN/", subtle: true }] },
        { num: "Topo", difficulty: "Média", title: "Cartão que desce do topo", subtitle: "Top morphing navigation. Sunday", simple: "A barrinha do topo cresce e vira um cartão com os links e uma foto, com um pulinho no fim.", steps: ["Fechado, é só a marca e o botão, centralizados no topo.", "Ao abrir, a própria barra aumenta para baixo e para os lados.", "Os links ficam à esquerda e uma imagem à direita.", "A página escurece atrás e o cartão assenta com um leve balanço."], when: "Empresas de produto e tecnologia com até 6 links.", avoid: "Balanço forte ou demorado. Deve parecer firme, não elástico.", tech: "Largura e grid-template-rows na abertura, com uma curva que passa de leve do ponto final. Fundo escurecido com opacity.", ask: `Crie um menu que nasce da barra do topo.
- Fechado: uma barra pequena e centralizada com a marca e o botão Menu.
- Aberto: a mesma barra cresce até [560] px e mostra os links [lista] à esquerda e uma foto à direita.
- Duração de 0,4 s, com um balanço bem discreto no final.
- No celular, o cartão ocupa a largura toda e a foto some.
- Fecha com Esc, com clique fora e ao escolher um link.`, links: [{ label: "Ver o site", url: "https://www.sunday.ai/" }, { label: "Reel", url: "https://www.instagram.com/reel/DhRTV57ATUN/", subtle: true }] },
        { num: "Topo", difficulty: "Média", title: "Camadas de cor", subtitle: "Layered drawer. Joby", simple: "Faixas com as cores da marca descem uma atrás da outra. A última vira o fundo do menu.", steps: ["O clique solta a primeira faixa, que desce do topo.", "A segunda e a terceira vêm logo atrás, com um pequeno atraso.", "A última faixa cobre as outras e recebe os links em letras grandes.", "Uma parte da página continua visível embaixo."], when: "Marcas com duas ou três cores fortes.", avoid: "Mais de três faixas, ou cores que não são da marca.", tech: "Três elementos com translateY e atrasos de cerca de 0,08 s. Só transform, então fica leve.", ask: `Crie um menu que desce em camadas de cor.
- Três faixas saem do topo em sequência, com atraso de 0,08 s entre elas: [cor 1], [cor 2] e [cor do fundo do menu].
- A última recebe os links em letras grandes: [lista]. Links menores ficam à esquerda.
- O menu cobre cerca de 60% da tela no computador e a tela toda no celular.
- Confira o contraste do texto com a última cor: no mínimo 4,5 para 1.
- Com movimento reduzido, mostre só a última camada, sem deslizar.`, links: [{ label: "Ver o site", url: "https://www.jobyaviation.com/" }, { label: "Reel", url: "https://www.instagram.com/reel/DhRTV57ATUN/", subtle: true }] },
        { num: "Lateral", difficulty: "Média", title: "Menu por baixo da página", subtitle: "Right side drawer. Inversa", simple: "A página inteira desliza para a esquerda e mostra o menu que parecia estar guardado embaixo dela.", steps: ["O menu já está parado no lado direito, atrás da página.", "Ao abrir, a página anda para a esquerda e descobre o menu.", "Um pedaço da página continua à vista e serve para fechar.", "O link apontado muda de cor e ganha um pontinho."], when: "Sites com foto ou vídeo forte na primeira tela.", avoid: "Páginas com barra fixa ou mapa que não acompanham o movimento.", tech: "translateX em um elemento que envolve a página toda. Elementos fixos ficam fora dele, porque o transform muda a posição deles.", ask: `Crie um menu lateral que fica por baixo da página.
- Ao abrir, a página desliza cerca de 50% para a esquerda em 0,6 s e revela o menu à direita.
- Links: [lista], em letras grandes. O apontado usa a cor [destaque].
- Clicar no pedaço visível da página fecha o menu.
- No celular, a página desliza cerca de 85%.
- Enquanto está aberto, a página atrás não rola e não recebe Tab.`, links: [{ label: "Ver o site", url: "https://inversa.com/" }, { label: "Reel", url: "https://www.instagram.com/reel/DhRTV57ATUN/", subtle: true }] },
        { num: "Embaixo", difficulty: "Média", title: "Barra de baixo que cresce", subtitle: "Bottom morphing navigation. Site não identificado", simple: "Uma barrinha fica presa embaixo da tela, perto do polegar. Ao tocar, ela cresce para cima e vira o menu.", steps: ["Fechada, é uma cápsula com a palavra Menu, no centro da parte de baixo.", "Ao abrir, a cápsula cresce para cima até virar um cartão.", "Dentro ficam os links, os contatos e o botão principal.", "O botão de fechar aparece no mesmo lugar em que a pessoa tocou."], when: "Páginas vistas quase sempre no celular, e páginas de aplicativo.", avoid: "Páginas que já têm botão de WhatsApp ou aviso de cookies embaixo. Um cobre o outro.", tech: "position: fixed embaixo, respeitando env(safe-area-inset-bottom). A abertura anima largura e grid-template-rows.", ask: `Crie uma barra de menu fixa embaixo da tela.
- Fechada: uma cápsula centralizada com a palavra Menu, com pelo menos 48 px de altura.
- Aberta: cresce para cima e vira um cartão com [lista de links], [contatos] e o botão [ação principal].
- O botão de fechar fica no mesmo lugar do botão de abrir.
- Respeite a área segura do iPhone e não cubra o aviso de cookies nem o rodapé.`, links: [{ label: "Assistir ao Reel", url: "https://www.instagram.com/reel/DhRTV57ATUN/", subtle: true }] },
        { num: "Lateral", difficulty: "Baixa", title: "Gaveta com letra clássica", subtitle: "Serif side drawer. Brunello Cucinelli", simple: "Uma gaveta branca cresce do botão do menu, com links em letra serifada e bastante espaço em volta.", steps: ["O botão fica no canto superior esquerdo.", "A gaveta nasce dele e cresce para a direita e para baixo.", "Os links aparecem um a um, em letra serifada fina.", "O link apontado escurece e os outros ficam mais claros.", "A foto continua do lado, desfocada."], when: "Moda, hotelaria, clínicas de alto padrão e marcas discretas.", avoid: "Letra fina em cinza claro e tamanho pequeno. É elegante e ilegível.", tech: "clip-path ou scale com transform-origin no botão. Uma fonte serifada só nos links.", ask: `Crie um menu em gaveta com aparência de marca de luxo.
- Uma gaveta branca cresce a partir do botão, no canto superior esquerdo, em 0,5 s.
- Links em fonte serifada, entre 22 e 28 px, com bastante espaço: [lista].
- Ao apontar um link, os outros ficam mais claros, sem passar do contraste mínimo de 4,5 para 1.
- A página atrás fica desfocada. No celular, só escureça, porque o desfoque pesa.`, links: [{ label: "Ver o site", url: "https://www.brunellocucinelli.com/" }, { label: "Reel", url: "https://www.instagram.com/reel/DhRTV57ATUN/", subtle: true }] },
        { num: "Tela cheia", difficulty: "Alta", title: "Tela cheia na diagonal", subtitle: "Diagonal full screen. Exo Ape", simple: "A página inclina e escorrega para baixo, na diagonal, e o menu em tela cheia fica no lugar dela.", steps: ["Ao abrir, a página gira alguns graus enquanto desce.", "Atrás dela aparece um fundo escuro com uma foto e os links.", "A foto troca conforme o link apontado.", "Ao fechar, a página volta pelo mesmo caminho."], when: "Estúdios, fotógrafos, arquitetura e portfólios.", avoid: "Clínicas, lojas e páginas de anúncio. O efeito chama mais atenção que a oferta.", tech: "rotate de 5 a 8 graus com translateY no envoltório da página. Prefira a Web Animations API ou o GSAP se quiser interromper no meio.", ask: `Crie um menu em tela cheia com saída em diagonal.
- Ao abrir, a página gira cerca de 7 graus e desce até sair da tela, em 0,9 s.
- Atrás dela, fundo escuro com uma foto à esquerda e os links à direita: [lista].
- A foto muda conforme o link apontado ou focado pelo teclado.
- Ao fechar, a página volta pelo mesmo caminho. Clicar de novo no meio não pode travar.
- Com movimento reduzido, troque tudo por um aparecer simples.`, links: [{ label: "Ver o site", url: "https://www.exoape.com/" }, { label: "Reel", url: "https://www.instagram.com/reel/DhRTV57ATUN/", subtle: true }] },
        { num: "Topo", difficulty: "Baixa", title: "Pílula que estica", subtitle: "Minimal top morph. Site não identificado", simple: "Uma pílula pequena no topo estica para baixo e vira a lista de links, sem cobrir a página.", steps: ["A pílula flutua no centro do topo, com o menu e um ou dois atalhos.", "Ao abrir, ela só cresce para baixo, na mesma largura.", "Os links ficam em grupos, com um título pequeno em cada um.", "O resto da página continua à vista."], when: "Páginas de software e páginas únicas com poucas seções.", avoid: "Texto miúdo dentro da pílula. Os links precisam de 44 px de altura no toque.", tech: "grid-template-rows de 0fr para 1fr. Não precisa de biblioteca. Veja o código pronto desta ficha.", ask: `Crie um menu em pílula que estica.
- Fechado: uma pílula escura no centro do topo com o botão Menu e o atalho [contato].
- Aberto: a mesma pílula cresce para baixo em 0,35 s e mostra os links em grupos: [lista].
- Não escureça a página. Clicar fora ou apertar Esc fecha.
- Use só HTML, CSS e poucas linhas de JavaScript.`, links: [{ label: "Assistir ao Reel", url: "https://www.instagram.com/reel/DhRTV57ATUN/", subtle: true }] },
        { num: "Tela cheia", difficulty: "Alta", title: "Página que vira cartão", subtitle: "Page drop navigation. Realevate", simple: "A página encolhe e desce, como uma folha guardada. Em cima dela surgem cartões coloridos com as categorias.", steps: ["Ao abrir, a página diminui e desce até ficar só a pontinha à vista.", "Quatro cartões altos entram no espaço livre, cada um com cor e foto.", "O nome da categoria fica na vertical, em letras grandes.", "Clicar na pontinha da página fecha o menu."], when: "Imobiliárias, hotéis e lojas com três a cinco categorias bem claras.", avoid: "Muitas categorias, ou categorias sem foto boa.", tech: "scale e translateY no envoltório da página. Cartões em grid com entrada em sequência.", ask: `Crie um menu em que a página desce e vira um cartão.
- Ao abrir, a página encolhe para cerca de 45% e desce até sobrar só o topo dela.
- No espaço livre entram [quatro] cartões altos, um por categoria: [lista], cada um com cor e foto próprias.
- No celular, os cartões viram faixas deitadas, uma embaixo da outra.
- Clicar na página pequena fecha. Os nomes na vertical precisam continuar legíveis para leitores de tela.`, links: [{ label: "Ver o site", url: "https://realevate.agency/" }, { label: "Reel", url: "https://www.instagram.com/reel/DhRTV57ATUN/", subtle: true }] },
        { num: "Topo", difficulty: "Baixa", title: "Menu que empurra a página", subtitle: "Push-down drawer. CoMinVi", simple: "O menu não cobre nada: ele abre espaço no topo e empurra a página inteira para baixo.", steps: ["Ao abrir, surge um espaço escuro entre a barra e a página.", "Os links entram nesse espaço, em três colunas.", "A página desce junto e continua visível.", "Fechou, tudo volta para o lugar."], when: "Empresas de serviço. É o mais fácil de entender dos dez.", avoid: "Listas longas. Se o menu passar de meia tela, a pessoa se perde.", tech: "grid-template-rows de 0fr para 1fr num bloco acima do conteúdo. Se a página for pesada, mova com transform.", ask: `Crie um menu que empurra a página para baixo.
- O botão Menu abre um espaço entre a barra do topo e a página, em 0,45 s.
- Os links ficam em três colunas: [lista]. No celular, em uma coluna.
- Nada cobre o conteúdo: a página inteira desce junto.
- Use só HTML, CSS e poucas linhas de JavaScript. Esc fecha.
- Se a pessoa já rolou a página, a barra continua à vista e o menu abre a partir dela.`, links: [{ label: "Ver o site", url: "https://www.cominvi.com.mx/" }, { label: "Reel", url: "https://www.instagram.com/reel/DhRTV57ATUN/", subtle: true }] }
      ],
      blocks: [
        {
          type: "callout",
          title: "Antes de escolher",
          items: [
            "<strong>Tem até 5 links?</strong> No computador, deixe todos à vista. Menu escondido só vale quando faltar espaço ou quando ele fizer parte da identidade.",
            "<strong>É página de anúncio?</strong> Use só a marca e o botão principal. Cada link é uma saída.",
            "<strong>Já tem um efeito forte na página?</strong> Então escolha um menu simples. Um momento de impacto basta."
          ]
        },
        {
          type: "table",
          title: "Qual menu escolher",
          headers: ["Se você quer", "Use", "No celular", "Dificuldade"],
          rows: [
            ["Clareza, sem cobrir nada", "Menu que empurra a página", "Funciona igual, em uma coluna", "Baixa"],
            ["Algo pequeno e moderno", "Pílula que estica", "Funciona igual", "Baixa"],
            ["Elegância e calma", "Gaveta com letra clássica", "A gaveta ocupa quase a tela toda", "Baixa"],
            ["Facilitar para o polegar", "Barra de baixo que cresce", "É onde ela mais ajuda", "Média"],
            ["Mostrar as cores da marca", "Camadas de cor", "Cobre a tela toda", "Média"],
            ["Destacar a foto de abertura", "Menu por baixo da página", "A página desliza quase inteira", "Média"],
            ["Uma imagem junto dos links", "Cartão que desce do topo", "A foto some", "Média"],
            ["Várias linhas de produto", "Menu em blocos que se transforma", "Vira uma lista simples", "Alta"],
            ["Poucas categorias, com boas fotos", "Página que vira cartão", "Os cartões viram faixas", "Alta"],
            ["Impacto de estúdio criativo", "Tela cheia na diagonal", "Troque por uma tela cheia comum", "Alta"]
          ]
        },
        {
          type: "list",
          title: "O que todo menu precisa ter",
          items: [
            "A palavra “Menu” no botão, ou pelo menos um nome lido por leitores de tela. Só o ícone deixa gente em dúvida.",
            "Fechar por três caminhos: o botão, a tecla Esc e um clique fora.",
            "Links com 44 px de altura ou mais, para acertar com o dedo.",
            "Abertura em até meio segundo. Fechar pode ser mais rápido ainda.",
            "Fechado, o menu não pode receber a tecla Tab. O atributo inert resolve.",
            "Uma versão sem deslizar para quem pede movimento reduzido no aparelho.",
            "O botão principal do site continua visível, com o menu aberto ou fechado."
          ]
        },
        {
          type: "prompt",
          title: "Pedir um menu diferente sem perder o básico",
          label: "Pedido de menu",
          text: `Crie o menu do meu site no estilo “[nome do menu]”.
Links: [lista]. Botão principal: [ação], sempre visível.
Regras:
- Botão com a palavra Menu, aria-expanded e aria-controls.
- Fecha com o botão, com Esc e com clique fora. O foco volta para o botão.
- Fechado, os links não recebem Tab (use inert).
- Anime de preferência transform e opacity, em até 0,5 s. Respeite prefers-reduced-motion.
- No celular (375 px), links com 44 px de altura ou mais e nada rolando para o lado.
- Clicar várias vezes seguidas não pode travar a animação.
Mostre primeiro só o menu, com uma página de exemplo atrás. Teste no computador e no celular antes de entregar.`
        }
      ]
    },
    {
      id: "passagens",
      num: "22",
      short: "Passagens entre seções",
      title: "10 passagens entre uma seção e outra",
      pages: "conteúdo novo",
      count: "10",
      desc: "O que acontece na divisa entre duas partes da mesma página. Em vez de um corte reto, a rolagem leva a pessoa de uma seção para a próxima.",
      origin: {
        fields: [
          ["Vídeo", "Reel de kopp, 23 de dezembro de 2026"],
          ["Como escrevi", "O vídeo mostra 7 tipos de passagem. Separei em 10 fichas, porque dois deles têm variações bem diferentes. Vi quadro a quadro e expliquei com palavras próprias. As dicas de uso, celular e código são acréscimos do Ref."],
          ["Sites", "Os nomes vêm das marcas que aparecem no vídeo. Só há link quando o endereço foi conferido. Os sites podem mudar com o tempo."],
          ["Não confunda", "A aba Transição trata da troca de uma página por outra. Aqui a pessoa continua na mesma página."]
        ],
        links: [
          { label: "Assistir ao Reel", url: "https://www.instagram.com/reel/DhTjvyRBzd3/" }
        ]
      },
      cards: [
        { num: "Borda", difficulty: "Baixa", title: "Borda de bolhas", subtitle: "Animated edges. OuiDo!", simple: "A seção de baixo não começa em linha reta. Ela sobe com uma fileira de bolhas, como espuma.", steps: ["No fim da primeira seção aparecem semicírculos da cor da próxima.", "Conforme a pessoa rola, as bolhas crescem em tempos diferentes.", "Elas se juntam e viram o fundo da seção seguinte."], when: "Marcas leves e divertidas: infantil, comida, eventos, pets.", avoid: "Bolhas em todas as divisas. Use em uma ou duas da página.", tech: "Uma faixa com radial-gradient repetido em cima da seção. A altura dela cresce com a rolagem. Veja o código pronto desta ficha.", ask: `Troque a divisa reta entre a seção [A] e a seção [B] por uma borda de bolhas.
- As bolhas têm a cor de fundo da seção de baixo: [cor].
- Elas crescem conforme a rolagem, até uns 60 px de altura, e encolhem se a pessoa voltar.
- Use só CSS, sem imagem. As bolhas são enfeite: não podem cobrir texto nem botão.
- Com movimento reduzido, mostre a borda pronta e parada.`, links: [{ label: "Reel", url: "https://www.instagram.com/reel/DhTjvyRBzd3/", subtle: true }] },
        { num: "Borda", difficulty: "Média", title: "Borda em pixels", subtitle: "Animated edges. Cantor8", simple: "A cor da próxima seção entra em quadradinhos espalhados, que vão se juntando até fechar tudo.", steps: ["Perto da divisa, alguns quadrados soltos aparecem.", "Quanto mais a pessoa rola, mais quadrados acendem.", "Uns poucos usam a cor de destaque da marca.", "Embaixo eles já estão todos juntos e formam o novo fundo."], when: "Tecnologia, jogos, dados e marcas com desenho geométrico.", avoid: "Quadrados pequenos demais. São muitos elementos e o celular sente.", tech: "Uma grade em canvas ou SVG com umas 4 linhas. Cada quadrado tem um ponto da rolagem em que acende.", ask: `Faça a passagem da seção [A] para a [B] com quadrados, como pixels grandes.
- Uma faixa com 4 a 6 linhas de quadrados na cor da seção de baixo: [cor].
- A rolagem acende os quadrados, em ordem espalhada, mais cheia embaixo.
- No máximo 5 quadrados usam a cor de destaque [cor].
- Quadrados de uns 48 px no computador e 32 px no celular. Marque a faixa com aria-hidden.
- Com movimento reduzido, mostre a faixa pronta.`, links: [{ label: "Ver o site", url: "https://www.cantor8.io/" }, { label: "Reel", url: "https://www.instagram.com/reel/DhTjvyRBzd3/", subtle: true }] },
        { num: "Borda", difficulty: "Baixa", title: "Corte na diagonal", subtitle: "Animated edges. Site não identificado", simple: "A próxima seção sobe inclinada, como uma folha colocada torta, e endireita quando chega.", steps: ["A borda de cima da nova seção está inclinada.", "Ela sobe por cima da seção anterior.", "Quanto mais sobe, menor a inclinação.", "No fim, a borda fica reta e a seção ocupa a tela."], when: "Marcas fortes, esporte, moda, portfólios. Funciona bem de claro para escuro.", avoid: "Inclinação grande com texto perto da borda. O corte come as letras.", tech: "clip-path: polygon() na seção de baixo, com os cantos de cima mudando conforme a rolagem.", ask: `Faça a seção [B] entrar na diagonal por cima da seção [A].
- A borda de cima começa inclinada (uns 12% da altura da tela) e fica reta quando a seção chega ao topo.
- Use clip-path ligado à rolagem. A seção [B] sobe um pouco sobre a [A] para não sobrar vão.
- Deixe pelo menos 120 px livres acima do primeiro texto, para o corte não encostar nele.
- No celular, metade da inclinação. Com movimento reduzido, borda reta.`, links: [{ label: "Assistir ao Reel", url: "https://www.instagram.com/reel/DhTjvyRBzd3/", subtle: true }] },
        { num: "Foto", difficulty: "Média", title: "Foto que toma a tela", subtitle: "Fullscreen takeover. Motive", simple: "Uma foto ou vídeo da seção cresce com a rolagem até ocupar a tela inteira. Dali começa a próxima parte.", steps: ["A foto aparece pequena, junto com o título.", "A tela para por um instante e a rolagem faz a foto crescer.", "O título some enquanto ela cresce.", "Com a foto cheia, a página volta a andar."], when: "Quando existe uma foto ou um vídeo que merece a tela toda: lugar, obra, equipe, produto.", avoid: "Foto pequena esticada. Ela precisa ter tamanho para a tela cheia.", tech: "Palco com position: sticky. A foto já está no tamanho final e o clip-path recorta. Assim nada estica. Veja o código pronto desta ficha.", ask: `Crie uma seção em que a foto cresce com a rolagem até ocupar a tela inteira.
- A foto começa com cerca de um terço da largura, no centro, com cantos arredondados.
- A tela fica presa por no máximo 120% da altura enquanto ela cresce.
- Use clip-path sobre uma foto que já está no tamanho final. Não anime width nem height.
- Se for vídeo, ele fica mudo, com botão de pausa.
- No celular, a foto certa é em pé: use [foto-vertical]. Com movimento reduzido, mostre a foto cheia.`, links: [{ label: "Ver o site", url: "https://motiveone.com/about-us/" }, { label: "Reel", url: "https://www.instagram.com/reel/DhTjvyRBzd3/", subtle: true }] },
        { num: "Mistura", difficulty: "Média", title: "Névoa que cobre", subtitle: "Seamless blend. White Desert", simple: "Nuvens sobem devagar e cobrem a foto até a tela ficar branca. O texto seguinte já aparece nesse branco.", steps: ["A foto de abertura ocupa a tela.", "Com a rolagem, a névoa entra por baixo e vai tapando a imagem.", "A tela fica toda clara.", "A frase da próxima seção acende aos poucos."], when: "Viagem, bem-estar, natureza, hotelaria. É a passagem mais calma das dez.", avoid: "Texto por cima da névoa no meio do caminho. Ele fica sem contraste.", tech: "A versão simples é um degradê do transparente até a cor da próxima seção. Para a névoa, uma imagem de nuvem com transparência subindo por cima.", ask: `Faça a foto de abertura se dissolver em névoa até virar o fundo da próxima seção.
- Camada 1: a foto. Camada 2: nuvens em imagem transparente (WebP leve). Camada 3: degradê até [cor de fundo da seção seguinte].
- A rolagem faz as nuvens subirem até cobrir tudo, sem corte aparente.
- O texto seguinte só aparece quando o fundo já está liso, com contraste de 4,5 para 1.
- No celular, use só o degradê. Com movimento reduzido, também.`, links: [{ label: "Ver o site", url: "https://white-desert.com/" }, { label: "Reel", url: "https://www.instagram.com/reel/DhTjvyRBzd3/", subtle: true }] },
        { num: "Letra", difficulty: "Alta", title: "Letra que vira fundo", subtitle: "Typography zoom. Site não identificado", simple: "O título cresce tanto que a pessoa entra dentro de uma letra. A cor dessa letra vira o fundo da próxima seção.", steps: ["Uma palavra curta aparece no centro da tela.", "A rolagem aproxima o texto, como um zoom.", "Uma letra só toma conta da tela.", "O fundo agora é a cor da letra e a nova seção começa sobre ele."], when: "Marcas de cor forte e uma palavra curta que resuma a ideia.", avoid: "Mais de uma vez na página, ou em palavra comprida. No celular ela já nasce pequena.", tech: "SVG ou texto com scale e transform-origin no meio de uma haste reta, como a do I, do L ou do T. Em letra redonda, sobra fundo aparecendo.", ask: `Crie uma passagem em que a palavra “[PALAVRA]” cresce até uma letra virar o fundo da próxima seção.
- Letra em [cor 1] sobre fundo [cor 2]. A próxima seção tem fundo [cor 1].
- O ponto do zoom fica no meio da haste reta da letra [I, L ou T].
- Tela presa por até 200% da altura. O zoom acelera no fim, para não parecer lento.
- Desenhe a palavra em SVG, para continuar nítida bem de perto.
- O título existe no HTML como texto de verdade. Com movimento reduzido, troque por uma mudança de cor simples.`, links: [{ label: "Assistir ao Reel", url: "https://www.instagram.com/reel/DhTjvyRBzd3/", subtle: true }] },
        { num: "Painel", difficulty: "Baixa", title: "Painel que cresce", subtitle: "Expanding panel. Vooban", simple: "O fundo da próxima seção já está na tela, bem pequeno. Ele cresce com a rolagem até cobrir tudo.", steps: ["Embaixo do texto surge um retângulo pequeno com a cor da próxima seção.", "Ele sobe e aumenta junto com a rolagem.", "Os cantos arredondados vão ficando retos.", "Quando enche a tela, o conteúdo novo aparece dentro dele."], when: "Apresentar a parte mais importante da página: método, oferta ou chamada final.", avoid: "Mostrar texto enquanto o painel ainda é pequeno. Ninguém consegue ler.", tech: "O mesmo truque da foto: clip-path: inset() com cantos arredondados, indo até zero.", ask: `Faça a seção [B] nascer de um painel pequeno que cresce com a rolagem.
- O painel começa no centro, embaixo, com uns 15% da largura e cantos de 16 px.
- Ele cresce até cobrir a tela e os cantos ficam retos.
- O texto da seção só aparece no último terço do crescimento.
- Use clip-path ou scale, nunca width e height.
- No celular, comece com 80% da largura. Com movimento reduzido, a seção aparece normal.`, links: [{ label: "Ver o site", url: "https://vooban.com/" }, { label: "Reel", url: "https://www.instagram.com/reel/DhTjvyRBzd3/", subtle: true }] },
        { num: "Profundidade", difficulty: "Baixa", title: "Seção que recua", subtitle: "Push-back effect. Site não identificado", simple: "A seção antiga encolhe um pouco e escurece, como se desse um passo para trás. A nova sobe na frente dela.", steps: ["A pessoa chega ao fim de uma seção.", "Essa seção diminui de leve e escurece.", "A próxima sobe por cima, mais clara e inteira.", "Ao voltar, tudo se desfaz na ordem inversa."], when: "Quase qualquer site. É a mais fácil de encaixar e combina com marca séria.", avoid: "Encolher demais ou escurecer rápido. A pessoa ainda pode estar lendo.", tech: "scale até 0,9 e uma camada preta com opacity, ligados à saída da seção. Veja o código pronto desta ficha.", ask: `Aplique o efeito de recuo entre as seções [A] e [B].
- Enquanto [A] sai da tela, ela encolhe até 90% e escurece até 60%.
- [B] sobe por cima, com cantos arredondados no topo.
- Só transform e opacity, ligados à rolagem. Rolar para trás desfaz.
- O escurecimento só começa quando [A] já está saindo.
- Com movimento reduzido, as seções só rolam normalmente.`, links: [{ label: "Assistir ao Reel", url: "https://www.instagram.com/reel/DhTjvyRBzd3/", subtle: true }] },
        { num: "Objeto", difficulty: "Alta", title: "Cartas que viajam", subtitle: "Shared elements. Site não identificado", simple: "Os mesmos cartões saem de uma seção, viajam com a rolagem e se abrem na seguinte.", steps: ["Os cartões aparecem empilhados na divisa.", "Eles descem junto com a pessoa, girando de leve.", "Na seção nova, se separam lado a lado.", "Cada um vira e mostra o conteúdo, como a lista de serviços."], when: "Quando os cartões são o assunto das duas seções: serviços, planos, etapas.", avoid: "Enfeite sem ligação com o texto. O objeto precisa ter motivo para viajar.", tech: "Um grupo só, preso com sticky, atravessa as duas seções. Com GSAP, o plugin Flip calcula o caminho entre as duas posições.", ask: `Crie três cartões que viajam da seção [A] para a seção [B].
- Em [A], eles estão empilhados e um pouco girados. Em [B], ficam lado a lado.
- São os mesmos elementos o tempo todo, sem duplicar conteúdo.
- A rolagem controla o caminho. No fim, os cartões viram e mostram: [serviço 1], [serviço 2], [serviço 3].
- No celular, sem viagem: os cartões ficam em coluna, já abertos.
- Com movimento reduzido, igual ao celular. O texto precisa ser lido por leitores de tela desde o começo.`, links: [{ label: "Assistir ao Reel", url: "https://www.instagram.com/reel/DhTjvyRBzd3/", subtle: true }] },
        { num: "Objeto", difficulty: "Alta", title: "Tela que vira página", subtitle: "Shared elements. JoyJam", simple: "Um celular aparece no meio da tela. A rolagem aproxima até a pessoa entrar nele, e a tela do aparelho vira a página.", steps: ["O aparelho aparece inteiro, com o aplicativo na tela.", "O conteúdo da tela clareia.", "O zoom avança e as bordas do aparelho saem dos lados.", "A tela dele agora é o fundo da próxima seção."], when: "Aplicativos, software e qualquer produto que tenha uma tela.", avoid: "Negócio sem produto digital. O aparelho vira enfeite.", tech: "Moldura em SVG com scale e origem no centro da tela. Quando enche, a seção seguinte começa com a mesma cor.", ask: `Crie uma passagem em que o celular se aproxima até a tela dele virar a página.
- O aparelho começa inteiro, no centro, com [print real do aplicativo].
- A rolagem dá zoom no centro da tela até as bordas saírem de vista.
- A cor da tela no fim é igual ao fundo da próxima seção: [cor].
- O título novo aparece só quando a tela já está cheia.
- Moldura em SVG, para não borrar. Com movimento reduzido, mostre o aparelho parado e siga para a seção.`, links: [{ label: "Reel", url: "https://www.instagram.com/reel/DhTjvyRBzd3/", subtle: true }] }
      ],
      blocks: [
        {
          type: "callout",
          title: "Antes de escolher",
          items: [
            "<strong>Uma ou duas por página.</strong> Se toda divisa tem efeito, nenhuma chama atenção. As outras podem ser só uma troca de cor.",
            "<strong>Escolha o lugar primeiro.</strong> O melhor ponto é antes da parte que você mais quer que a pessoa veja.",
            "<strong>Nunca antes do formulário.</strong> Quem quer falar com você não deve esperar uma animação."
          ]
        },
        {
          type: "table",
          title: "Qual passagem escolher",
          headers: ["Se você quer", "Use", "No celular", "Dificuldade"],
          rows: [
            ["Algo discreto, para qualquer marca", "Seção que recua", "Funciona igual", "Baixa"],
            ["Um ar leve e divertido", "Borda de bolhas", "Funciona igual, com bolhas menores", "Baixa"],
            ["Energia, contraste forte", "Corte na diagonal", "Use metade da inclinação", "Baixa"],
            ["Anunciar a parte principal", "Painel que cresce", "O painel já começa largo", "Baixa"],
            ["Valorizar uma foto ou vídeo", "Foto que toma a tela", "Use uma foto em pé", "Média"],
            ["Calma, sem corte visível", "Névoa que cobre", "Use só o degradê", "Média"],
            ["Visual de tecnologia", "Borda em pixels", "Menos quadrados", "Média"],
            ["Impacto com uma palavra", "Letra que vira fundo", "Teste a palavra em 375 px", "Alta"],
            ["Levar o assunto de uma parte à outra", "Cartas que viajam", "Cartões em coluna, sem viagem", "Alta"],
            ["Mostrar um aplicativo", "Tela que vira página", "Zoom mais curto", "Alta"]
          ]
        },
        {
          type: "list",
          title: "O que toda passagem precisa ter",
          items: [
            "Andar junto com a rolagem. Se a pessoa parar, o efeito para. Se voltar, ele se desfaz.",
            "Prender a tela por pouco tempo: até uma ou duas alturas de tela. Mais que isso parece travado.",
            "Mexer só em transform, opacity ou clip-path. Largura e altura pesam mais.",
            "A cor do fim igual à cor de fundo da próxima seção. Um tom diferente já denuncia a emenda.",
            "Texto parado e legível antes e depois do efeito, nunca no meio dele.",
            "Uma versão simples para navegador antigo e para quem pede movimento reduzido.",
            "Links do menu que pulam para uma seção precisam parar no conteúdo, e não no meio da passagem."
          ]
        },
        {
          type: "prompt",
          title: "Pedir uma passagem sem quebrar a página",
          label: "Pedido de passagem",
          text: `Na minha página, troque a divisa entre a seção [A] e a seção [B] pela passagem “[nome da passagem]”.
Mude só essa divisa. Não altere textos, cores nem as outras seções.
Regras:
- O efeito acompanha a rolagem e se desfaz ao voltar.
- Anime só transform, opacity ou clip-path.
- Prefira CSS (animation-timeline) dentro de @supports. Sem suporte, a seção aparece normal.
- A cor final é igual ao fundo da seção [B]: [cor].
- Respeite prefers-reduced-motion.
- No celular (375 px), nada rola para o lado e a tela não fica presa por mais de uma altura e meia.
- O link do menu para [B] para no começo do conteúdo.
Teste rolando devagar, rápido e de volta, no computador e no celular. Depois me diga em uma linha como ajustar a duração.`
        }
      ]
    },
    {
      id: "detalhes",
      num: "23",
      short: "Detalhes que encantam",
      title: "16 detalhes de sites que contam a história do produto",
      pages: "conteúdo novo",
      count: "33",
      desc: "Cinco sites animados, estudados cena por cena. Cada ficha pega um detalhe só, explica como ele funciona e traz o pedido pronto para fazer com a sua marca. As cinco últimas fichas são os detalhes que, segundo o vídeo de kopp, separam um site simples de um site caro.",
      origin: {
        fields: [
          ["Vídeo 1", "Post de luccas2santos, 1 de novembro de 2026. Mostra quatro sites: kebab, hambúrguer (All Star Burgers), energético (Ciao Energy) e ovos."],
          ["Vídeo 2", "Post de matusaelbrako, 4 de dezembro de 2026. Site da Golden Chicken, refeito com o Claude Code."],
          ["Como escrevi", "Vi os dois vídeos quadro a quadro e abri o site do Ciao Energy para ver por dentro. As explicações, os pedidos e os cuidados são do Ref."],
          ["Sites", "Só o do Ciao Energy tem link, porque foi o único endereço que consegui confirmar."]
        ],
        links: [
          { label: "Vídeo 1", url: "https://www.instagram.com/p/DfNvTI8AlC7/" },
          { label: "Vídeo 2", url: "https://www.instagram.com/p/Dgh-yjkAC7K/" },
          { label: "Ciao Energy", url: "https://www.ciaoenergy.com/" }
        ]
      },
      first: [
        {
          type: "watch",
          title: "Assista antes de copiar",
          items: [
            { code: "DfNvTI8AlC7", scene: "detalhes/produto-que-se-monta-ao-rolar", label: "Quatro sites de comida e bebida", text: "Kebab, hambúrguer, energético e ovos. Repare que o produto nunca sai da tela." },
            { code: "Dgh-yjkAC7K", scene: "detalhes/fitas-cruzadas", label: "Golden Chicken", text: "A marca aparece em cada detalhe, da divisa entre seções ao tocador de vídeo." }
          ]
        }
      ],
      cards: [
        { num: "Kebab", difficulty: "Alta", title: "Produto que se monta ao rolar", subtitle: "Site de kebab", simple: "O produto começa vazio e vai se formando enquanto a pessoa rola, como um filme que ela controla com o dedo.", steps: ["Na abertura, só o pão flutua no centro, com uma sombra leve embaixo.", "A rolagem torce o pão no ar e os ingredientes chegam de fora da tela.", "Tudo se junta e enrola até virar o produto pronto.", "Ele pousa em cima do cartão da seção seguinte, sem nenhum corte."], when: "Produto físico com etapas bonitas: comida, cosmético, móvel, embalagem.", avoid: "Página que precisa abrir rápido em internet fraca. São dezenas de imagens.", tech: "Um vídeo de 3 a 5 segundos vira de 60 a 120 imagens WebP, desenhadas num canvas conforme a rolagem. Carregue a primeira imagem logo e as outras aos poucos. Veja o código pronto desta ficha.", ask: `Crie uma abertura em que [produto] se monta conforme a rolagem.
- Tenho uma sequência de [90] imagens em [pasta], do produto vazio ao produto pronto, todas do mesmo tamanho e com o mesmo fundo [cor].
- Desenhe as imagens num canvas preso na tela por cerca de 300% da altura. A rolagem escolhe a imagem. Voltar desfaz.
- Mostre a primeira imagem na hora e carregue as outras em segundo plano, começando pelas mais próximas.
- O título some enquanto o produto se monta. No fim, o produto pousa sobre o cartão da próxima seção.
- No celular, use metade das imagens, em tamanho menor. Com movimento reduzido, mostre só a imagem final.
- Descreva o produto em texto para leitores de tela.`, links: [{ label: "Ver no vídeo", url: "https://www.instagram.com/p/DfNvTI8AlC7/" }, { label: "Estudo de caso (Codrops)", url: "https://tympanus.net/codrops/2025/10/16/creating-smooth-scroll-synchronized-animation-for-optikka-from-html5-video-to-frame-sequences/", subtle: true }] },
        { num: "Hambúrguer", difficulty: "Média", title: "Camadas que se separam", subtitle: "All Star Burgers", simple: "O produto se abre no ar, camada por camada, e cada parte ganha uma legenda curta.", steps: ["O produto aparece inteiro, em uma foto forte.", "Com a rolagem, as partes sobem e descem, deixando espaço entre elas.", "Uma linha fina liga cada parte ao nome dela.", "Depois tudo volta a se juntar para a cena seguinte."], when: "Quando a qualidade está no que vai dentro: ingredientes, materiais, etapas de um serviço.", avoid: "Mais de seis camadas. A pessoa não lê tudo.", tech: "Cada parte é uma imagem com fundo transparente. A rolagem muda só o translateY. Veja o código pronto desta ficha.", ask: `Mostre [produto] se abrindo em camadas conforme a rolagem.
- Camadas, de cima para baixo: [lista], cada uma em uma imagem com fundo transparente.
- Elas começam juntas e se afastam. A cada camada aparece uma linha e uma legenda de até quatro palavras.
- Mexa só no translateY de cada parte. A tela fica presa por no máximo 150% da altura.
- No celular, as legendas ficam ao lado, sem linha, e nada passa da borda.
- Com movimento reduzido, mostre o produto já aberto, com as legendas.`, links: [{ label: "Ver no vídeo", url: "https://www.instagram.com/p/DfNvTI8AlC7/", subtle: true }] },
        { num: "Hambúrguer", difficulty: "Alta", title: "Caixa que fecha a história", subtitle: "All Star Burgers", simple: "No fim da apresentação, o produto entra na embalagem, a tampa fecha e a marca aparece na frente.", steps: ["O produto pronto ganha companhia: batata, molho e bebida.", "Tudo cai dentro de uma caixa aberta.", "A tampa desce e a caixa fica de frente, só com a marca.", "A caixa vira a passagem para o cardápio."], when: "Loja, delivery, presente, assinatura. A embalagem é a assinatura da marca.", avoid: "Marca sem embalagem própria. Mostrar uma caixa que não existe engana.", tech: "Mesma técnica de sequência de imagens, ou três camadas: fundo da caixa, produtos e tampa com rotateX.", ask: `Termine a apresentação de [produto] com a embalagem da marca se fechando.
- Os itens [lista] entram na caixa em sequência, a tampa fecha e a frente mostra o logo [arquivo].
- O logo fica parado e legível por pelo menos meia tela de rolagem.
- Logo depois começa a seção [cardápio ou loja], com fundo da mesma cor da cena.
- Use a embalagem real da marca: [foto ou arquivo]. Se não houver, me avise em vez de inventar.
- Com movimento reduzido, mostre a caixa fechada.`, links: [{ label: "Ver no vídeo", url: "https://www.instagram.com/p/DfNvTI8AlC7/", subtle: true }] },
        { num: "Hambúrguer", difficulty: "Média", title: "Uma frase por parada", subtitle: "All Star Burgers", simple: "O produto fica no centro e as frases se revezam em volta dele. Cada parada da rolagem diz uma coisa só.", steps: ["A primeira frase aparece à esquerda, grande e curta.", "A rolagem muda o produto e a frase seguinte entra do outro lado.", "Cada frase tem de duas a quatro palavras.", "No fim, o produto dá lugar à lista completa."], when: "Quando você tem três ou quatro argumentos fortes e uma imagem boa.", avoid: "Parágrafos. Se precisa explicar muito, use uma seção comum.", tech: "Produto preso com sticky. As frases são blocos normais, cada um com sua altura de tela, então funcionam até sem JavaScript.", ask: `Crie uma seção com [produto] preso no centro e quatro frases que se revezam.
Frases: 1. [frase] 2. [frase] 3. [frase] 4. [frase]
- Cada frase tem no máximo quatro palavras em letra grande e uma linha de apoio.
- Elas alternam de lado: esquerda, direita, esquerda, direita.
- Só uma aparece por vez. O produto muda de ângulo ou de foto junto com ela.
- As frases são texto de verdade no HTML, na ordem certa.
- No celular, a frase fica embaixo do produto, nunca em cima dele.`, links: [{ label: "Ver no vídeo", url: "https://www.instagram.com/p/DfNvTI8AlC7/", subtle: true }] },
        { num: "Energético", difficulty: "Média", title: "Palco que muda de cor", subtitle: "Ciao Energy", simple: "Os produtos ficam em fila, no escuro. O do centro acende, e o cenário inteiro pega a cor dele.", steps: ["Várias latas aparecem lado a lado, em arco, quase apagadas.", "A do centro recebe a luz e mostra a cor.", "A pessoa arrasta ou usa as setas para trocar.", "O nome e uma faixa de cores embaixo mostram em qual ela está."], when: "Linha com variações: sabores, cores, modelos, planos.", avoid: "Produtos sem diferença visível. O palco fica repetitivo.", tech: "No site original é um modelo 3D só, com rótulos trocados e uma imagem de luz (three.js e GSAP). A versão simples usa fotos com fundo transparente e troca uma variável de cor. Veja o código pronto desta ficha.", ask: `Crie um palco de produtos em que o do centro acende e muda a cor do cenário.
- Produtos: [nome, foto com fundo transparente e cor de cada um].
- O do centro fica maior e com cor. Os dos lados ficam escuros e menores.
- O fundo faz um degradê com a cor do produto ativo, em 0,5 s.
- Troca com setas, arraste, toque e teclado. O nome do produto é lido em voz alta por leitores de tela.
- Confira o contraste do texto em todas as cores: no mínimo 4,5 para 1.
- Comece com fotos. Só use 3D se eu pedir.`, links: [{ label: "Ver o site", url: "https://www.ciaoenergy.com/" }, { label: "Vídeo", url: "https://www.instagram.com/p/DfNvTI8AlC7/", subtle: true }] },
        { num: "Energético", difficulty: "Alta", title: "Produto que gira e explica", subtitle: "Ciao Energy", simple: "Ao escolher um produto, ele chega perto e vai girando. Cada lado que aparece traz uma informação.", steps: ["O fundo vira a cor do produto escolhido.", "Ele cresce, inclina e gira com a rolagem.", "A cada parada surge um título curto e duas linhas de texto.", "Ícones na lateral mostram quantas paradas existem."], when: "Produto com informação no rótulo: composição, uso, medida, certificado.", avoid: "Giro sem parada. A pessoa precisa de tempo para ler.", tech: "Um arquivo .glb no three.js, com a rotação ligada à rolagem. Alternativa leve: 36 fotos do produto em volta, como sequência de imagens.", ask: `Crie uma seção em que [produto] gira com a rolagem e para em [quatro] pontos.
- Paradas: 1. [título e texto] 2. [título e texto] 3. [título e texto] 4. [título e texto]
- Em cada parada o giro desacelera e o texto entra ao lado.
- Ícones na lateral mostram a parada atual e servem de atalho.
- Use [arquivo .glb ou 36 fotos]. O arquivo 3D deve ter no máximo 2 MB.
- Se o aparelho não aguentar 3D, mostre uma foto por parada.
- Com movimento reduzido, mostre as quatro informações em lista.`, links: [{ label: "Ver o site", url: "https://www.ciaoenergy.com/" }, { label: "Vídeo", url: "https://www.instagram.com/p/DfNvTI8AlC7/", subtle: true }] },
        { num: "Ovos", difficulty: "Alta", title: "Mascote que entra em cena", subtitle: "Site de ovos", simple: "A página abre vazia. O mascote entra andando, faz a graça dele e só então o texto aparece.", steps: ["O fundo liso segura a atenção por um instante.", "A galinha entra pela esquerda, para e se ajeita na palha.", "Os ovos, que são o produto, caem do alto.", "O título e o menu surgem no espaço livre. Na rolagem, os ovos descem junto para a próxima seção."], when: "Marca com personagem, público familiar, comida, infantil, pets.", avoid: "Cena com mais de três segundos antes do título. Quem volta ao site se irrita.", tech: "Ilustração em SVG ou Lottie com as partes separadas. Toque a cena uma vez por visita e deixe o título no HTML desde o começo.", ask: `Crie uma abertura com o mascote [descrição ou arquivo].
- Sequência: ele entra pela esquerda, para, faz [gesto] e o produto [produto] aparece.
- Tudo em até 2,5 segundos. O título e o botão já podem ser clicados desde o início.
- Mostre a cena completa só na primeira visita. Depois, comece do quadro final.
- Na rolagem, o produto desce junto até a seção [próxima].
- Partes separadas em SVG: corpo, asa, pés e cabeça.
- Com movimento reduzido, mostre o quadro final parado.`, links: [{ label: "Ver no vídeo", url: "https://www.instagram.com/p/DfNvTI8AlC7/", subtle: true }] },
        { num: "Ovos", difficulty: "Baixa", title: "Notas feitas à mão", subtitle: "Site de ovos", simple: "Setas e palavras com jeito de caneta apontam para o produto. A borda da seção parece papel rasgado.", steps: ["O produto fica grande, no centro da seção.", "Setas tortas são desenhadas, uma por vez.", "Na ponta de cada uma há uma observação curta.", "O fundo tem borda irregular, como pincelada."], when: "Marcas artesanais, comida, ateliê, educação.", avoid: "Letra de mão em texto longo ou pequeno. Use só nas notas.", tech: "Setas em SVG com stroke-dashoffset. A borda rasgada é um SVG esticado na largura toda, na cor da seção.", ask: `Adicione notas feitas à mão em volta de [produto].
- Notas: [até cinco observações de no máximo cinco palavras].
- Cada nota tem uma seta torta em SVG, que se desenha quando entra na tela, em sequência.
- Fonte manuscrita só nas notas, com 18 px ou mais. O resto usa a fonte da marca.
- A borda da seção é irregular, como papel rasgado, na cor [cor].
- No celular, as notas viram uma lista embaixo do produto.`, links: [{ label: "Ver no vídeo", url: "https://www.instagram.com/p/DfNvTI8AlC7/", subtle: true }] },
        { num: "Frango", difficulty: "Baixa", title: "Pílula com foto no título", subtitle: "Golden Chicken", simple: "As palavras mais importantes do título ficam dentro de uma cápsula com uma foto pequena do produto.", steps: ["A cápsula vazia desliza primeiro, com a foto dentro.", "As palavras de destaque aparecem nela, na cor da marca.", "O resto do título sobe em seguida, linha por linha.", "Tudo termina em menos de um segundo."], when: "Título com uma promessa curta que merece destaque.", avoid: "Duas cápsulas no mesmo título.", tech: "span com display: inline-flex, border-radius grande e a imagem com alt vazio. A cápsula cresce com clip-path.", ask: `No título “[título completo]”, coloque as palavras “[destaque]” dentro de uma cápsula.
- A cápsula tem fundo [cor], texto [cor] e uma foto redonda de [produto] no começo.
- Ordem: a cápsula abre da esquerda para a direita, depois o resto do título sobe de uma máscara. Até 0,9 s no total.
- A cápsula acompanha o tamanho do texto e quebra de linha sem estourar no celular.
- A foto é enfeite: use alt vazio. O título continua uma frase só para leitores de tela.`, links: [{ label: "Ver no vídeo", url: "https://www.instagram.com/p/Dgh-yjkAC7K/", subtle: true }] },
        { num: "Frango", difficulty: "Baixa", title: "Botão com surpresa", subtitle: "Golden Chicken", simple: "Uma pontinha do desenho aparece na borda do botão. Ao passar o mouse, ele pula para dentro.", steps: ["Parado, o botão mostra só o topo de um baldinho de frango.", "Ao apontar ou chegar com Tab, o baldinho sobe com um pulinho.", "O texto continua legível.", "Ao sair, ele volta a se esconder."], when: "O botão principal da página, uma vez só.", avoid: "Todos os botões com desenho. A surpresa acaba.", tech: "SVG posicionado dentro do botão com overflow: hidden e translateY. Veja o código pronto desta ficha.", ask: `No botão principal “[texto]”, esconda um desenho pequeno de [objeto da marca].
- Parado, só o topo do desenho aparece na borda de baixo.
- Em hover e em foco pelo teclado, ele sobe em 0,3 s, com um pulinho discreto.
- O desenho não cobre o texto e não muda o tamanho do botão.
- No celular, ele já aparece meio para fora, porque lá não existe hover.
- O desenho é enfeite: use aria-hidden.`, links: [{ label: "Ver no vídeo", url: "https://www.instagram.com/p/Dgh-yjkAC7K/", subtle: true }] },
        { num: "Frango", difficulty: "Baixa", title: "Som escrito", subtitle: "Golden Chicken", simple: "CROC, NHAM, TSSS: adesivos com sons aparecem perto da foto e fazem a pessoa imaginar o barulho.", steps: ["O adesivo surge ao lado da ação: a mordida, a fritura.", "Ele entra com um pulinho e uma leve inclinação.", "Fica balançando bem devagar.", "Cada seção tem um som diferente, sempre com a mesma letra."], when: "Comida, bebida, brinquedo, oficina, academia. Tudo que tem barulho.", avoid: "Saúde, direito e finanças. Também mais de um adesivo por tela.", tech: "Texto com contorno grosso: paint-order: stroke em SVG ou text-shadow. Entrada com scale e rotate.", ask: `Crie adesivos de som para a marca [marca].
- Sons e lugares: [“CROC!” perto da mordida], [“TSSS!” perto da chapa], [“HUMM!” perto do prato].
- Mesma letra, cor [cor] e contorno grosso [cor], com inclinação de 4 a 8 graus.
- Entram com um pulinho quando a foto aparece e depois balançam de leve.
- Um por tela, sem cobrir rosto, produto ou botão.
- São enfeite: aria-hidden. Com movimento reduzido, ficam parados.`, links: [{ label: "Ver no vídeo", url: "https://www.instagram.com/p/Dgh-yjkAC7K/", subtle: true }] },
        { num: "Frango", difficulty: "Baixa", title: "Fitas cruzadas", subtitle: "Golden Chicken", simple: "Duas fitas com o nome da marca passam inclinadas, uma para cada lado, na divisa entre a foto e a página.", steps: ["Uma fita clara e uma na cor da marca se cruzam em um ângulo pequeno.", "O texto desliza sem parar, em sentidos opostos.", "Um desenho separa uma palavra da outra.", "Elas escondem o corte entre a foto e a seção seguinte."], when: "Marcas jovens, comida, esporte, eventos.", avoid: "Texto importante nas fitas. Ninguém para para ler.", tech: "Duas faixas com rotate de 2 a 3 graus e a lista duplicada com translateX em laço. Veja o código pronto desta ficha.", ask: `Crie duas fitas cruzadas na divisa entre [seção A] e [seção B].
- Fita 1: “[palavra]”, fundo [cor]. Fita 2: “[palavra]”, fundo [cor]. Um ícone da marca separa as repetições.
- Inclinação de 2 a 3 graus, cada uma para um lado. O texto desliza em sentidos opostos, devagar.
- Elas passam das bordas da tela, sem criar rolagem lateral.
- Pausam quando a pessoa aponta e quando saem da tela.
- A segunda cópia da lista leva aria-hidden. Com movimento reduzido, ficam paradas.`, links: [{ label: "Ver no vídeo", url: "https://www.instagram.com/p/Dgh-yjkAC7K/", subtle: true }] },
        { num: "Frango", difficulty: "Média", title: "Cartão com cara de embalagem", subtitle: "Golden Chicken", simple: "Cada cartão do cardápio tem o formato da caixinha do produto, e a comida sai por cima.", steps: ["O cartão é desenhado como uma embalagem aberta.", "A foto do produto fica atrás da borda e passa do topo.", "Nome, descrição e preço ficam no rótulo.", "Ao apontar, a comida sobe um pouco."], when: "Cardápio, loja, kits. Vale para saquinho, pote, envelope ou pasta.", avoid: "Forma complicada que rouba espaço do nome e do preço.", tech: "Duas camadas com a foto no meio: fundo da caixa, foto com fundo transparente e frente da caixa. A forma vem de clip-path ou SVG.", ask: `Transforme os cartões de [produtos] na forma da embalagem da marca: [descrição ou foto].
- Três camadas: fundo da embalagem, foto do produto com fundo transparente e frente com o rótulo.
- O produto passa cerca de 20% acima da borda. Em hover e foco, sobe mais 10 px.
- No rótulo: nome, uma linha de descrição, preço real e o botão [ação].
- Todos com a mesma altura, em uma fila que desliza com o dedo no celular.
- O texto fica dentro da área reta, com contraste de 4,5 para 1.`, links: [{ label: "Ver no vídeo", url: "https://www.instagram.com/p/Dgh-yjkAC7K/", subtle: true }] },
        { num: "Frango", difficulty: "Média", title: "Passo que acende", subtitle: "Golden Chicken", simple: "Os passos ficam apagados e acendem um por vez. Um bonequinho marca em qual você está.", steps: ["Quatro cartões lado a lado explicam como pedir.", "Só o atual está com cor. Os outros ficam claros.", "O baldinho pula para o próximo cartão conforme a rolagem.", "Embaixo, o prato gira devagar e liga os passos ao resultado."], when: "Como pedir, como agendar, como funciona.", avoid: "Passos apagados demais. Eles ainda precisam ser lidos.", tech: "IntersectionObserver ou animation-timeline mudam uma classe por cartão. O boneco é um elemento só, movido com transform.", ask: `Crie a seção “[Como pedir]” com quatro passos que acendem em sequência.
Passos: 1. [passo] 2. [passo] 3. [passo] 4. [passo]
- Só o passo atual tem cor cheia. Os outros ficam mais claros, sem passar do contraste mínimo de 4,5 para 1 no texto.
- Um desenho pequeno de [objeto da marca] pula de um cartão para o outro.
- A rolagem controla a ordem. Clicar em um passo também acende.
- É uma lista ordenada (ol) no HTML.
- No celular, os passos ficam em coluna, com o desenho na lateral.`, links: [{ label: "Ver no vídeo", url: "https://www.instagram.com/p/Dgh-yjkAC7K/", subtle: true }] },
        { num: "Frango", difficulty: "Média", title: "Pergunta que monta o pedido", subtitle: "Golden Chicken", simple: "“Pra quantas pessoas?” A pessoa toca em um número e a página já sugere o que pedir.", steps: ["Uma pergunta simples, com três ou quatro respostas em botões.", "A resposta escolhida muda a foto e a lista de sugestões.", "Cada sugestão traz nome, preço e o caminho para pedir.", "Um texto circular em volta da foto reforça a marca."], when: "Cardápio grande, planos, serviços com pacotes. Ajuda quem está em dúvida.", avoid: "Várias perguntas seguidas. Aí vira formulário.", tech: "Botões de rádio de verdade. O CSS mostra a lista da opção marcada, então funciona até sem JavaScript.", ask: `Crie um ajudante de escolha com a pergunta “[Pra quantas pessoas?]”.
- Respostas: [1], [2], [4], [6 ou mais]. Para cada uma, sugira: [produtos e preços reais].
- Ao tocar, a foto e a lista mudam em 0,3 s, sem a página pular de altura.
- Cada sugestão tem um botão que leva para [pedido ou WhatsApp] já com o item escrito.
- Use botões de rádio de verdade, que funcionam com as setas do teclado.
- Uma resposta já vem marcada, para nunca aparecer vazio.`, links: [{ label: "Ver no vídeo", url: "https://www.instagram.com/p/Dgh-yjkAC7K/", subtle: true }] },
        { num: "Frango", difficulty: "Baixa", title: "Vídeo vestido com a marca", subtitle: "Golden Chicken", simple: "O tocador de vídeo ganha moldura, barra e legendas com a cara da marca, em vez do visual padrão.", steps: ["A moldura usa a cor e a textura da marca.", "Desenhos ficam pendurados nos cantos, por fora.", "A barra e os botões usam as mesmas cores.", "A legenda aparece palavra por palavra, com o destaque em outra cor."], when: "Vídeo de apresentação, depoimento, receita, bastidores.", avoid: "Tocar com som sozinho. Deixe a pessoa apertar o play.", tech: "Elemento video com controles próprios em botões de verdade e legenda em arquivo .vtt.", ask: `Vista o tocador de vídeo da página com a identidade da marca.
- Moldura [cor], textura [textura] na parte de baixo e um desenho de [objeto] em cada canto, por fora.
- Botões próprios de tocar, som e tela cheia, com 44 px ou mais e nome para leitores de tela.
- Barra de progresso na cor [cor], que funciona com arraste e com as setas do teclado.
- Legenda ligada desde o começo, com as palavras-chave em [cor].
- O vídeo só carrega depois do clique. Antes disso, mostre uma capa leve.`, links: [{ label: "Ver no vídeo", url: "https://www.instagram.com/p/Dgh-yjkAC7K/", subtle: true }] },
        {
          "num": "Cartão 1",
          "difficulty": "Média",
          "title": "Interface por cima da foto",
          "subtitle": "UI overlay no cartão",
          "simple": "Ao passar o mouse, surge sobre a foto um pedaço de tela do produto: um painel, uma lista marcada ou um gráfico.",
          "steps": [
            "O cartão mostra só a foto.",
            "No hover, a foto escurece um pouco.",
            "A telinha do produto sobe e aparece."
          ],
          "when": "Para mostrar o que o produto faz sem abrir outra página.",
          "avoid": "Telinha com texto miúdo que ninguém lê.",
          "tech": "Camada absoluta com opacity e translateY. No celular, mostre já aberta.",
          "ask": "Nos cartões de [serviço], mostre no hover uma pequena interface por cima da foto. No toque e no teclado, a interface precisa aparecer também.",
          "links": [
            {
              "label": "Exemplo: Clear Street",
              "url": "https://www.clearstreet.io"
            },
            {
              "label": "Exemplo: Biograph",
              "url": "https://www.biograph.com",
              "subtle": true
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhY3e0rKtXH/"
            }
          ]
        },
        {
          "num": "Cartão 2",
          "difficulty": "Média",
          "title": "Foto que aparece no cartão",
          "subtitle": "Image reveal",
          "simple": "Os cartões começam só com número e texto. No hover, uma foto toma o cartão inteiro.",
          "steps": [
            "Cartões claros, com número grande.",
            "Passe o mouse em um.",
            "A foto cresce de um canto até cobrir tudo."
          ],
          "when": "Números de destaque, plantas, unidades, produtos.",
          "avoid": "Esconder na foto uma informação essencial.",
          "tech": "clip-path: inset() ou circle() na imagem.",
          "ask": "Crie cartões com número grande que, no hover e no foco, revelam uma foto cobrindo o cartão a partir de um canto, mantendo o texto legível.",
          "links": [
            {
              "label": "Exemplo: Horizonte Village",
              "url": "https://horizonte-village.com"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhY3e0rKtXH/"
            }
          ]
        },
        {
          "num": "Cartão 3",
          "difficulty": "Baixa",
          "title": "Canto que muda de forma",
          "subtitle": "Shape change",
          "simple": "No hover, um canto do cartão se recorta ou se arredonda, como uma etiqueta abrindo.",
          "steps": [
            "Cartão com cantos retos.",
            "No hover, um canto muda de forma.",
            "No recorte pode surgir uma seta ou um ícone."
          ],
          "when": "Detalhe discreto que dá vida sem distrair.",
          "avoid": "Mudar o tamanho do cartão e empurrar os vizinhos.",
          "tech": "clip-path: polygon() com o mesmo número de pontos nos dois estados.",
          "ask": "No hover do cartão, recorte o canto superior direito com clip-path animado e mostre uma seta no espaço aberto. Nada ao redor pode se mover.",
          "links": [
            {
              "label": "Exemplo: ORECA",
              "url": "https://www.oreca.com"
            },
            {
              "label": "Exemplo: Terminal",
              "url": "https://terminal-industries.com",
              "subtle": true
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhY3e0rKtXH/"
            }
          ]
        },
        {
          "num": "Cartão 4",
          "difficulty": "Baixa",
          "title": "Texto que sobe no hover",
          "subtitle": "Text reveal",
          "simple": "O cartão continua igual e o texto extra sobe de baixo quando a pessoa passa o mouse.",
          "steps": [
            "Foto com nome curto embaixo.",
            "No hover, o bloco de texto sobe.",
            "Sai o mouse, o texto desce."
          ],
          "when": "Depoimentos, equipe, portfólio.",
          "avoid": "Deixar o texto só no hover: no celular ele some.",
          "tech": "translateY dentro de um contêiner com overflow hidden.",
          "ask": "Nos cartões de [depoimento ou equipe], faça o texto completo subir no hover e no foco. No celular, o texto fica sempre visível.",
          "links": [
            {
              "label": "Exemplo: Noovo",
              "url": "https://noovolife.com"
            },
            {
              "label": "Exemplo: Widelab",
              "url": "https://www.widelab.co",
              "subtle": true
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhY3e0rKtXH/"
            }
          ]
        },
        {
          "num": "Cartão 5",
          "difficulty": "Baixa",
          "title": "Fundo do cartão que muda",
          "subtitle": "Background change",
          "simple": "No hover, o fundo do cartão troca de cor, vira um degradê ou ganha uma textura.",
          "steps": [
            "Cartões iguais e neutros.",
            "No hover, o fundo de um muda.",
            "O texto troca de cor junto para continuar legível."
          ],
          "when": "Lista de serviços ou planos.",
          "avoid": "Degradê que derruba o contraste do texto.",
          "tech": "Pseudo-elemento com o fundo novo e transição de opacity.",
          "ask": "No hover e no foco, troque o fundo do cartão por [cor ou degradê da marca], mantendo contraste de 4,5 para 1.",
          "links": [
            {
              "label": "Exemplo: Neverhack",
              "url": "https://neverhack.com"
            },
            {
              "label": "Exemplo: Agrumea Farm",
              "url": "https://www.agrumeafarm.it",
              "subtle": true
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhY3e0rKtXH/"
            }
          ]
        },
        {
          "num": "Cartão 6",
          "difficulty": "Média",
          "title": "Peças de dentro que se mexem",
          "subtitle": "Micro interactions",
          "simple": "No hover, os elementos dentro do cartão se movem: um cubo gira, um ícone pula, um quadrado marca.",
          "steps": [
            "Cada cartão tem um objeto próprio.",
            "No hover, só o objeto daquele cartão se mexe.",
            "Ao sair, ele volta suave."
          ],
          "when": "Três ou quatro serviços que você quer diferenciar.",
          "avoid": "Todos os objetos se mexendo sem parar.",
          "tech": "CSS transform no SVG interno, disparado pelo hover do cartão.",
          "ask": "Dê a cada cartão um desenho simples em SVG que se move só quando o cartão recebe hover ou foco, combinando com o assunto do cartão.",
          "links": [
            {
              "label": "Exemplo: Dapper",
              "url": "https://www.dapper.agency"
            },
            {
              "label": "Exemplo: Form&Fun",
              "url": "https://formandfun.co",
              "subtle": true
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhY3e0rKtXH/"
            }
          ]
        },
        {
          "num": "Cartão 7",
          "difficulty": "Média",
          "title": "Lista e prévia ligadas",
          "subtitle": "Linked preview",
          "simple": "Passando o mouse numa linha da lista, a imagem correspondente troca em outro canto da seção.",
          "steps": [
            "De um lado, a lista. Do outro, a imagem.",
            "No hover de uma linha, a imagem troca.",
            "A linha escolhida fica destacada."
          ],
          "when": "Programação de evento, artigos, projetos.",
          "avoid": "Carregar todas as imagens grandes de uma vez.",
          "tech": "Um data-img em cada linha e troca de src com transição de opacity.",
          "ask": "Monte uma lista de [itens] em que o hover ou foco em cada linha troca a imagem ao lado com uma transição curta. No celular, mostre a imagem dentro de cada linha.",
          "links": [
            {
              "label": "Exemplo: OFFF",
              "url": "https://www.offforum.com"
            },
            {
              "label": "Exemplo: Anuc Home",
              "url": "https://www.anuchome.com",
              "subtle": true
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhY3e0rKtXH/"
            }
          ]
        },
        {"num":"Sanfona 1","difficulty":"Média","title":"Sanfona de fotos","subtitle":"Image panels","simple":"Painéis lado a lado com fotos grandes. O escolhido se abre e mostra o texto.","steps":["Três a cinco painéis na horizontal.","No hover ou toque, um cresce e os outros encolhem.","O texto aparece só no painel aberto."],"when":"Serviços, destinos, linhas de produto.","avoid":"Foto escura demais atrás de texto claro sem contraste.","tech":"flex-grow com transition; botões para funcionar no teclado.","ask":"Crie uma sanfona horizontal de fotos com [itens]: um painel aberto por vez, no toque e no teclado. No celular, empilhe na vertical.","links":[{"label":"Exemplo","url":"https://www.usavionix.com"},{"label":"Vídeo","url":"https://www.instagram.com/reel/DhbVCy7KUYM/"}]},
        {"num":"Sanfona 2","difficulty":"Média","title":"Sanfona de funções do produto","subtitle":"Product features","simple":"Fechada dá a visão geral; ao passar o mouse, a coluna mostra como a função trabalha.","steps":["Uma coluna por função, na ordem de uso.","Ao abrir, entram a explicação e uma imagem do produto.","As outras continuam mostrando o nome."],"when":"Sistema, aplicativo ou serviço com etapas.","avoid":"Esconder o essencial atrás do hover.","tech":"CSS grid com colunas animadas e foco igual ao hover.","ask":"Mostre as etapas [lista] em colunas que se expandem com mouse, foco ou toque, cada uma com texto curto e uma tela do produto.","links":[{"label":"Exemplo","url":"https://calendly.com"},{"label":"Vídeo","url":"https://www.instagram.com/reel/DhbVCy7KUYM/"}]},
        {"num":"Sanfona 3","difficulty":"Média","title":"Sanfona de tela inteira","subtitle":"Fullscreen accordion","simple":"Cada painel ocupa quase a tela toda e parece uma página própria, com número e letra grande.","steps":["Painéis fechados viram faixas estreitas numeradas.","O aberto ganha título grande e imagem.","Clicar em outra faixa troca o painel."],"when":"Portfólio, agência, apresentação de poucos capítulos.","avoid":"Mais de cinco painéis.","tech":"Altura com 100svh e largura animada com flex.","ask":"Faça uma sanfona de tela cheia com [3 a 4] capítulos, faixas laterais numeradas e texto grande no aberto. No celular, vire seções normais.","links":[{"label":"Exemplo","url":"https://wearetheromans.com"},{"label":"Vídeo","url":"https://www.instagram.com/reel/DhbVCy7KUYM/"}]},
        {"num":"Sanfona 4","difficulty":"Média","title":"Sanfona de depoimentos","subtitle":"Client testimonials","simple":"Depoimentos lado a lado: o aberto mostra a frase inteira e quem falou.","steps":["Cada faixa tem o nome ou logo do cliente.","A aberta ganha espaço para a frase.","O resto fica visível para convidar o clique."],"when":"Quando há depoimentos reais e um pouco mais longos.","avoid":"Depoimento inventado ou sem autorização.","tech":"Botões com aria-expanded e flex-grow.","ask":"Crie uma sanfona horizontal com os depoimentos reais que vou colar. Um aberto por vez, com nome e cargo. Não invente nenhum.","links":[{"label":"Exemplo","url":"https://rogo.com"},{"label":"Vídeo","url":"https://www.instagram.com/reel/DhbVCy7KUYM/"}]},
        {"num":"Sanfona 5","difficulty":"Média","title":"Sanfona com microinterações","subtitle":"Micro interactions","simple":"A sanfona clássica, com cuidado no hover, na entrada do texto e em uma imagem que aparece junto.","steps":["No hover, a linha muda de cor ou o ícone gira.","Ao abrir, o texto entra suave.","Uma imagem pequena acompanha a resposta."],"when":"Perguntas frequentes com a cara da marca.","avoid":"Abertura lenta.","tech":"details e summary, com transição e prefers-reduced-motion.","ask":"Melhore minhas perguntas frequentes com hover, ícone que vira de mais para menos e texto entrando suave, sem perder o teclado.","links":[{"label":"Vídeo","url":"https://www.instagram.com/reel/DhbVCy7KUYM/"}]},
        {"num":"Detalhe 1","difficulty":"Alta","title":"Menu que muda de forma","subtitle":"Morphing menu","simple":"Ao passar de um item para outro, o painel não fecha e abre de novo: ele muda de tamanho e o conteúdo desliza um pouco para o lado.","steps":["Use um único painel para todos os itens.","Anime largura, altura e posição.","Entre o conteúdo novo com um leve deslize."],"when":"Menu com vários grupos de links.","avoid":"Demora que faz a pessoa esperar para clicar.","tech":"Um só painel com transição; no celular, menu simples.","ask":"Faça o menu usar um único painel que muda de tamanho e posição entre os itens, com o conteúdo deslizando de leve. Funcione no teclado e respeite movimento reduzido.","links":[{"label":"Vídeo","url":"https://www.instagram.com/reel/DheC41MNLh_/"},{"label":"Exemplo: Sphere","url":"https://www.getsphere.com/"}]},
        {"num":"Detalhe 2","difficulty":"Média","title":"Borda com brilho entre seções","subtitle":"Glowing edge","simple":"A seção de baixo sobe em uma curva grande, com a borda desfocada na cor da foto. As duas partes se misturam.","steps":["Desenhe uma curva larga.","Desfoque a borda.","Tire a cor do brilho da própria foto."],"when":"Passagem da capa com foto para o texto.","avoid":"Brilho em toda divisão do site.","tech":"border-radius largo ou SVG, com box-shadow ou blur.","ask":"Faça a segunda seção subir sobre a foto da capa em uma curva ampla, com borda desfocada na cor [da foto], só nessa passagem.","links":[{"label":"Vídeo","url":"https://www.instagram.com/reel/DheC41MNLh_/"},{"label":"Exemplo: Corridor","url":"https://corridoradvisors.com/"}]},
        {"num":"Detalhe 3","difficulty":"Baixa","title":"Grade bento simples","subtitle":"Minimal bento grid","simple":"Cada quadro tem só um título, uma frase e um desenho pequeno que reage ao passar o mouse.","steps":["Um assunto por quadro.","Texto curto.","Uma reação pequena no desenho."],"when":"Explicar recursos ou serviços.","avoid":"Quadro cheio de texto, ícone e botão.","tech":"CSS grid com tamanhos diferentes.","ask":"Explique [recursos] em uma grade de quadros com título, uma frase e um visual que reage ao mouse e ao toque. Nada além disso.","links":[{"label":"Vídeo","url":"https://www.instagram.com/reel/DheC41MNLh_/"},{"label":"Exemplo: Sphere","url":"https://www.getsphere.com/"}]},
        {"num":"Detalhe 4","difficulty":"Média","title":"Rodapé escondido embaixo","subtitle":"Revealing footer","simple":"O rodapé fica por baixo da página, e a última seção levanta para mostrar.","steps":["Deixe o rodapé preso no fundo.","Dê à página um fundo sólido por cima.","Reserve a altura do rodapé."],"when":"Sites de marca, com rodapé grande.","avoid":"Rodapé mais alto que a tela, que fica cortado no celular.","tech":"position: sticky ou fixed com margem no conteúdo.","ask":"Faça o rodapé ficar por baixo da página e aparecer quando a última seção subir. Em telas baixas, use rodapé normal.","links":[{"label":"Vídeo","url":"https://www.instagram.com/reel/DheC41MNLh_/"},{"label":"Exemplo: Afternow","url":"https://afternow.co/"}]},
        {"num":"Detalhe 5","difficulty":"Alta","title":"Painéis coloridos que se empilham","subtitle":"Stacking panels","simple":"Cada serviço vira um painel grande e colorido, que entra por um lado e para em cima do anterior conforme a rolagem.","steps":["Um painel por serviço.","Alterne a entrada: esquerda e direita.","Prenda cada um no topo."],"when":"De três a cinco serviços.","avoid":"Muitos painéis, que cansam a rolagem.","tech":"position: sticky e transformação ligada à rolagem.","ask":"Transforme [meus serviços] em painéis grandes que entram alternando os lados e se empilham na rolagem. No celular, só empilhe sem movimento lateral.","links":[{"label":"Vídeo","url":"https://www.instagram.com/reel/DheC41MNLh_/"},{"label":"Exemplo: emblematica","url":"https://emblematica.agency/"}]}
      ],
      blocks: [
        {
          type: "table",
          title: "O que cada site ensina",
          headers: ["Site", "A ideia que segura tudo", "O que se repete", "Leve para o seu"],
          rows: [
            ["Kebab", "O produto é o ator principal e nunca sai da tela", "O mesmo fundo creme do começo ao fim", "Um objeto que atravessa as seções"],
            ["All Star Burgers", "Uma história em quatro paradas: inteiro, aberto, combo e caixa", "Letra grossa e uma frase curta por parada", "Terminar na embalagem, com a marca de frente"],
            ["Ciao Energy", "Cada sabor tem a sua própria luz", "Produto no centro, nome embaixo, resto no escuro", "Trocar a cor do cenário junto com o produto"],
            ["Site de ovos", "O mascote conta a história antes do texto", "Pincelada, papel rasgado e letra de mão", "Apresentar a marca com um gesto, não com um texto"],
            ["Golden Chicken", "A marca aparece em todo canto, até no tocador de vídeo", "Borda xadrez, sons escritos e desenhos de frango", "Um kit pequeno de enfeites usado em tudo"]
          ]
        },
        {
          type: "list",
          title: "O que os cinco têm em comum",
          items: [
            "<strong>Um ator principal.</strong> Tire o texto e a história ainda se entende pelo produto.",
            "<strong>Poucas palavras por tela.</strong> De duas a sete no título. O detalhe vem depois.",
            "<strong>Fundo liso.</strong> É ele que deixa o movimento limpo e a emenda entre cenas invisível.",
            "<strong>Uma passagem com motivo.</strong> O objeto sai de uma seção porque tem o que fazer na outra.",
            "<strong>Textura própria.</strong> Xadrez, papel rasgado, luz colorida. Dá para reconhecer a marca sem ver o logo.",
            "<strong>Depois do espetáculo, o simples.</strong> Todos terminam em cartões comuns, com nome, preço e botão."
          ]
        },
        {
          type: "table",
          title: "Kit de enfeites da marca",
          note: "Foi isto que deixou o site da Golden Chicken com cara própria. Monte o kit antes de começar a página e use só o que está nele.",
          headers: ["Peça", "No vídeo", "Como criar a sua"],
          rows: [
            ["Textura de divisa", "Xadrez vermelho e branco", "Pense no papel, tecido ou piso que a marca já usa"],
            ["Adesivo", "Sons escritos: CROC, NHAM, TSSS", "Uma palavra que só faz sentido para a sua marca"],
            ["Sublinhado", "Onda vermelha embaixo do destaque", "Um traço com o gesto da marca: reto, torto, pincelado"],
            ["Objeto que acompanha", "Baldinho e pedaços de frango", "Um desenho simples do produto, em três posições"],
            ["Forma de cartão", "Caixinha aberta", "A embalagem, a pasta, a etiqueta ou o cartão real"],
            ["Etiqueta de seção", "Cápsula com ícone em cima de cada título", "Um ícone e duas palavras, sempre no mesmo lugar"]
          ]
        },
        {
          type: "list",
          numbered: true,
          title: "Como fazer a sequência de imagens, do zero",
          items: [
            "<strong>Defina o primeiro e o último quadro.</strong> Mesmo ângulo, mesma luz e o mesmo fundo liso. Pode ser foto ou imagem de IA.",
            "<strong>Gere o movimento entre eles.</strong> Use uma ferramenta de vídeo com IA que aceite imagem inicial e final. De 3 a 5 segundos bastam.",
            "<strong>Transforme o vídeo em imagens</strong> com o FFmpeg: <code>ffmpeg -i video.mp4 -vf \"fps=24,scale=1600:-1\" -c:v libwebp -quality 75 quadros/%03d.webp</code>",
            "<strong>Confira a cor do fundo.</strong> Ela precisa ser igual à cor da página, senão aparece um quadrado em volta do produto.",
            "<strong>Faça a versão de celular:</strong> metade dos quadros, com uns 800 px de largura.",
            "<strong>Some o peso da pasta.</strong> Se passar de 5 MB, diminua a quantidade de quadros antes de piorar a qualidade.",
            "<strong>Teste no celular de verdade,</strong> com a internet do celular. É onde esse efeito costuma falhar."
          ]
        },
        {
          type: "callout",
          title: "Antes de sair colocando tudo",
          items: [
            "<strong>Um efeito grande e três pequenos.</strong> O grande conta a história. Os pequenos dão personalidade.",
            "<strong>O botão principal vem antes do espetáculo.</strong> Quem já decidiu não quer rolar três telas.",
            "<strong>Copie a ideia, não o desenho.</strong> Mascote, texto e ilustração desses sites têm dono.",
            "<strong>Produto gerado por IA precisa parecer com o real.</strong> Mostrar algo que o cliente não recebe é propaganda enganosa."
          ]
        },
        {
          type: "prompt",
          title: "Pedir uma página inteira nesse estilo",
          label: "Página que conta a história do produto",
          text: `Crie uma landing page para [marca], que vende [produto], em que o produto conta a própria história.

ANTES DO CÓDIGO, me entregue e espere minha aprovação:
1. A história em 4 paradas: como o produto aparece, o que acontece com ele, como se completa e onde ele termina.
2. O kit de enfeites da marca: 1 textura de divisa, 1 adesivo, 1 sublinhado, 1 objeto que acompanha e 1 forma de cartão. Tudo tirado de coisas reais da marca: [embalagem, loja, uniforme].
3. A lista do que falta: fotos com fundo transparente, vídeo, logo em SVG, preços.

ESTRUTURA
- Abertura: produto no centro, título de até 7 palavras e botão [ação] visível sem rolar.
- 3 paradas presas à rolagem, com uma frase de até 4 palavras em cada.
- O produto pousa na seção [cardápio ou loja], feita de cartões simples com nome, preço e botão.
- Prova social com depoimentos reais. Dúvidas. Chamada final. Rodapé.

REGRAS
- 1 efeito grande na página e no máximo 3 detalhes pequenos do kit.
- Fundo liso e igual entre as cenas. Só transform, opacity e clip-path se mexem.
- Título, preço e botão existem no HTML desde o começo.
- No celular (375 px): menos imagens, nada rolando para o lado, botões com 44 px.
- Com prefers-reduced-motion, a página mostra o quadro final de cada cena.
- Não invente número, depoimento nem ingrediente. Onde faltar, escreva [entre colchetes].

Monte uma seção por vez e me mostre antes de seguir.`
        }
      ]
    },
    {
      id: "marca",
      num: "24",
      short: "Vídeo de marca",
      title: "Manual de marca em vídeo: 12 cenas para apresentar um logotipo",
      pages: "conteúdo novo",
      count: "12",
      desc: "Um filme de cerca de 34 segundos que apresenta a marca inteira: o logo nascendo, a construção, as cores, a letra, o produto em uso e a assinatura. Aqui estão o vídeo, o roteiro, cada cena explicada e os pedidos prontos.",
      origin: {
        fields: [
          ["Vídeo", "Post de felipealmeidavb, 23 de dezembro de 2026. A marca mostrada se chama Field."],
          ["Como foi feito", "O autor conta na legenda que a animação foi feita com o Claude Opus 5.6 em poucos minutos. O pedido original dele não é público."],
          ["Como escrevi", "Vi o vídeo quadro a quadro, medi o tempo de cada cena e escrevi os pedidos do zero, para funcionar com qualquer marca."],
          ["Ilustrações", "As cenas daqui usam uma marca inventada, chamada Aurora, para não copiar a identidade do vídeo."]
        ],
        links: [{ label: "Abrir no Instagram", url: "https://www.instagram.com/p/DhS7hwHqeco/" }]
      },
      first: [
        {
          type: "watch",
          title: "O vídeo de referência",
          items: [{ code: "DhS7hwHqeco", scene: "marca/logo-que-nasce-da-foto", label: "Manual de marca animado", text: "34 segundos, 12 cenas. Assista uma vez inteiro e outra pausando em cada troca." }]
        },
        {
          type: "prompt",
          title: "O pedido completo",
          label: "Filme do manual de marca",
          text: `Crie um vídeo de apresentação da marca [NOME], no estilo de um manual de marca animado.

A MARCA
- Logo: [arquivo SVG, com cada parte separada] e assinatura completa: [arquivo SVG]
- Frase da marca: [até 5 palavras]
- Cores: [nome bonito + código hex de 3 ou 4 cores]
- Fonte: [nome, de preferência variável, com licença de uso]
- O que a marca faz: [uma frase]
- Fotos: [1 textura ou paisagem que represente a marca] e [3 a 6 aplicações: cartão, fachada, embalagem, tela]
- 3 benefícios e a prova visual de cada um: [benefício: o que aparece na tela]
- 3 verbos que resumem a marca: [verbo], [verbo], [verbo]

FORMATO
1920 x 1080, 60 quadros por segundo, de 30 a 35 segundos, em MP4. Faça em código com [HyperFrames ou Remotion].

ROTEIRO
1. (0 a 3,5 s) Foto em tela cheia. Linhas-guia finas cruzam a imagem, uma luz percorre o contorno do símbolo e as formas se enchem de cor.
2. (3,5 a 6,2 s) O fundo vira a cor principal. O símbolo se esvazia e mostra a construção: contorno, eixos e medidas. Depois se enche de novo.
3. (6,2 a 7,8 s) O símbolo diminui e vai para o lado. As letras do nome caem no lugar, uma por uma, e a frase aparece.
4. (7,8 a 9,2 s) O símbolo vira ícone de aplicativo. A câmera se afasta e mostra o ícone na tela de um celular.
5. (9,2 a 11,6 s) Cada cor toma a tela inteira por 0,6 s, com nome, código e o símbolo gigante em marca-d'água. No fim, todas se juntam em uma paleta.
6. (11,6 a 12,6 s) O nome da fonte em letra enorme. O peso passa do fino ao grosso, como uma onda.
7. (12,6 a 13,6 s) Um número grande rola como contador, na fonte da marca.
8. (13,6 a 14,2 s) A tela se quebra em quadradinhos com o símbolo e eles viram a próxima cena.
9. (14,2 a 17,4 s) O produto em uso, com números e gráficos se mexendo.
10. (17,4 a 26,6 s) Os 3 benefícios. Cada um tem uma frase de até 5 palavras e uma imagem que prova a frase.
11. (26,6 a 28 s) Um mural inclinado com todas as aplicações. A câmera entra em uma delas.
12. (28 a 34 s) Os 3 verbos, um por tela, cada um em uma cor. O símbolo se monta de novo, o nome entra e tudo para por 2 segundos.

MOVIMENTO
- Uma coisa principal por vez. O resto fica quieto.
- Entradas desaceleram no fim (0,5 a 0,7 s). Saídas são mais rápidas (0,3 s).
- Nas trocas de cena, use um elemento da cena anterior para abrir a próxima. Desfoque de movimento só enquanto anda.
- Não repita o mesmo tipo de troca duas vezes seguidas.
- Todo texto fica parado pelo menos 1 segundo depois de aparecer inteiro. O logo final, 2 segundos.

CUIDADOS
- Não deforme, não gire e não mude as cores do logo quando ele estiver parado.
- Não invente dado de cliente, prêmio nem número. Números de exemplo levam o aviso "ilustrativo".
- Contraste de 4,5 para 1 em todo texto pequeno.

COMO TRABALHAR
1. Mostre primeiro o roteiro em uma tabela e a lista do que falta. Espere minha aprovação.
2. Faça uma imagem parada de cada cena. Espere minha aprovação.
3. Anime cena por cena, em arquivos separados. Se eu pedir uma mudança, refaça só aquela cena.
4. Junte tudo, confira se nenhum texto foi cortado e entregue o MP4, uma versão vertical 9:16 e a cena final com fundo transparente.`
        }
      ],
      cards: [
        { num: "1", difficulty: "Alta", title: "Logo que nasce da foto", subtitle: "Cena 1. De 0 a 3,5 s", simple: "Uma foto que representa a marca abre o vídeo. Uma luz desenha o contorno do símbolo em cima dela, e as formas se enchem.", steps: ["A foto ocupa a tela por quase um segundo, com um movimento bem lento.", "Linhas finas cruzam a imagem e marcam onde o símbolo vai ficar.", "Pontos de luz correm pelas linhas e desenham o contorno.", "As formas se enchem de cor e a foto some atrás delas."], when: "Abertura do vídeo. É a cena que faz a pessoa parar.", avoid: "Foto de banco de imagem que serve para qualquer marca.", tech: "SVG com stroke-dashoffset para o contorno e um brilho com filter. As linhas-guia crescem com scaleX e scaleY. Veja o código pronto desta ficha.", ask: `Crie a cena de abertura do vídeo da marca [NOME], com 3,5 segundos.
- Fundo: [foto em alta que represente a marca], com zoom lento de 100% para 105%.
- De 0,9 a 1,8 s: linhas-guia finas cruzam a tela, alinhadas com as bordas do símbolo.
- De 1,8 a 2,9 s: pontos de luz percorrem o contorno e desenham cada parte do símbolo.
- De 2,9 a 3,5 s: as formas se enchem com [cor], e a foto escurece até virar [cor principal].
- Use o SVG original do logo, sem redesenhar.` },
        { num: "2", difficulty: "Média", title: "Planta da construção", subtitle: "Cena 2. De 3,5 a 6,2 s", simple: "O símbolo se esvazia e mostra o projeto por trás dele: contorno, eixos e medidas, como planta de casa.", steps: ["O fundo já é a cor principal da marca.", "A cor escorre para fora das formas e sobra só o contorno.", "Eixos, pontos e medidas aparecem em volta.", "A cor volta, com um brilho passando por cima."], when: "Mostrar que o logo foi pensado. Clientes valorizam essa cena.", avoid: "Medidas inventadas. Use as do arquivo original.", tech: "Contornos e guias em SVG, com o preenchimento revelado por clip-path. Medidas em fonte pequena, com contraste.", ask: `Crie a cena de construção do logo, com 2,7 segundos, sobre fundo [cor principal].
- O preenchimento desce e some. Fica o contorno fino em [cor clara].
- Entram os eixos, os pontos das curvas e as medidas em módulos, tiradas do SVG.
- Uma pausa de 0,5 s para dar tempo de ler.
- O preenchimento volta de baixo para cima e as guias somem.
- Se o logo não segue uma malha, mostre só eixos e espaços iguais. Não force medidas.` },
        { num: "3", difficulty: "Média", title: "Assinatura que se completa", subtitle: "Cena 3. De 6,2 a 7,8 s", simple: "O símbolo vai para o lado e abre espaço. As letras do nome caem no lugar e a frase da marca aparece.", steps: ["O símbolo encolhe e desliza, com um borrão de velocidade.", "As letras entram uma depois da outra, vindas de cima.", "A frase aparece da esquerda para a direita.", "Tudo fica parado por um segundo."], when: "Depois do símbolo e também no fim do vídeo.", avoid: "Letras quicando. O nome precisa parecer firme.", tech: "Letras separadas em SVG, com atraso de 0,03 a 0,05 s entre elas. Desfoque só durante o movimento.", ask: `Crie a cena da assinatura completa, com 1,6 segundo.
- O símbolo sai do centro, diminui e para na posição exata da assinatura oficial: [arquivo].
- As letras de [NOME] entram de cima, com atraso de 0,04 s entre elas, e param sem quicar.
- A frase “[frase]” aparece da esquerda para a direita.
- No último quadro, a assinatura é idêntica ao arquivo original.` },
        { num: "4", difficulty: "Alta", title: "Ícone que entra no celular", subtitle: "Cena 4. De 7,8 a 9,2 s", simple: "O símbolo ganha um quadradinho e vira ícone de aplicativo. A câmera se afasta e ele está no celular.", steps: ["Um quadrado de cantos redondos se fecha em volta do símbolo.", "A câmera recua e outros ícones aparecem em volta.", "O celular surge inteiro, com um brilho atrás.", "O ícone da marca é o único com luz."], when: "Marca com aplicativo, site ou perfil em rede social.", avoid: "Marca sem presença digital. Troque por fachada, sacola ou cartão.", tech: "Uma cena só com scale de 6 para 1 e a origem no ícone. O celular pode ser SVG ou foto com a tela trocada.", ask: `Crie a cena do ícone, com 1,4 segundo.
- Um quadrado de cantos redondos em [cor] se fecha em volta do símbolo.
- A câmera se afasta e mostra que ele está na tela de um celular, entre ícones apagados.
- Fundo escuro, com um brilho em [cor da marca] atrás do aparelho.
- Alternativa se a marca não tem aplicativo: o símbolo está em [fachada, sacola, uniforme ou cartão].` },
        { num: "5", difficulty: "Baixa", title: "Cores com nome", subtitle: "Cena 5. De 9,2 a 11,6 s", simple: "Cada cor da marca ocupa a tela inteira por um instante, com nome e código. No fim, todas viram uma paleta.", steps: ["A primeira cor invade a tela a partir do símbolo.", "Nome grande embaixo, código pequeno ao lado e o símbolo gigante quase invisível no fundo.", "A cor seguinte passa por cima, cada vez de um lado.", "As telas encolhem e formam a paleta."], when: "Qualquer marca. É a cena mais fácil de fazer e uma das mais bonitas.", avoid: "Mais de cinco cores, ou nomes sem graça como “verde 2”.", tech: "Painéis em tela cheia com clip-path ou translate. No fim, scale(.5) com a origem em cada canto.", ask: `Crie a cena das cores, com 2,4 segundos.
- Cores: [nome e hex], [nome e hex], [nome e hex], [nome e hex].
- Cada uma ocupa a tela por 0,6 s. Nome grande embaixo à esquerda, com hex e RGB em letra pequena.
- O símbolo aparece gigante no canto, na mesma cor, um tom mais escuro.
- A troca vem cada vez de um lado: esquerda, cima, direita.
- No fim, as quatro telas encolhem ao mesmo tempo e formam a paleta.
- Escolha texto claro ou escuro conforme o contraste de cada cor.` },
        { num: "6", difficulty: "Média", title: "Letra em movimento", subtitle: "Cena 6. De 11,6 a 12,6 s", simple: "O nome da fonte aparece enorme e o peso das letras passa do fino ao grosso, como uma onda.", steps: ["Fundo claro e uma palavra só na tela.", "Cada letra engrossa e afina com um pequeno atraso.", "Uma régua embaixo mostra o peso, de 100 a 900.", "A onda termina no peso que a marca usa."], when: "Marca com fonte variável ou com vários pesos.", avoid: "Fonte sem licença para vídeo. Confira antes de publicar.", tech: "font-variation-settings ou font-weight animado por letra, com fonte variável. Guarde a largura para a palavra não tremer.", ask: `Crie a cena da tipografia, com 1 segundo, mostrando a fonte [nome].
- O nome da fonte em letra gigante, na cor [cor], sobre fundo [cor].
- O peso vai de 100 a 900 e volta, letra por letra, como uma onda.
- Uma linha fina embaixo mostra o peso atual.
- Termine no peso oficial dos títulos: [peso].
- Se a fonte não for variável, alterne três pesos com corte seco.` },
        { num: "7", difficulty: "Baixa", title: "Números que rolam", subtitle: "Cena 7. De 12,6 a 13,6 s", simple: "Um número grande gira como contador e para no valor certo. Mostra a fonte em uso e já apresenta o assunto.", steps: ["O fundo muda para a cor mais viva da marca.", "Cada algarismo rola em uma velocidade.", "Eles param da esquerda para a direita.", "Embaixo, uma linha mostra o peso usado em título, texto e número."], when: "Finanças, educação, eventos e marcas com um dado real para mostrar.", avoid: "Número inventado que pareça resultado verdadeiro.", tech: "Uma coluna de 0 a 9 por algarismo, com translateY e overflow escondido. Use tabular-nums.", ask: `Crie a cena do número, com 1 segundo.
- Valor: [número real ou “exemplo ilustrativo”], na fonte da marca, bem grande.
- Cada algarismo rola em uma coluna e para da esquerda para a direita.
- Embaixo, em letra pequena: título [peso], texto [peso] e número [peso].
- Se a marca não tem número para mostrar, use o ano de fundação ou o endereço.` },
        { num: "8", difficulty: "Média", title: "Símbolo que vira mosaico", subtitle: "Cena 8. De 13,6 a 14,2 s", simple: "A tela se divide em quadradinhos, cada um com o símbolo, e eles viram a cena seguinte.", steps: ["Uma malha fina aparece sobre a cena.", "Os quadrados viram em onda, da direita para a esquerda.", "Por um instante, a tela é a estampa da marca.", "Os quadrados se juntam e formam a próxima imagem."], when: "Passar de uma parte do vídeo para outra e mostrar a estampa da marca.", avoid: "Usar duas vezes. É a troca mais chamativa do vídeo.", tech: "Grade de elementos com rotateY ou scale e atraso pela coluna. Em vídeo, cerca de 12 por 7 quadrados.", ask: `Crie uma troca de cena em mosaico, com 0,6 segundo.
- A tela atual se divide em [12 por 7] quadrados.
- Eles viram em onda, da direita para a esquerda, e mostram o símbolo em [cores da marca].
- Em seguida viram de novo e formam a próxima cena: [descrição].
- O mosaico também deve existir parado, em SVG, para usar como estampa em papel e embalagem.` },
        { num: "9", difficulty: "Média", title: "Produto trabalhando", subtitle: "Cena 9. De 14,2 a 17,4 s", simple: "A marca aparece em uso: telas, peças ou o serviço acontecendo, com as cores e a letra que acabaram de ser mostradas.", steps: ["Os blocos do produto chegam e se encaixam.", "Números contam, gráficos se desenham, botões mudam.", "Uma palavra em cima diz o que está acontecendo.", "A mudança de um botão troca a cena."], when: "Logo depois da identidade. É aqui que a pessoa entende o que a marca faz.", avoid: "Tela cheia de texto miúdo. No vídeo ninguém lê.", tech: "Refaça a tela em HTML, com menos informação e letra maior. Print de tela fica borrado e não se mexe.", ask: `Crie a cena do produto em uso, com 3,2 segundos.
- Mostre [tela, peça ou serviço], redesenhado com metade das informações e letra maior.
- Os blocos entram em sequência e se encaixam.
- Anime de dois a três detalhes: [número que conta], [gráfico que se desenha], [botão que muda].
- Uma palavra ou frase curta em cima acompanha a ação: “[frase]”.
- Dados de exemplo levam o aviso “ilustrativo”.` },
        { num: "10", difficulty: "Alta", title: "Uma frase, uma prova", subtitle: "Cena 10. De 17,4 a 26,6 s", simple: "Cada benefício ganha uma frase curta e uma imagem que mostra a mesma ideia sem precisar explicar.", steps: ["No vídeo, “Enxergue 90 dias à frente” aparece sobre uma montanha, e o caminho até o topo é o gráfico.", "“Saiba de onde ele vem” usa o mapa do Brasil, com os estados acendendo.", "“E para onde ele vai” usa a janela de um avião.", "Cada prova tem um objeto real que se mexe."], when: "O miolo do vídeo. Três benefícios bastam.", avoid: "Ilustrar a palavra em vez da ideia. “Crescer” não precisa de foguete.", tech: "Foto de fundo com uma camada de informação por cima. O dado acompanha a forma da foto, com um traço em SVG.", ask: `Crie três cenas de benefício, com cerca de 3 segundos cada.
1. Frase: “[até 5 palavras]”. Prova: [lugar ou objeto real] em que [dado ou detalhe] se mexe.
2. Frase: “[até 5 palavras]”. Prova: [...]
3. Frase: “[até 5 palavras]”. Prova: [...]
- Antes de animar, me proponha duas ideias de imagem para cada frase. A imagem deve provar a ideia inteira, não uma palavra.
- A informação segue a forma da foto: o caminho da montanha, a linha do horizonte, a borda da mesa.
- A troca entre elas usa um objeto da cena: a janela abre, o mapa aproxima.` },
        { num: "11", difficulty: "Média", title: "Parede de aplicações", subtitle: "Cena 11. De 26,6 a 28 s", simple: "Um mural inclinado mostra tudo com a marca: cartão, fachada, tela, embalagem. A câmera escolhe um e entra.", steps: ["As peças aparecem juntas, em uma parede levemente torta.", "As fileiras andam em sentidos opostos.", "A câmera acelera na direção de uma delas.", "Essa peça enche a tela e vira a cena final."], when: "Mostrar que a marca funciona em todo lugar, em pouco tempo.", avoid: "Menos de seis peças diferentes. A parede fica repetida.", tech: "Grade maior que a tela, com rotate de 8 a 12 graus. O fim é um scale com a origem na peça escolhida.", ask: `Crie o mural de aplicações, com 1,4 segundo.
- Peças: [lista de 6 a 12 imagens: cartão, fachada, tela, embalagem, uniforme, rede social].
- Grade inclinada uns 10 graus, com fileiras andando devagar em sentidos opostos.
- A câmera entra na peça [nome], que preenche a tela e emenda na próxima cena.
- Se faltarem fotos reais, faça montagens e marque quais são. Não repita a mesma imagem.` },
        { num: "12", difficulty: "Baixa", title: "Três palavras e assinatura", subtitle: "Cena 12. De 28 a 34 s", simple: "Três verbos passam rápido, um em cada cor. O símbolo se monta de novo e a assinatura encerra o vídeo.", steps: ["Um verbo por tela, em letra grande: no vídeo são Organize, Preveja e Cresça.", "A cor seguinte nasce de um círculo no centro.", "As partes do símbolo caem e se encaixam.", "O nome entra e tudo fica parado por dois segundos."], when: "Fim do vídeo. Também funciona sozinho, como vinheta.", avoid: "Terminar sem pausa. O logo precisa ficar na memória.", tech: "clip-path: circle() para a troca de cor. A parte final é a cena 3 de novo, mais curta.", ask: `Crie o encerramento, com 6 segundos.
- Verbos: [verbo], [verbo], [verbo]. Um por tela, 0,7 s cada, com ponto final.
- Cada tela usa uma cor da marca. A troca é um círculo que cresce do centro.
- As partes do símbolo caem e se encaixam em 0,8 s.
- O nome e a frase entram. A assinatura fica parada nos últimos 2 segundos.
- Exporte esta cena também sozinha, com 3 segundos e fundo transparente, para usar como vinheta.` }
      ],
      blocks: [
        {
          type: "table",
          title: "O roteiro inteiro, segundo a segundo",
          note: "Tempos medidos no vídeo, com diferença de até meio segundo. Trate como ponto de partida.",
          headers: ["Tempo", "Cena", "O que a pessoa entende", "Como passa para a próxima"],
          rows: [
            ["0 a 3,5 s", "Logo que nasce da foto", "O clima da marca", "A foto escurece atrás do símbolo"],
            ["3,5 a 6,2 s", "Planta da construção", "Foi pensado com cuidado", "O símbolo corre para o lado"],
            ["6,2 a 7,8 s", "Assinatura que se completa", "O nome e a promessa", "O símbolo volta ao centro"],
            ["7,8 a 9,2 s", "Ícone que entra no celular", "Vive no meu dia", "A cor da marca invade a tela"],
            ["9,2 a 11,6 s", "Cores com nome", "As cores têm motivo", "As cores se juntam na paleta"],
            ["11,6 a 12,6 s", "Letra em movimento", "A voz da marca", "Corte para a cor viva"],
            ["12,6 a 13,6 s", "Números que rolam", "O assunto da marca", "A tela se quebra em quadrados"],
            ["13,6 a 14,2 s", "Símbolo que vira mosaico", "A estampa", "Os quadrados viram o produto"],
            ["14,2 a 17,4 s", "Produto trabalhando", "O que ela faz", "O produto encolhe até o ícone"],
            ["17,4 a 26,6 s", "Uma frase, uma prova", "Por que eu quero", "Um objeto da cena abre a outra"],
            ["26,6 a 28 s", "Parede de aplicações", "Funciona em todo lugar", "A câmera entra em uma peça"],
            ["28 a 34 s", "Três palavras e assinatura", "O que eu vou lembrar", "Logo parado por 2 segundos"]
          ]
        },
        {
          type: "table",
          title: "Adapte para a sua marca",
          note: "O vídeo de referência é de um aplicativo de finanças. O que muda de um ramo para outro é a foto de abertura, a cena do produto e os três verbos.",
          headers: ["Tipo de marca", "Foto de abertura", "Produto em uso", "Exemplos de verbos"],
          rows: [
            ["Clínica e saúde", "Luz entrando pela cortina, água calma", "Recepção, agenda, cuidado de perto", "Acolha. Cuide. Acompanhe."],
            ["Restaurante e comida", "Massa, brasa, grãos", "Prato, cardápio, embalagem", "Prepare. Sirva. Repita."],
            ["Arquitetura e imóveis", "Concreto com sombra, terreno visto de cima", "Planta, maquete, chave na mão", "Projete. Construa. More."],
            ["Moda e beleza", "Tecido em movimento, pele com luz", "Etiqueta, vitrine, sacola", "Vista. Mude. Brilhe."],
            ["Educação e cursos", "Papel, lápis, janela da sala", "Aula, material, certificado", "Aprenda. Pratique. Ensine."],
            ["Tecnologia", "Circuito, luz na água, céu", "Telas redesenhadas, dados", "Conecte. Organize. Avance."],
            ["Artesanato e loja local", "Madeira, barro, linha", "Mãos trabalhando, peça pronta", "Escolha. Crie. Entregue."]
          ]
        },
        {
          type: "list",
          title: "O que separar antes de pedir",
          items: [
            "<strong>Logo em SVG,</strong> com cada parte separada. Com PNG não dá para desenhar o contorno nem montar as peças.",
            "<strong>Assinatura completa</strong> em SVG: símbolo, nome e frase na posição oficial.",
            "<strong>Cores</strong> com código hex e um nome que combine com a marca.",
            "<strong>Fonte</strong> com licença para vídeo. As do Google Fonts podem ser usadas em projeto comercial.",
            "<strong>Uma foto em alta</strong> que represente a marca, com pelo menos 1920 px de largura.",
            "<strong>De 6 a 12 aplicações:</strong> cartão, fachada, embalagem, tela, uniforme, rede social.",
            "<strong>Três benefícios</strong> com uma prova real para cada um.",
            "<strong>Música com licença.</strong> Som de rede social não vale para anúncio nem para o site do cliente."
          ]
        },
        {
          type: "table",
          title: "Regras de movimento para o manual",
          note: "Coloque esta tabela no manual da marca. Assim todo vídeo e todo site se mexem do mesmo jeito.",
          headers: ["Situação", "Duração", "Jeito de mexer", "Exemplo"],
          rows: [
            ["Entrada de texto ou logo", "0,5 a 0,7 s", "Rápido no começo, freia no fim", "Letras do nome"],
            ["Saída", "0,3 s", "Acelera e some", "Fim de cada cor"],
            ["Troca de cena", "0,3 a 0,4 s", "Um objeto puxa a próxima cena", "Símbolo que corre para o lado"],
            ["Atraso entre letras ou peças", "0,03 a 0,05 s", "Uma depois da outra", "Nome da marca"],
            ["Leitura", "1 s ou mais parado", "Sem movimento", "Frase da marca"],
            ["Logo final", "2 s parado", "Sem movimento", "Último quadro"]
          ]
        },
        {
          type: "table",
          title: "Com que ferramenta fazer",
          headers: ["Ferramenta", "Serve para", "Precisa de", "Endereço"],
          rows: [
            ["HyperFrames", "O caminho mais direto: a IA escreve páginas e elas viram MP4", "Node.js 22 ou mais novo e FFmpeg", "github.com/heygen-com/hyperframes"],
            ["Remotion", "Vídeo em React, bom para fazer várias versões do mesmo modelo", "Node.js. Confira a licença se for empresa", "remotion.dev"],
            ["FFmpeg", "Cortar, juntar, mudar tamanho e exportar", "Instalar uma vez", "ffmpeg.org"],
            ["IA de imagem e vídeo", "Foto de abertura e aplicações que faltam", "Conta na ferramenta escolhida", "Revise tudo que ela criar"]
          ]
        },
        {
          type: "prompt",
          title: "Versão curta: só o logotipo",
          label: "Vinheta de 5 segundos",
          text: `Crie uma vinheta de 5 segundos para o logo da marca [NOME].
- Arquivos: símbolo em SVG [arquivo], assinatura em SVG [arquivo]. Cores: [hex].
- 0 a 1,2 s: linhas-guia finas aparecem e uma luz desenha o contorno do símbolo sobre [cor de fundo].
- 1,2 a 2 s: as formas se enchem de cor.
- 2 a 3 s: o símbolo vai para o lado, as letras do nome entram uma por uma e a frase aparece.
- 3 a 5 s: tudo parado, idêntico ao arquivo original.
- 1920 x 1080, 60 quadros por segundo.
Entregue três arquivos: MP4 com fundo, versão com fundo transparente e versão quadrada para redes.
Antes de animar, mostre uma imagem do primeiro, do meio e do último quadro.`
        },
        {
          type: "prompt",
          title: "Versão em pé para Reels e Stories",
          label: "Vertical de 15 segundos",
          text: `Adapte o vídeo da marca [NOME] para o formato vertical, 1080 x 1920, com 15 segundos.
- Use só as cenas: logo que nasce da foto, cores com nome, uma frase com prova e assinatura final.
- O primeiro segundo já mostra movimento e o símbolo. Nada de tela vazia.
- Deixe livres os 250 px de cima e os 340 px de baixo, porque os botões do aplicativo cobrem essa área.
- Letras pelo menos 40% maiores que na versão deitada.
- Funciona sem som: tudo que importa está escrito.
- Não corte a versão deitada. Reposicione cada elemento para o formato em pé.`
        },
        {
          type: "callout",
          title: "O que faz o vídeo parecer amador",
          items: [
            "Texto que some antes de dar tempo de ler.",
            "Logo que muda de cor, estica ou gira sem motivo.",
            "Todas as trocas de cena iguais.",
            "Desfoque e brilho o tempo todo. Eles só funcionam em movimento rápido.",
            "Mostrar o logo só no fim, sem apresentar o que a marca faz.",
            "Copiar as cenas com o mesmo símbolo ou as mesmas cores da referência. Use a estrutura, com a identidade da sua marca."
          ]
        },
        {
          type: "list",
          title: "Conferir antes de entregar ao cliente",
          items: [
            "O último quadro é igual ao arquivo oficial do logo.",
            "Os códigos das cores na tela são os do manual.",
            "Pausei em cada cena e nenhum texto está cortado ou com erro.",
            "Números e telas de exemplo têm o aviso “ilustrativo”.",
            "Tenho licença da fonte, da música e das fotos.",
            "Existe uma versão sem som que se entende sozinha.",
            "Assisti no celular, no tamanho em que as pessoas vão ver."
          ]
        }
      ]
    },
    {
      id: "fontes",
      num: "25",
      short: "Fontes",
      title: "Fontes grátis, com o link para baixar",
      pages: "conteúdo novo",
      count: "16",
      desc: "Dezesseis fontes que um estúdio diz usar nos sites que entrega, todas de uso gratuito, com o botão de baixar, quando usar e com o que combinar.",
      origin: {
        "fields": [
          [
            "Vídeo",
            "Reel de thedzianis, 24 de dezembro de 2026."
          ],
          [
            "Conferido",
            "Os nomes foram conferidos no Google Fonts e no Fontshare. As descrições são minhas."
          ]
        ],
        "links": [
          {
            "label": "Abrir no Instagram",
            "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
          }
        ]
      },
      cards: [
        {
          "num": "Sem serifa",
          "title": "Onest",
          "subtitle": "Sem serifa · Google Fonts",
          "simple": "Limpa e simpática, serve tanto para título quanto para texto corrido.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Site de serviço, aplicativo, painel. É a escolha segura.",
          "avoid": "Quando a marca precisa de muita personalidade.",
          "tech": "font-family: \"Onest\", sans-serif; Combina com: Instrument Serif nos destaques.",
          "ask": "Use a fonte Onest em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com Instrument Serif nos destaques.",
          "links": [
            {
              "label": "Baixar no Google Fonts",
              "url": "https://fonts.google.com/specimen/Onest"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Serifa",
          "title": "Instrument Serif",
          "subtitle": "Serifa · Google Fonts",
          "simple": "Serifa fina e estreita, com cara de revista. Tem um peso só, com itálico.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Títulos grandes de marca sofisticada.",
          "avoid": "Texto pequeno ou parágrafos longos.",
          "tech": "font-family: \"Instrument Serif\", serif; Combina com: Instrument Sans ou Onest.",
          "ask": "Use a fonte Instrument Serif em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com Instrument Sans ou Onest.",
          "links": [
            {
              "label": "Baixar no Google Fonts",
              "url": "https://fonts.google.com/specimen/Instrument+Serif"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Sem serifa",
          "title": "Instrument Sans",
          "subtitle": "Sem serifa · Google Fonts",
          "simple": "Irmã sem serifa da anterior, com várias larguras e pesos.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Texto e botões ao lado da Instrument Serif.",
          "avoid": "Misturar muitas larguras na mesma página.",
          "tech": "font-family: \"Instrument Sans\", sans-serif; Combina com: Instrument Serif.",
          "ask": "Use a fonte Instrument Sans em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com Instrument Serif.",
          "links": [
            {
              "label": "Baixar no Google Fonts",
              "url": "https://fonts.google.com/specimen/Instrument+Sans"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Sem serifa",
          "title": "Mulish",
          "subtitle": "Sem serifa · Google Fonts",
          "simple": "Geométrica discreta, com muitos pesos.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Textos longos e interfaces.",
          "avoid": "Peso muito fino em texto pequeno.",
          "tech": "font-family: \"Mulish\", sans-serif; Combina com: Italiana nos títulos.",
          "ask": "Use a fonte Mulish em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com Italiana nos títulos.",
          "links": [
            {
              "label": "Baixar no Google Fonts",
              "url": "https://fonts.google.com/specimen/Mulish"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Sem serifa",
          "title": "General Sans",
          "subtitle": "Sem serifa · Fontshare",
          "simple": "Neutra e bem desenhada, comum em sites de estilo editorial.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Marca que quer parecer atual sem chamar atenção para a letra.",
          "avoid": "Redistribuir o arquivo da fonte: a licença não permite.",
          "tech": "font-family: \"General Sans\", sans-serif; Combina com: Instrument Serif.",
          "ask": "Use a fonte General Sans em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com Instrument Serif.",
          "links": [
            {
              "label": "Baixar o ZIP",
              "url": "https://api.fontshare.com/v2/fonts/download/general-sans"
            },
            {
              "label": "Ver no Fontshare",
              "url": "https://www.fontshare.com/fonts/general-sans",
              "subtle": true
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Sem serifa",
          "title": "Satoshi",
          "subtitle": "Sem serifa · Fontshare",
          "simple": "Geométrica moderna, muito usada em produtos de tecnologia.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Startup, aplicativo, portfólio.",
          "avoid": "Redistribuir o arquivo da fonte: a licença não permite.",
          "tech": "font-family: \"Satoshi\", sans-serif; Combina com: uma serifa fina nos destaques.",
          "ask": "Use a fonte Satoshi em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com uma serifa fina nos destaques.",
          "links": [
            {
              "label": "Baixar o ZIP",
              "url": "https://api.fontshare.com/v2/fonts/download/satoshi"
            },
            {
              "label": "Ver no Fontshare",
              "url": "https://www.fontshare.com/fonts/satoshi",
              "subtle": true
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Sem serifa",
          "title": "Host Grotesk",
          "subtitle": "Sem serifa · Google Fonts",
          "simple": "Grotesca macia, ótima para ler em tela.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Sites de serviço e blogs.",
          "avoid": "Esperar muito contraste dela: é calma.",
          "tech": "font-family: \"Host Grotesk\", sans-serif; Combina com: Funnel Display nos títulos.",
          "ask": "Use a fonte Host Grotesk em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com Funnel Display nos títulos.",
          "links": [
            {
              "label": "Baixar no Google Fonts",
              "url": "https://fonts.google.com/specimen/Host+Grotesk"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Sem serifa",
          "title": "Schibsted Grotesk",
          "subtitle": "Sem serifa · Google Fonts",
          "simple": "Nasceu para um grupo de jornais: firme e muito legível.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Notícia, conteúdo, institucional.",
          "avoid": "Marca infantil ou muito delicada.",
          "tech": "font-family: \"Schibsted Grotesk\", sans-serif; Combina com: ela mesma em pesos diferentes.",
          "ask": "Use a fonte Schibsted Grotesk em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com ela mesma em pesos diferentes.",
          "links": [
            {
              "label": "Baixar no Google Fonts",
              "url": "https://fonts.google.com/specimen/Schibsted+Grotesk"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Sem serifa",
          "title": "Space Grotesk",
          "subtitle": "Sem serifa · Google Fonts",
          "simple": "Grotesca com detalhes curiosos, ar de laboratório.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Tecnologia e criativos.",
          "avoid": "Usar em tudo: já é bem vista por aí.",
          "tech": "font-family: \"Space Grotesk\", sans-serif; Combina com: Geist no texto.",
          "ask": "Use a fonte Space Grotesk em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com Geist no texto.",
          "links": [
            {
              "label": "Baixar no Google Fonts",
              "url": "https://fonts.google.com/specimen/Space+Grotesk"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Destaque",
          "title": "Funnel Display",
          "subtitle": "Destaque · Google Fonts",
          "simple": "Letra de título com cortes marcantes.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Manchetes e números grandes.",
          "avoid": "Texto corrido.",
          "tech": "font-family: \"Funnel Display\", sans-serif; Combina com: Host Grotesk.",
          "ask": "Use a fonte Funnel Display em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com Host Grotesk.",
          "links": [
            {
              "label": "Baixar no Google Fonts",
              "url": "https://fonts.google.com/specimen/Funnel+Display"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Destaque",
          "title": "Bricolage Grotesque",
          "subtitle": "Destaque · Google Fonts",
          "simple": "Grotesca expressiva, que muda de desenho conforme o tamanho.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Marca autoral, estúdio, evento.",
          "avoid": "Marca que pede sobriedade total.",
          "tech": "font-family: \"Bricolage Grotesque\", sans-serif; Combina com: Onest no texto.",
          "ask": "Use a fonte Bricolage Grotesque em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com Onest no texto.",
          "links": [
            {
              "label": "Baixar no Google Fonts",
              "url": "https://fonts.google.com/specimen/Bricolage+Grotesque"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Destaque",
          "title": "Chakra Petch",
          "subtitle": "Destaque · Google Fonts",
          "simple": "Quadrada, com cantos chanfrados, cara de painel de máquina.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Jogo, carro, eletrônicos.",
          "avoid": "Clínica, escritório, marca acolhedora.",
          "tech": "font-family: \"Chakra Petch\", sans-serif; Combina com: Inter Tight no texto.",
          "ask": "Use a fonte Chakra Petch em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com Inter Tight no texto.",
          "links": [
            {
              "label": "Baixar no Google Fonts",
              "url": "https://fonts.google.com/specimen/Chakra+Petch"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Sem serifa",
          "title": "Inter Tight",
          "subtitle": "Sem serifa · Google Fonts",
          "simple": "A Inter com as letras mais juntas, pensada para títulos.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Títulos compactos e interfaces.",
          "avoid": "Texto muito pequeno: as letras juntas cansam.",
          "tech": "font-family: \"Inter Tight\", sans-serif; Combina com: Inter no texto.",
          "ask": "Use a fonte Inter Tight em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com Inter no texto.",
          "links": [
            {
              "label": "Baixar no Google Fonts",
              "url": "https://fonts.google.com/specimen/Inter+Tight"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Sem serifa",
          "title": "Geist",
          "subtitle": "Sem serifa · Google Fonts",
          "simple": "A fonte da Vercel: seca, técnica e clara.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Ferramentas para desenvolvedores e painéis.",
          "avoid": "Querer que a marca pareça artesanal.",
          "tech": "font-family: \"Geist\", sans-serif; Combina com: Geist Mono nos números.",
          "ask": "Use a fonte Geist em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com Geist Mono nos números.",
          "links": [
            {
              "label": "Baixar no Google Fonts",
              "url": "https://fonts.google.com/specimen/Geist"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Serifa",
          "title": "Italiana",
          "subtitle": "Serifa · Google Fonts",
          "simple": "Traço muito fino e elegante, inspirada na caligrafia italiana. Um peso só.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Moda, beleza, hotel, gastronomia.",
          "avoid": "Tamanho pequeno: as linhas somem.",
          "tech": "font-family: \"Italiana\", serif; Combina com: Mulish no texto.",
          "ask": "Use a fonte Italiana em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com Mulish no texto.",
          "links": [
            {
              "label": "Baixar no Google Fonts",
              "url": "https://fonts.google.com/specimen/Italiana"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        },
        {
          "num": "Destaque",
          "title": "Unbounded",
          "subtitle": "Destaque · Google Fonts",
          "simple": "Muito larga e arredondada, ocupa bastante espaço.",
          "steps": [
            "Abra o link de baixar. No Google Fonts, toque em Get font e depois em Download all.",
            "Abra o ZIP, selecione os arquivos .ttf ou .otf, clique com o botão direito e escolha Instalar.",
            "Feche e abra de novo o programa de design para a fonte aparecer."
          ],
          "when": "Uma palavra grande, um evento, uma marca jovem.",
          "avoid": "Frases longas, principalmente no celular.",
          "tech": "font-family: \"Unbounded\", sans-serif; Combina com: Onest no texto.",
          "ask": "Use a fonte Unbounded em [títulos ou textos] deste site. Hospede os arquivos WOFF2 junto do site, carregue só os pesos usados com font-display: swap, confira os acentos do português e combine com Onest no texto.",
          "links": [
            {
              "label": "Baixar no Google Fonts",
              "url": "https://fonts.google.com/specimen/Unbounded"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhWE1SeOMu0/"
            }
          ]
        }
      ],
      blocks: [
        {
          "type": "table",
          "title": "Combinações prontas",
          "headers": [
            "Clima",
            "Título",
            "Texto"
          ],
          "rows": [
            [
              "Revista, sofisticado",
              "Instrument Serif",
              "Instrument Sans"
            ],
            [
              "Moda e beleza",
              "Italiana",
              "Mulish"
            ],
            [
              "Estúdio criativo",
              "Bricolage Grotesque",
              "Onest"
            ],
            [
              "Tecnologia",
              "Space Grotesk",
              "Geist"
            ],
            [
              "Jogo e máquina",
              "Chakra Petch",
              "Inter Tight"
            ],
            [
              "Jovem e chamativo",
              "Unbounded",
              "Onest"
            ],
            [
              "Manchete firme",
              "Funnel Display",
              "Host Grotesk"
            ]
          ]
        },
        {
          "type": "list",
          "title": "Licença, sem complicação",
          "items": [
            "<strong>Google Fonts:</strong> de uso livre, inclusive comercial. Cada fonte traz a licença junto no ZIP.",
            "<strong>Fontshare (General Sans e Satoshi):</strong> grátis para uso pessoal e comercial pela licença ITF, mas não pode revender nem repassar o arquivo da fonte.",
            "<strong>Para o cliente:</strong> mande o link para ele baixar, em vez do arquivo."
          ]
        }
      ]
    },
    {
      id: "pos-site",
      num: "26",
      short: "Depois de publicar",
      title: "Depois de publicar: como aparecer no Google e trazer clientes",
      pages: "conteúdo novo",
      count: "16",
      desc: "O que fazer quando a landing page ou o site vai ao ar, em ordem: avisar os buscadores, arrumar o que impede de aparecer, cuidar do negócio local e acompanhar o resultado. Inclui 40 requisitos de segurança e de lei.",
      origin: {
        "fields": [
          [
            "Vídeos",
            "Reels de nicholas.kw.cheung (10 passos depois de publicar) e danielsocrates.seo (10 correções)."
          ],
          [
            "Conferido",
            "Regras checadas nos guias oficiais do Google, ligados em cada ficha."
          ]
        ],
        "links": [
          {
            "label": "Vídeo dos 10 passos",
            "url": "https://www.instagram.com/reel/Df2ElprRld2/"
          },
          {
            "label": "Vídeo das 10 correções",
            "url": "https://www.instagram.com/reel/DhDR8H5ve9z/"
          },
          {
            "label": "Guia inicial de SEO do Google",
            "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=pt-br"
          }
        ]
      },
      first: [
        {
          "type": "table",
          "title": "Ordem para seguir",
          "headers": [
            "Quando",
            "O que fazer"
          ],
          "rows": [
            [
              "No dia de publicar",
              "robots.txt e noindex, título e imagem de prévia, Search Console, sitemap, página 404"
            ],
            [
              "Na primeira semana",
              "Perfil da Empresa, mesmo nome em todo lugar, Bing, velocidade"
            ],
            [
              "No primeiro mês",
              "Páginas por serviço, links internos, pedir avaliações, Clarity"
            ],
            [
              "Todo mês",
              "Olhar o Search Console, melhorar a página que quase aparece, responder avaliações"
            ]
          ]
        },
        {
          "type": "callout",
          "title": "O que esperar de verdade",
          "items": [
            "Ninguém garante a primeira posição. Desconfie de quem promete.",
            "Os resultados costumam levar semanas ou meses.",
            "Texto útil e verdadeiro sobre o que você faz vale mais que qualquer truque."
          ]
        },
        {"type":"callout","title":"40 requisitos para não ter problema (leia antes)","items":["Lista do vídeo de dudumontenegro_, explicada pelo Ref. Está nas quatro tabelas no fim desta aba.","Uma landing page simples usa só parte dela. Um app com login e pagamento usa quase tudo.","Isto não é orientação jurídica. Para dados de saúde, pagamentos ou contrato, fale com um advogado."]}
      ],
      cards: [
        {
          "num": "1º dia",
          "difficulty": "Baixa",
          "title": "Google Search Console",
          "subtitle": "O painel gratuito do Google para o seu site",
          "simple": "Mostra se o Google encontrou o site, por quais buscas ele aparece e o que está com problema.",
          "steps": [
            "Entre com sua conta Google e adicione o domínio.",
            "Faça a verificação que ele pede (no Cloudflare é um registro DNS).",
            "Use Inspeção de URL na página inicial e peça a indexação.",
            "Volte toda semana no relatório de desempenho."
          ],
          "when": "Todo site, no dia em que for ao ar.",
          "avoid": "Esperar posição no dia seguinte: pode levar semanas.",
          "tech": "Verificação por propriedade de domínio cobre http, https e subdomínios.",
          "ask": "Me guie, um passo por vez, para cadastrar [domínio] no Google Search Console usando o Cloudflare. Eu faço o login; você só explica.",
          "links": [
            {
              "label": "Abrir o Search Console",
              "url": "https://search.google.com/search-console/about"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Df2ElprRld2/"
            }
          ]
        },
        {
          "num": "1º dia",
          "difficulty": "Baixa",
          "title": "Sitemap XML",
          "subtitle": "A lista das suas páginas para os buscadores",
          "simple": "Um arquivo que lista as páginas do site, para o Google não depender de achar tudo por links.",
          "steps": [
            "Gere o sitemap.xml com os endereços que devem aparecer.",
            "Publique em seudominio.com/sitemap.xml.",
            "Envie no Search Console, em Sitemaps.",
            "Aponte para ele no robots.txt."
          ],
          "when": "Qualquer site, e principalmente os com muitas páginas.",
          "avoid": "Listar página bloqueada, repetida ou que não existe.",
          "tech": "Só endereços canônicos, com lastmod verdadeiro.",
          "ask": "Gere o sitemap.xml deste site só com as páginas públicas e canônicas, e adicione a linha Sitemap no robots.txt.",
          "links": [
            {
              "label": "Guia do Google",
              "url": "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap?hl=pt-br"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Df2ElprRld2/"
            }
          ]
        },
        {
          "num": "1º dia",
          "difficulty": "Baixa",
          "title": "robots.txt e noindex esquecido",
          "subtitle": "Os dois jeitos mais comuns de sumir do Google",
          "simple": "Uma linha errada fecha o site inteiro para os buscadores ou para os robôs de inteligência artificial.",
          "steps": [
            "Abra seudominio.com/robots.txt.",
            "Confira se não há Disallow: / valendo para todos.",
            "Veja se não bloqueou sem querer os robôs de IA que você quer que leiam o site.",
            "Procure por noindex no código e no painel do construtor de sites."
          ],
          "when": "Antes de publicar e sempre que trocar de hospedagem ou tema.",
          "avoid": "Usar robots.txt para esconder página secreta: ele é público e não protege nada.",
          "tech": "robots.txt controla o rastreio. Para tirar da busca, use noindex numa página que o robô consiga abrir. No Cloudflare, confira também a opção de bloquear robôs de IA.",
          "ask": "Revise o robots.txt, as metatags robots e os cabeçalhos deste site. Liste o que está bloqueado, para quem, e sugira a correção antes de mudar.",
          "links": [
            {
              "label": "robots.txt (Google)",
              "url": "https://developers.google.com/search/docs/crawling-indexing/robots/intro?hl=pt-br"
            },
            {
              "label": "noindex (Google)",
              "url": "https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=pt-br",
              "subtle": true
            },
            {
              "label": "Robôs da OpenAI",
              "url": "https://developers.openai.com/api/docs/bots",
              "subtle": true
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhDR8H5ve9z/"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Df2ElprRld2/"
            }
          ]
        },
        {
          "num": "Conteúdo",
          "difficulty": "Baixa",
          "title": "Título, descrição e imagem de compartilhamento",
          "subtitle": "O que aparece no Google e no grupo do WhatsApp",
          "simple": "Cada página precisa de um título claro, uma descrição curta e uma imagem de prévia bonita.",
          "steps": [
            "Título único, com o serviço e a cidade quando fizer sentido.",
            "Descrição de uma ou duas frases, em português de gente.",
            "Imagem de prévia de 1200 x 630.",
            "Teste colando o link numa conversa com você mesmo."
          ],
          "when": "Em toda página publicada.",
          "avoid": "Deixar o título que vem de fábrica, como Create Next App.",
          "tech": "title, meta description, og:title, og:description, og:image e og:url.",
          "ask": "Escreva title, meta description e as tags Open Graph de cada página deste site, sem promessas inventadas, e me diga que imagem de 1200 x 630 falta.",
          "links": [
            {
              "label": "Títulos (Google)",
              "url": "https://developers.google.com/search/docs/appearance/title-link?hl=pt-br"
            },
            {
              "label": "Open Graph",
              "url": "https://ogp.me",
              "subtle": true
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhVjfqToN_j/"
            }
          ]
        },
        {
          "num": "Conteúdo",
          "difficulty": "Média",
          "title": "Uma página para cada serviço",
          "subtitle": "Com o nome do serviço e a região no título",
          "simple": "Quem procura um serviço específico cai numa página só sobre ele, com título no formato serviço em cidade.",
          "steps": [
            "Liste os serviços que você realmente presta.",
            "Crie uma página para cada um, com texto próprio.",
            "Título no formato [serviço] em [região atendida].",
            "Inclua fotos, perguntas e contato daquele serviço."
          ],
          "when": "Negócio local com serviços diferentes.",
          "avoid": "Copiar a mesma página trocando só o nome da cidade. O Google trata isso como página porta de entrada, que é spam.",
          "tech": "Um H1 por página e links entre os serviços.",
          "ask": "Para os serviços [lista] na região [região], proponha a estrutura de uma página por serviço com texto realmente diferente. Não crie página para cidade onde eu não atendo.",
          "links": [
            {
              "label": "Regras de spam (Google)",
              "url": "https://developers.google.com/search/docs/essentials/spam-policies?hl=pt-br"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Df2ElprRld2/"
            }
          ]
        },
        {
          "num": "Conteúdo",
          "difficulty": "Baixa",
          "title": "Links internos com nome claro",
          "subtitle": "Nada de clique aqui",
          "simple": "O texto do link diz para onde ele vai, e isso ajuda o Google a entender cada página.",
          "steps": [
            "Troque clique aqui pelo nome do serviço.",
            "Ligue as páginas parecidas entre si.",
            "Use link de verdade, com href."
          ],
          "when": "Em todo o site.",
          "avoid": "Botão feito só com JavaScript no lugar de link.",
          "tech": "<a href=\"/limpeza-de-pele\">limpeza de pele</a>",
          "ask": "Encontre neste site os links com texto genérico ou sem href e proponha o texto certo para cada um.",
          "links": [
            {
              "label": "Guia do Google",
              "url": "https://developers.google.com/search/docs/crawling-indexing/links-crawlable?hl=pt-br"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhDR8H5ve9z/"
            }
          ]
        },
        {
          "num": "Negócio local",
          "difficulty": "Baixa",
          "title": "Perfil da Empresa no Google",
          "subtitle": "Aparecer no mapa e na caixa ao lado",
          "simple": "O cadastro gratuito que mostra endereço, horário, fotos e avaliações na busca e no Maps.",
          "steps": [
            "Cadastre a empresa e faça a verificação.",
            "Preencha categoria, horário, telefone e site.",
            "Publique fotos reais.",
            "Responda às avaliações."
          ],
          "when": "Quem atende pessoalmente, no seu endereço ou no do cliente.",
          "avoid": "Empresa só online não pode. Não invente endereço.",
          "tech": "Use o mesmo nome, endereço e telefone que estão no site.",
          "ask": "Escreva a descrição do Perfil da Empresa para [negócio], sem exageros, e a lista de fotos que devo tirar.",
          "links": [
            {
              "label": "Abrir",
              "url": "https://business.google.com"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Df2ElprRld2/"
            }
          ]
        },
        {
          "num": "Negócio local",
          "difficulty": "Baixa",
          "title": "Avaliações e perfis",
          "subtitle": "Onde o cliente confere se você existe",
          "simple": "Ter perfil nos sites de avaliação do seu ramo e pedir a opinião de quem foi atendido.",
          "steps": [
            "Veja quais sites de avaliação seus clientes usam.",
            "Crie o perfil com os mesmos dados do site.",
            "Mande o link de avaliação depois do atendimento.",
            "Responda todas, inclusive as ruins, com calma."
          ],
          "when": "Depois de cada atendimento.",
          "avoid": "Dar desconto ou brinde em troca de avaliação, comprar avaliação ou pedir só a quem gostou. As regras do Google proíbem.",
          "tech": "O Perfil da Empresa gera um link curto para pedir avaliação.",
          "ask": "Escreva uma mensagem curta pedindo avaliação, sem oferecer nada em troca, para mandar depois do atendimento.",
          "links": [
            {
              "label": "Como pedir (Google)",
              "url": "https://support.google.com/business/answer/3474122?hl=pt-BR"
            },
            {
              "label": "O que é proibido",
              "url": "https://support.google.com/contributionpolicy/answer/7400114?hl=pt-BR",
              "subtle": true
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Df2ElprRld2/"
            }
          ]
        },
        {
          "num": "Negócio local",
          "difficulty": "Média",
          "title": "Mesmo nome em todo lugar e dados de negócio local",
          "subtitle": "Para o Google ver uma empresa só",
          "simple": "Nome, endereço e telefone iguais no site e nas redes, mais um bloco no código que liga tudo.",
          "steps": [
            "Escolha a grafia oficial do nome.",
            "Corrija redes, mapa e diretórios.",
            "Adicione o bloco LocalBusiness no site.",
            "Em sameAs, liste seus perfis.",
            "Teste no verificador do Google."
          ],
          "when": "Negócio local com redes sociais.",
          "avoid": "Marcar no código algo que não aparece na página.",
          "tech": "JSON-LD com @type LocalBusiness e sameAs.",
          "ask": "Gere o JSON-LD LocalBusiness com sameAs usando exatamente estes dados: [nome, endereço, telefone, horário, perfis]. Não preencha o que eu não informar.",
          "links": [
            {
              "label": "Guia do Google",
              "url": "https://developers.google.com/search/docs/appearance/structured-data/local-business?hl=pt-br"
            },
            {
              "label": "Testar",
              "url": "https://search.google.com/test/rich-results",
              "subtle": true
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhDR8H5ve9z/"
            }
          ]
        },
        {
          "num": "Técnica",
          "difficulty": "Média",
          "title": "Conteúdo que aparece sem JavaScript",
          "subtitle": "Renderização no servidor",
          "simple": "Se o texto só existe depois que o JavaScript roda, alguns robôs, inclusive de IA, podem não ler nada.",
          "steps": [
            "Desligue o JavaScript no navegador e abra o site.",
            "Veja se o texto principal ainda aparece.",
            "Se não, gere as páginas no servidor ou na publicação."
          ],
          "when": "Sites feitos em React, Vue e parecidos.",
          "avoid": "Confiar só no que você vê no seu navegador.",
          "tech": "SSR ou geração estática. O Google roda JavaScript, mas nem todo robô roda.",
          "ask": "Verifique se o conteúdo principal deste site está no HTML inicial. Se não estiver, proponha a menor mudança para gerar no servidor ou na publicação.",
          "links": [
            {
              "label": "Guia do Google",
              "url": "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics?hl=pt-br"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhDR8H5ve9z/"
            }
          ]
        },
        {
          "num": "Técnica",
          "difficulty": "Média",
          "title": "Endereço oficial (canonical)",
          "subtitle": "Quando duas páginas são quase iguais",
          "simple": "Uma marca no código diz qual é a versão principal, para o Google não dividir a força entre cópias.",
          "steps": [
            "Ache páginas com o mesmo conteúdo em endereços diferentes.",
            "Escolha a principal.",
            "Aponte o canonical das outras para ela."
          ],
          "when": "Lojas, filtros, endereços com parâmetros.",
          "avoid": "Apontar todas as páginas para a inicial.",
          "tech": "<link rel=\"canonical\" href=\"https://seudominio.com/pagina\">",
          "ask": "Liste as páginas deste site que podem ser acessadas por mais de um endereço e adicione o canonical correto em cada uma.",
          "links": [
            {
              "label": "Guia do Google",
              "url": "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls?hl=pt-br"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhDR8H5ve9z/"
            }
          ]
        },
        {
          "num": "Técnica",
          "difficulty": "Média",
          "title": "Redirecionamento 301",
          "subtitle": "Mudou o endereço, leve junto",
          "simple": "O endereço antigo manda direto para o novo, sem perder quem chega por links velhos.",
          "steps": [
            "Antes de trocar, anote os endereços antigos.",
            "Crie o redirecionamento de cada um para o equivalente novo.",
            "Teste um por um."
          ],
          "when": "Troca de site, de domínio ou de nome de página.",
          "avoid": "Mandar tudo para a página inicial ou criar cadeia de redirecionamentos.",
          "tech": "No Cloudflare Pages, arquivo _redirects com uma linha por endereço.",
          "ask": "Compare os endereços antigos [lista] com os novos e escreva o arquivo _redirects com 301, sem cadeias.",
          "links": [
            {
              "label": "Guia do Google",
              "url": "https://developers.google.com/search/docs/crawling-indexing/301-redirects?hl=pt-br"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhDR8H5ve9z/"
            }
          ]
        },
        {
          "num": "Técnica",
          "difficulty": "Baixa",
          "title": "Página 404 de verdade",
          "subtitle": "Página que não existe tem que dizer isso",
          "simple": "O endereço errado responde com erro 404 e mostra um caminho de volta.",
          "steps": [
            "Crie uma página de erro com link para o início.",
            "Abra um endereço inventado.",
            "Confira no navegador se o código é 404."
          ],
          "when": "Todo site.",
          "avoid": "Mostrar página em branco ou a inicial com código 200.",
          "tech": "No Cloudflare Pages, um arquivo 404.html na raiz.",
          "ask": "Crie um 404.html com a identidade do site e confirme que endereços inexistentes respondem 404.",
          "links": [
            {
              "label": "Guia do Google",
              "url": "https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors?hl=pt-br"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhDR8H5ve9z/"
            }
          ]
        },
        {
          "num": "Acompanhar",
          "difficulty": "Baixa",
          "title": "Velocidade no PageSpeed",
          "subtitle": "A nota de carregamento do site",
          "simple": "Mede se a página abre rápido e responde bem no celular e diz o que arrumar.",
          "steps": [
            "Cole o endereço no PageSpeed Insights.",
            "Olhe primeiro o resultado de celular.",
            "Corrija imagens pesadas e scripts.",
            "Meça de novo."
          ],
          "when": "No lançamento e a cada mudança grande.",
          "avoid": "Perseguir nota 100 e estragar o site.",
          "tech": "Metas: LCP até 2,5 s, INP até 200 ms, CLS até 0,1.",
          "ask": "Com este relatório do PageSpeed [cole aqui], corrija primeiro o que mais pesa no celular e explique cada mudança em uma frase.",
          "links": [
            {
              "label": "Testar",
              "url": "https://pagespeed.web.dev"
            },
            {
              "label": "O que são as metas",
              "url": "https://web.dev/articles/vitals",
              "subtle": true
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Df2ElprRld2/"
            }
          ]
        },
        {
          "num": "Acompanhar",
          "difficulty": "Baixa",
          "title": "Bing Webmaster Tools",
          "subtitle": "O Bing alimenta também o Copilot",
          "simple": "O painel do Bing, parecido com o do Google, com um relatório de quando a IA da Microsoft cita o seu site.",
          "steps": [
            "Entre e importe o site direto do Search Console.",
            "Envie o sitemap.",
            "Veja o relatório AI Performance."
          ],
          "when": "Logo depois de configurar o Search Console.",
          "avoid": "Achar que citação é o mesmo que visita: o relatório não mostra cliques.",
          "tech": "O relatório de IA estava em fase de prévia em 2026.",
          "ask": "Me guie para importar meu site do Search Console no Bing Webmaster Tools e explique o relatório AI Performance.",
          "links": [
            {
              "label": "Abrir",
              "url": "https://www.bing.com/webmasters/about"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/DhDR8H5ve9z/"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Df2ElprRld2/"
            }
          ]
        },
        {
          "num": "Acompanhar",
          "difficulty": "Baixa",
          "title": "Microsoft Clarity",
          "subtitle": "Ver onde as pessoas clicam e desistem",
          "simple": "Gravações anônimas de visitas e mapas de calor, de graça.",
          "steps": [
            "Crie o projeto e cole o código no site.",
            "Espere juntar visitas.",
            "Veja os cliques sem resposta e até onde rolam."
          ],
          "when": "Quando o site recebe visitas e não gera contato.",
          "avoid": "Instalar sem avisar na política de privacidade. A LGPD exige transparência, e campos sensíveis precisam ficar mascarados.",
          "tech": "Se o site tiver CSP, libere os domínios do Clarity.",
          "ask": "Adicione o Microsoft Clarity a este site com aviso de privacidade e campos mascarados, carregando depois do consentimento.",
          "links": [
            {
              "label": "Abrir",
              "url": "https://clarity.microsoft.com"
            },
            {
              "label": "Ver no vídeo",
              "url": "https://www.instagram.com/reel/Df2ElprRld2/"
            }
          ]
        }
      ],
      blocks: [
        {
          "type": "prompt",
          "title": "Revisão completa em um pedido",
          "label": "Auditoria de SEO depois de publicar",
          "text": "Faça uma revisão de SEO do site [endereço ou pasta], sem mudar nada ainda.\n\nConfira: robots.txt, noindex, sitemap, título e descrição de cada página, imagem de compartilhamento, um H1 por página, links internos, canonical, redirecionamentos, página 404, texto no HTML sem JavaScript, dados de negócio local, peso das imagens.\n\nEntregue uma tabela com o problema, onde está, o quanto atrapalha e como corrigir. Depois espere eu escolher o que arrumar. Não invente texto sobre o negócio e não prometa posição no Google."
        },
        {"type":"table","title":"SEO para respostas de IA: 11 termos","note":"Do vídeo de ryandoesaiseo, explicado pelo Ref. São nomes de mercado, sem garantia de resultado. Faça primeiro as fichas desta aba.","headers":["Termo","Em linguagem simples"],"rows":[["Query fan-out","A IA divide uma pergunta em várias buscas menores. Responda também às perguntas ao redor do tema."],["Schema","Marcação no código que diz o que é cada coisa: empresa, serviço, preço, avaliação."],["OBLs (links de saída)","Links da sua página para fontes confiáveis."],["Entity stacking","A marca descrita do mesmo jeito em vários perfis ligados entre si."],["Menções sem busca pelo nome","Aparecer quando perguntam pelo serviço, sem citar a sua marca."],["Sites que a IA cita","Descubra quais sites a IA usa como fonte no seu assunto e procure estar neles."],["Rede de conteúdo","Páginas ligadas que cobrem o assunto inteiro, não textos soltos."],["Trechos bem resolvidos","Cada parágrafo responde sozinho a uma pergunta."],["Frases em trio","Quem faz o quê, de forma direta: a clínica X atende em domicílio em Y."],["Listas de terceiros","Entrar em listas do tipo melhores da cidade, sem pagar por posição enganosa."],["Comunicado à imprensa","Uma notícia real publicada em vários veículos. Links pagos precisam ser marcados."]]},
        {"type":"table","title":"40 requisitos, parte 1: segurança (1 a 10)","headers":["Item","Em linguagem simples"],"rows":[["1. Autenticação segura","Login protegido, de preferência com verificação em duas etapas."],["2. Controle de acesso","Cada pessoa vê e faz só o que pode, conferido no servidor."],["3. Criptografia de dados","Dados sensíveis guardados embaralhados."],["4. HTTPS / TLS","Cadeado no endereço, sem página em http."],["5. Hash de senhas","A senha nunca é guardada como foi digitada."],["6. Injeção de SQL","O que a pessoa digita não vira comando no banco."],["7. XSS e CSRF","Ninguém injeta script nem age em nome de outro."],["8. Limite de tentativas","Bloqueia repetição excessiva e robôs."],["9. Proteção de APIs","Portas de dados exigem identificação e validam a entrada."],["10. Auditoria de dependências","Conferir se as bibliotecas usadas têm falhas conhecidas."]]},
        {"type":"table","title":"40 requisitos, parte 2: privacidade e LGPD (11 a 20)","headers":["Item","Em linguagem simples"],"rows":[["11. Política de privacidade","O que coleta, por quê, com quem divide e como falar com você."],["12. Bases legais","Qual permissão da lei vale para cada uso de dado."],["13. Minimização","Pedir só o necessário."],["14. Finalidades documentadas","Escrito para que serve cada dado."],["15. Consentimento","Registrar o aceite e deixar retirar."],["16. Política de cookies","Avisar e deixar recusar os que não são necessários."],["17. Direitos dos titulares","A pessoa pede para ver, corrigir ou levar os dados."],["18. Exclusão de dados","Existe um caminho para apagar."],["19. Retenção","Prazo para guardar e depois apagar."],["20. Contratos com operadores","Acordo com quem processa dados por você."]]},
        {"type":"table","title":"40 requisitos, parte 3: venda e consumidor (21 a 30)","headers":["Item","Em linguagem simples"],"rows":[["21. Termos de uso","As regras do serviço, em linguagem clara."],["22. Preços transparentes","Valor total visível antes de pagar."],["23. Cobranças claras","Quando e quanto será cobrado, sobretudo na renovação."],["24. Cancelamento de assinatura","Tão fácil quanto assinar."],["25. Reembolso","Prazo e forma. Compra pela internet tem 7 dias de arrependimento."],["26. Identificação do fornecedor","Nome, CNPJ ou CPF, endereço e contato no site."],["27. Publicidade transparente","Anúncio identificado como anúncio."],["28. Depoimentos autênticos","Só reais e autorizados."],["29. Licenças de uso","Ter direito de usar fontes, fotos, músicas e código."],["30. Transparência sobre IA","Avisar quando a pessoa fala com uma IA ou vê conteúdo gerado."]]},
        {"type":"table","title":"40 requisitos, parte 4: operação (31 a 40)","headers":["Item","Em linguagem simples"],"rows":[["31. Backups automáticos","Cópias regulares e teste de restauração."],["32. Logs seguros","Registro do que acontece, sem senha nem dado sensível."],["33. Monitoramento de ameaças","Alerta quando algo estranho acontece."],["34. Resposta a incidentes","Plano escrito de quem faz o quê."],["35. Notificação de incidentes","Avisar a ANPD e as pessoas quando a lei exigir."],["36. Testes de segurança","Procurar falhas antes dos outros."],["37. Revisão de código","Alguém confere antes de publicar, inclusive o que a IA escreveu."],["38. Privilégios de administrador","Poucos, individuais e revisados."],["39. Gestão de vulnerabilidades","Lista de falhas com prazo para corrigir."],["40. Auditoria de conformidade","Revisão de LGPD, Código de Defesa do Consumidor, Marco Civil e suas regras internas."]]},
        {"type":"prompt","label":"Auditar com a IA","text":"Audite este site ou app contra os 40 requisitos de segurança, LGPD, consumidor e operação. Para cada um responda: atende, não atende ou não se aplica, com a prova no código ou na página. Comece pelos riscos mais graves e não altere nada sem eu aprovar. Diga o que precisa de advogado."}
      ]
    },
    {
      "id": "livros",
      "num": "27",
      "short": "Regras de design",
      "title": "9 referências de design que viraram regras e skills",
      "pages": "conteúdo novo",
      "count": "9",
      "desc": "O que cada livro ou guia ensina, em linguagem simples, quando usar e o pedido pronto para aplicar no seu site. Em ordem: visual, facilidade de uso, destaque e o que melhorar.",
      "origin": {
        "fields": [
          [
            "Vídeo",
            "Reel de mike.motivation.you: nove referências de design transformadas em skills do Claude."
          ],
          [
            "Skills",
            "Coleção aberta wondelai/skills, licença MIT. Conferi os nomes no repositório. Não instalei nem testei."
          ],
          [
            "Regras",
            "Resumo do Ref, com palavras próprias. Não substitui os livros."
          ]
        ],
        "links": [
          {
            "label": "Vídeo",
            "url": "https://www.instagram.com/reel/Dhb9_eLBboO/"
          },
          {
            "label": "Repositório das skills",
            "url": "https://github.com/wondelai/skills"
          }
        ]
      },
      "first": [
        {
          "type": "table",
          "title": "Qual usar, e quando",
          "headers": [
            "Se você quer",
            "Comece por"
          ],
          "rows": [
            [
              "Deixar o visual arrumado",
              "Refactoring UI e On Web Typography"
            ],
            [
              "Que a pessoa não se perca",
              "Não me faça pensar, O design do dia a dia e o guia da Apple"
            ],
            [
              "Que o site seja lembrado",
              "Microinteractions e Top Design"
            ],
            [
              "Saber o que consertar primeiro",
              "Lean UX e a revisão no estilo Steve Jobs"
            ]
          ]
        },
        {
          "type": "callout",
          "title": "Como instalar as skills (só se quiser)",
          "items": [
            "No Claude Code, digite /plugin marketplace add wondelai/skills",
            "Depois digite /plugin install ux-design@wondelai-skills",
            "O pacote traz 11 skills. Antes de instalar, abra o repositório e veja o que cada uma faz.",
            "Depois de instaladas, peça pelo nome, por exemplo: use a refactoring-ui neste site."
          ]
        }
      ],
      "cards": [
        {
          "num": "Visual",
          "title": "Refactoring UI",
          "subtitle": "Adam Wathan e Steve Schoger",
          "simple": "Regras práticas para quem programa e quer uma tela com cara de desenhada.",
          "steps": [
            "Crie hierarquia com peso e cor, não só com tamanho.",
            "Comece com bastante espaço e tire o que sobrar.",
            "Use uma escala fixa de espaços e tamanhos.",
            "Monte a paleta antes: vários cinzas, uma cor principal e poucas de apoio.",
            "Use menos bordas: separe com espaço, fundo ou sombra leve."
          ],
          "when": "Quando a página funciona mas parece amadora.",
          "avoid": "Deixar tudo grande e forte. Se tudo grita, nada aparece.",
          "tech": "Skill refactoring-ui, do pacote ux-design. Sem a skill, o pedido abaixo também funciona.",
          "ask": "Revise o visual deste site com as regras do Refactoring UI: hierarquia, espaçamento em escala, cor, contraste e excesso de bordas. Liste os problemas do mais grave ao menor e só depois corrija.",
          "links": [
            {
              "label": "Ver a skill",
              "url": "https://github.com/wondelai/skills/tree/main/refactoring-ui"
            }
          ]
        },
        {
          "num": "Visual",
          "title": "On Web Typography",
          "subtitle": "Jason Santa Maria",
          "simple": "Como escolher e arrumar letras para a leitura ser confortável na tela.",
          "steps": [
            "Escolha a letra pensando no que o texto precisa fazer.",
            "Texto corrido com 16 px ou mais.",
            "Linhas com cerca de 45 a 75 caracteres.",
            "Entrelinha folgada no texto e justa no título.",
            "No máximo duas famílias, com papéis claros."
          ],
          "when": "Sites com bastante texto e marcas com tom próprio.",
          "avoid": "Letra enfeitada em parágrafo longo.",
          "tech": "Skill web-typography, do pacote ux-design. Sem a skill, o pedido abaixo também funciona.",
          "ask": "Revise a tipografia deste site: família, escala de tamanhos, largura da linha, entrelinha e contraste no celular. Mostre antes e depois.",
          "links": [
            {
              "label": "Ver a skill",
              "url": "https://github.com/wondelai/skills/tree/main/web-typography"
            }
          ]
        },
        {
          "num": "Uso fácil",
          "title": "Não me faça pensar",
          "subtitle": "Don't Make Me Think, de Steve Krug",
          "simple": "Cada tela deve se explicar sozinha, sem a pessoa parar para entender.",
          "steps": [
            "As pessoas passam os olhos, não leem tudo.",
            "O que dá para clicar precisa parecer clicável.",
            "Corte metade das palavras e veja se ainda se entende.",
            "Mostre sempre onde a pessoa está e como voltar.",
            "Peça para alguém usar e observe onde trava."
          ],
          "when": "Antes de publicar qualquer página.",
          "avoid": "Nome criativo em botão ou menu que ninguém entende.",
          "tech": "Skill ux-heuristics, do pacote ux-design. Sem a skill, o pedido abaixo também funciona.",
          "ask": "Audite este site como quem passa os olhos pela primeira vez. Em cada tela, diga o que confunde, o que parece clicável e não é, e que texto pode sair.",
          "links": [
            {
              "label": "Ver a skill",
              "url": "https://github.com/wondelai/skills/tree/main/ux-heuristics"
            }
          ]
        },
        {
          "num": "Uso fácil",
          "title": "O design do dia a dia",
          "subtitle": "The Design of Everyday Things, de Don Norman",
          "simple": "Quando a pessoa erra, o problema costuma estar no desenho, não nela.",
          "steps": [
            "O objeto deve sugerir como usar.",
            "Sinais claros mostram onde clicar ou arrastar.",
            "Toda ação recebe uma resposta visível.",
            "O controle fica perto do que ele muda.",
            "Previna o erro e deixe desfazer."
          ],
          "when": "Formulários, agendamento, compra e tudo que tem passos.",
          "avoid": "Mensagem de erro que não diz como resolver.",
          "tech": "Skill design-everyday-things, do pacote ux-design. Sem a skill, o pedido abaixo também funciona.",
          "ask": "Revise os formulários e botões deste site: a pessoa sabe o que dá para fazer, recebe resposta a cada ação e consegue corrigir um erro? Ajuste o que faltar.",
          "links": [
            {
              "label": "Ver a skill",
              "url": "https://github.com/wondelai/skills/tree/main/design-everyday-things"
            }
          ]
        },
        {
          "num": "Uso fácil",
          "title": "Guia da Apple",
          "subtitle": "Human Interface Guidelines",
          "simple": "As orientações da Apple para telas claras, consistentes e acessíveis, principalmente em apps.",
          "steps": [
            "Área de toque de pelo menos 44 por 44 pontos.",
            "O conteúdo vem primeiro e os controles não disputam atenção.",
            "Use os padrões que a pessoa já conhece.",
            "Respeite texto ampliado, modo escuro e movimento reduzido.",
            "Deixe livres as bordas e o recorte da câmera."
          ],
          "when": "Aplicativo de iPhone e tela de celular que precisa parecer nativa.",
          "avoid": "Copiar o visual de app em um site institucional.",
          "tech": "Skill ios-hig-design, do pacote ux-design. Sem a skill, o pedido abaixo também funciona.",
          "ask": "Confira a versão de celular deste site com o bom senso do guia da Apple: toque de 44 px, texto legível, áreas seguras, movimento reduzido e padrões conhecidos.",
          "links": [
            {
              "label": "Ver a skill",
              "url": "https://github.com/wondelai/skills/tree/main/ios-hig-design"
            }
          ]
        },
        {
          "num": "Destaque",
          "title": "Microinteractions",
          "subtitle": "Dan Saffer",
          "simple": "Os pequenos momentos, como curtir, salvar ou enviar, são o que faz o produto parecer cuidado.",
          "steps": [
            "Gatilho: o que começa a ação.",
            "Regras: o que pode acontecer.",
            "Resposta: o que a pessoa vê, ouve ou sente.",
            "Repetição: o que muda na décima vez.",
            "Aproveite o que já está na tela em vez de abrir mais uma janela."
          ],
          "when": "Depois que o essencial funciona.",
          "avoid": "Animação demorada em ação que se repete muito.",
          "tech": "Skill microinteractions, do pacote ux-design. Sem a skill, o pedido abaixo também funciona.",
          "ask": "Escolha três ações importantes deste site e desenhe a microinteração de cada uma com gatilho, regras, resposta e repetição. Respeite movimento reduzido.",
          "links": [
            {
              "label": "Ver a skill",
              "url": "https://github.com/wondelai/skills/tree/main/microinteractions"
            }
          ]
        },
        {
          "num": "Destaque",
          "title": "Top Design",
          "subtitle": "Técnicas de estúdios premiados",
          "simple": "Não é um livro: reúne o jeito de trabalhar de estúdios de sites premiados.",
          "steps": [
            "Uma ideia central manda na página inteira.",
            "Tipografia grande e composição fora do óbvio.",
            "Movimento com ritmo, ligado à rolagem.",
            "Detalhe até no carregamento, no cursor e no rodapé.",
            "Velocidade continua valendo."
          ],
          "when": "Portfólio, lançamento e marca que quer ser lembrada.",
          "avoid": "Efeito pesado em página que só precisa gerar contato.",
          "tech": "Skill top-design, do pacote ux-design. Sem a skill, o pedido abaixo também funciona.",
          "ask": "Proponha uma versão mais marcante da primeira tela deste site, com uma ideia central, tipografia forte e um único momento de movimento. Não deixe o site lento.",
          "links": [
            {
              "label": "Ver a skill",
              "url": "https://github.com/wondelai/skills/tree/main/top-design"
            }
          ]
        },
        {
          "num": "O que melhorar",
          "title": "Lean UX",
          "subtitle": "Jeff Gothelf e Josh Seiden",
          "simple": "Em vez de discutir gosto, faça uma aposta, teste pequeno e aprenda.",
          "steps": [
            "Escreva a suposição: acreditamos que X ajuda Y.",
            "Defina antes o número ou sinal que confirma.",
            "Faça a menor versão que dá para testar.",
            "Mostre para pessoas de verdade.",
            "Mantenha o que funcionou e descarte o resto."
          ],
          "when": "Página no ar que não traz contato ou dúvida entre duas versões.",
          "avoid": "Mudar tudo de uma vez e não saber o que fez efeito.",
          "tech": "Skill lean-ux, do pacote ux-design. Sem a skill, o pedido abaixo também funciona.",
          "ask": "Meu site [endereço] quer que a pessoa [ação]. Liste três suposições, o teste mais simples para cada uma e o sinal que mostra se deu certo.",
          "links": [
            {
              "label": "Ver a skill",
              "url": "https://github.com/wondelai/skills/tree/main/lean-ux"
            }
          ]
        },
        {
          "num": "O que melhorar",
          "title": "Revisão no estilo Steve Jobs",
          "subtitle": "Inspirada na biografia e em livros sobre a Apple",
          "simple": "Uma crítica dura e simples: o que dá para tirar e o que ainda não está bom o bastante.",
          "steps": [
            "Comece pela experiência da pessoa, não pela tecnologia.",
            "Diga não para o que só ocupa espaço.",
            "Reduza os passos até a ação.",
            "Cuide até do que quase ninguém vê.",
            "Pergunte se você teria orgulho de mostrar."
          ],
          "when": "Última revisão antes de publicar.",
          "avoid": "Cortar informação que o cliente precisa, como preço, prazo e contato.",
          "tech": "Skill steve-jobs-design-review, do pacote ux-design. Sem a skill, o pedido abaixo também funciona.",
          "ask": "Faça uma revisão exigente deste site: o que tirar, quantos passos até o contato e o que parece feito pela metade. Entregue três mudanças, da mais importante à menor.",
          "links": [
            {
              "label": "Ver a skill",
              "url": "https://github.com/wondelai/skills/tree/main/steve-jobs-design-review"
            }
          ]
        }
      ]
    },
    {
      "id": "cenas-3d",
      "num": "28",
      "short": "Cenas 3D",
      "title": "Cenas 3D: as palavras que deixam a cena realista",
      "pages": "conteúdo novo",
      "count": "14",
      "desc": "Pedir “deixa realista” não resolve: diga o nome de cada efeito. As doze primeiras fichas seguem a ordem do vídeo e as duas últimas são do Ref. Peça um por vez e ajuste antes do próximo.",
      "origin": {
        "fields": [
          [
            "Vídeo",
            "Reel de marcos.kalango: um rali na neve em three.js, feito com o Claude em doze pedidos."
          ],
          [
            "Como escrevi",
            "Nomes e exemplos do vídeo; explicações, cuidados e pedidos são do Ref."
          ]
        ],
        "links": [
          {
            "label": "Vídeo",
            "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
          },
          {
            "label": "three.js",
            "url": "https://threejs.org/"
          },
          {
            "label": "HDRIs gratuitos (Poly Haven)",
            "url": "https://polyhaven.com/hdris"
          }
        ]
      },
      "first": [
        {
          "type": "table",
          "title": "A ordem que funciona",
          "headers": [
            "Etapa",
            "Peça"
          ],
          "rows": [
            [
              "1. Base",
              "Cena simples com o objeto, o chão e a câmera"
            ],
            [
              "2. Superfícies",
              "Ruído, normais, rugosidade"
            ],
            [
              "3. Luz",
              "Oclusão, céu HDRI, sombras, reflexo, dispersão"
            ],
            [
              "4. Vida",
              "Partículas, facho de luz, desfoque"
            ],
            [
              "5. Acabamento",
              "Correção de cor e otimização"
            ]
          ]
        }
      ],
      "cards": [
        {
          "num": "01",
          "difficulty": "Média",
          "title": "Ruído procedural",
          "subtitle": "Procedural noise",
          "simple": "Variações criadas por fórmula. Uma superfície lisa como papel ganha cara de neve, terra ou pedra.",
          "steps": [
            "Sorteie pequenas alturas e manchas por fórmula.",
            "Misture um ruído grande com um fino.",
            "Ajuste a força até parecer natural."
          ],
          "when": "Chão, neve, areia, parede, água.",
          "avoid": "Padrão repetido que dá para perceber.",
          "tech": "Simplex ou Perlin no shader ou na geometria.",
          "ask": "Na cena em three.js, troque a superfície lisa de [chão] por uma com ruído procedural em duas escalas, sem repetição visível.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
            },
            {
              "label": "three.js",
              "url": "https://threejs.org/"
            }
          ]
        },
        {
          "num": "02",
          "difficulty": "Média",
          "title": "Mapa de normais",
          "subtitle": "Normal map",
          "simple": "Simula relevo na luz sem aumentar o peso do modelo: a marca do pneu parece afundada.",
          "steps": [
            "Gere ou desenhe o mapa de relevo.",
            "Aplique no material.",
            "Confira com a luz vindo de lado."
          ],
          "when": "Marcas, tecido, tijolo, textura de produto.",
          "avoid": "Relevo exagerado, com cara de plástico amassado.",
          "tech": "normalMap e normalScale em MeshStandardMaterial.",
          "ask": "Adicione mapa de normais em [objeto] para criar [marcas ou textura] sem aumentar os polígonos.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
            },
            {
              "label": "three.js",
              "url": "https://threejs.org/"
            }
          ]
        },
        {
          "num": "03",
          "difficulty": "Média",
          "title": "Mapa de rugosidade",
          "subtitle": "Roughness map",
          "simple": "Define onde brilha e onde é fosco: o gelo reflete, a borracha não.",
          "steps": [
            "Separe os materiais por parte.",
            "Clareie o que é fosco e escureça o que brilha.",
            "Teste girando a luz."
          ],
          "when": "Sempre que há metal, vidro, gelo, couro ou borracha juntos.",
          "avoid": "Tudo com o mesmo brilho.",
          "tech": "roughness e roughnessMap; metalness só em metal.",
          "ask": "Revise os materiais da cena: diga o que deve brilhar e o que é fosco e aplique mapas de rugosidade em cada um.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
            },
            {
              "label": "three.js",
              "url": "https://threejs.org/"
            }
          ]
        },
        {
          "num": "04",
          "difficulty": "Média",
          "title": "Oclusão de ambiente",
          "subtitle": "Ambient occlusion",
          "simple": "Escurece os cantos e o que está encostado. O objeto para de flutuar.",
          "steps": [
            "Ligue a oclusão na cena.",
            "Ajuste o raio para o tamanho dos objetos.",
            "Mantenha discreta."
          ],
          "when": "Produto apoiado, árvores, interiores.",
          "avoid": "Manchas pretas em volta de tudo.",
          "tech": "SSAO ou GTAO no pós-processamento, ou sombra pintada no mapa.",
          "ask": "Adicione oclusão de ambiente sutil para assentar os objetos no chão, com versão mais leve no celular.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
            },
            {
              "label": "three.js",
              "url": "https://threejs.org/"
            }
          ]
        },
        {
          "num": "05",
          "difficulty": "Baixa",
          "title": "Céu HDRI",
          "subtitle": "HDRI sky",
          "simple": "Uma foto de 360 graus vira o céu e a iluminação: o dia muda para fim de tarde.",
          "steps": [
            "Escolha o horário e o clima.",
            "Carregue o HDRI como ambiente.",
            "Ajuste exposição."
          ],
          "when": "Quase toda cena. É o ganho maior com menos trabalho.",
          "avoid": "Arquivo enorme. Use 1k ou 2k.",
          "tech": "RGBELoader com scene.environment. Há HDRIs livres no Poly Haven.",
          "ask": "Use um HDRI de [fim de tarde ou estúdio] como fundo e iluminação da cena, em resolução leve.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
            },
            {
              "label": "three.js",
              "url": "https://threejs.org/"
            }
          ]
        },
        {
          "num": "06",
          "difficulty": "Média",
          "title": "Sombras suaves",
          "subtitle": "Soft shadows",
          "simple": "Sombras longas com borda macia dão volume e hora do dia.",
          "steps": [
            "Escolha de onde vem o sol.",
            "Ligue sombras só no que aparece.",
            "Suavize a borda."
          ],
          "when": "Cenas com chão visível.",
          "avoid": "Sombra em todos os objetos, que trava o celular.",
          "tech": "PCFSoftShadowMap e área de sombra justa.",
          "ask": "Adicione sombras suaves vindas de [direção], só nos objetos principais, mantendo 60 quadros no computador.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
            },
            {
              "label": "three.js",
              "url": "https://threejs.org/"
            }
          ]
        },
        {
          "num": "07",
          "difficulty": "Média",
          "title": "Reflexo planar",
          "subtitle": "Planar reflection",
          "simple": "Uma superfície plana vira espelho: lago, piso polido, vitrine.",
          "steps": [
            "Escolha uma única superfície.",
            "Reflita em resolução menor.",
            "Misture com ruído para não ficar perfeito."
          ],
          "when": "Lançamento de produto, água, piso de estúdio.",
          "avoid": "Vários espelhos na mesma cena.",
          "tech": "Reflector do three.js.",
          "ask": "Faça o [piso ou lago] refletir a cena de forma suave, em meia resolução.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
            },
            {
              "label": "three.js",
              "url": "https://threejs.org/"
            }
          ]
        },
        {
          "num": "08",
          "difficulty": "Alta",
          "title": "Dispersão de luz no material",
          "subtitle": "Subsurface scattering",
          "simple": "A luz entra um pouco no material e acende por dentro: neve, pele, cera, folha.",
          "steps": [
            "Aplique só no material translúcido.",
            "Coloque a luz atrás.",
            "Deixe sutil."
          ],
          "when": "Neve, vela, comida, pele, plantas.",
          "avoid": "Objeto parecendo que brilha sozinho.",
          "tech": "Shader próprio ou transmission e thickness em MeshPhysicalMaterial.",
          "ask": "Dê a [material] a aparência de luz atravessando as bordas, de forma sutil.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
            },
            {
              "label": "three.js",
              "url": "https://threejs.org/"
            }
          ]
        },
        {
          "num": "09",
          "difficulty": "Média",
          "title": "Partículas",
          "subtitle": "Particles",
          "simple": "Muitos pontos pequenos em movimento: neve voando, poeira, faíscas, vapor.",
          "steps": [
            "Diga de onde nascem e para onde vão.",
            "Limite a quantidade.",
            "Faça sumirem aos poucos."
          ],
          "when": "Para mostrar movimento e clima.",
          "avoid": "Chuva de pontos cobrindo o produto.",
          "tech": "Points ou InstancedMesh.",
          "ask": "Adicione partículas de [neve ou poeira] saindo de [origem], com metade da quantidade no celular.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
            },
            {
              "label": "three.js",
              "url": "https://threejs.org/"
            }
          ]
        },
        {
          "num": "10",
          "difficulty": "Alta",
          "title": "Luz volumétrica",
          "subtitle": "Volumetric light",
          "simple": "O facho de luz fica visível no ar, como farol na neblina.",
          "steps": [
            "Escolha uma luz principal.",
            "Crie o facho com pouca opacidade.",
            "Combine com neblina leve."
          ],
          "when": "Farol, palco, janela, cena noturna.",
          "avoid": "Fachos em toda parte.",
          "tech": "Cone com shader aditivo ou pós-processamento.",
          "ask": "Crie um facho de luz visível saindo de [fonte], discreto, com neblina leve.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
            },
            {
              "label": "three.js",
              "url": "https://threejs.org/"
            }
          ]
        },
        {
          "num": "11",
          "difficulty": "Média",
          "title": "Desfoque de movimento",
          "subtitle": "Motion blur",
          "simple": "Borra o que passa rápido. Sem isso, a velocidade não convence.",
          "steps": [
            "Borre o cenário, não o objeto principal.",
            "Aumente junto com a velocidade.",
            "Desligue com movimento reduzido."
          ],
          "when": "Carro, esporte, transições de câmera.",
          "avoid": "Borrar texto ou botões.",
          "tech": "Pós-processamento, ou abertura do campo de visão da câmera.",
          "ask": "Ligue um desfoque de movimento leve no cenário quando a velocidade aumentar, com o objeto principal nítido.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
            },
            {
              "label": "three.js",
              "url": "https://threejs.org/"
            }
          ]
        },
        {
          "num": "12",
          "difficulty": "Baixa",
          "title": "Correção de cor",
          "subtitle": "Color grading",
          "simple": "O último passo: cores, contraste e vinheta iguais dão cara de filme.",
          "steps": [
            "Escolha uma referência de filme ou foto.",
            "Ajuste tom, contraste e saturação.",
            "Compare ligado e desligado."
          ],
          "when": "Sempre, no fim.",
          "avoid": "Filtro forte que muda a cor da marca ou do produto.",
          "tech": "Tone mapping ACES e um passe de cor.",
          "ask": "Faça a correção de cor da cena com o clima de [referência], sem alterar as cores da marca.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
            },
            {
              "label": "three.js",
              "url": "https://threejs.org/"
            }
          ]
        },
        {
          "num": "13",
          "difficulty": "Baixa",
          "title": "Câmera e informações na tela",
          "subtitle": "O que dá ritmo à cena",
          "simple": "A câmera acompanha o objeto e uma camada simples mostra o nome de cada coisa.",
          "steps": [
            "Defina o ângulo principal e um ou dois secundários.",
            "Mova a câmera com suavidade.",
            "Escreva o texto em HTML por cima, com bom contraste."
          ],
          "when": "Jogo, passeio de produto e história rolando a página.",
          "avoid": "Câmera girando sem a pessoa pedir.",
          "tech": "PerspectiveCamera com interpolação; HTML sobre o canvas.",
          "ask": "Faça a câmera seguir [objeto] com suavidade e mostre um painel simples em HTML com [informações].",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
            },
            {
              "label": "three.js",
              "url": "https://threejs.org/"
            }
          ]
        },
        {
          "num": "14",
          "difficulty": "Média",
          "title": "3D leve no site",
          "subtitle": "Antes de publicar",
          "simple": "A cena bonita precisa abrir rápido e funcionar em celular comum.",
          "steps": [
            "Comprima os modelos e as imagens.",
            "Carregue o 3D depois do texto.",
            "Pause fora da tela.",
            "Mostre uma imagem parada quando não houver WebGL."
          ],
          "when": "Toda cena 3D que vai para um site.",
          "avoid": "Tela branca de carregamento na primeira dobra.",
          "tech": "glTF com Draco ou Meshopt, texturas KTX2 e IntersectionObserver.",
          "ask": "Otimize esta cena three.js para site: compressão, carregamento depois do texto, pausa fora da tela, imagem de reserva e versão leve no celular. Meça antes e depois.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/Dhc1xVjyRaA/"
            },
            {
              "label": "three.js",
              "url": "https://threejs.org/"
            }
          ]
        }
      ],
      "blocks": [
        {
          "type": "prompt",
          "label": "Pedido para começar",
          "text": "Crie uma cena 3D em three.js de [o que é], para [onde vai ser usada]. Comece simples: objeto principal, chão, câmera e uma luz. Vou pedir os efeitos um de cada vez; depois de cada um, mostre a cena e espere eu aprovar. Precisa funcionar no celular."
        }
      ]
    },
    {
      "id": "paineis",
      "num": "29",
      "short": "Painéis",
      "title": "Painéis (dashboard) que mostram a coisa, não só a tabela",
      "pages": "conteúdo novo",
      "count": "8",
      "desc": "Um painel chato de transporte refeito para mostrar o próprio caminhão e a carga. Oito mecânicas do vídeo para usar em qualquer sistema.",
      "origin": {
        "fields": [
          [
            "Vídeo",
            "Reel de pierredelcourr: redesenho de um painel de cargas (Haulr)."
          ],
          [
            "Como escrevi",
            "Observei a tela quadro a quadro. Explicações e pedidos são do Ref; os desenhos não são cópia da tela."
          ]
        ],
        "links": [
          {
            "label": "Vídeo",
            "url": "https://www.instagram.com/reel/DhcaDCmzXqz/"
          }
        ]
      },
      "first": [
        {
          "type": "table",
          "title": "A receita do redesenho",
          "headers": [
            "Antes",
            "Depois"
          ],
          "rows": [
            [
              "Tabela de medidas",
              "O objeto desenhado com o conteúdo dentro"
            ],
            [
              "Porcentagem solta",
              "Área livre apontada no próprio desenho"
            ],
            [
              "Várias telas",
              "Lista de um lado, detalhe no centro, mapa do outro"
            ],
            [
              "Muitas cores",
              "Cinza, preto e uma cor só para o que importa"
            ]
          ]
        }
      ],
      "cards": [
        {
          "num": "01",
          "difficulty": "Média",
          "title": "O objeto no centro do painel",
          "subtitle": "Mostrar a coisa, não só a tabela",
          "simple": "O painel do vídeo trocou linhas de tabela pelo próprio caminhão, com a carga visível dentro.",
          "steps": [
            "Descubra qual é o objeto principal do negócio.",
            "Coloque o desenho ou a foto dele no centro.",
            "Ligue os números às partes do objeto."
          ],
          "when": "Frota, estoque, obra, leitos, mesas, salas.",
          "avoid": "Ilustração bonita que não muda com os dados.",
          "tech": "SVG ou imagem com camadas controladas pelos dados.",
          "ask": "Redesenhe este painel colocando [objeto] no centro, com os dados desenhados sobre ele. Cada número precisa vir dos dados reais.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhcaDCmzXqz/"
            }
          ]
        },
        {
          "num": "02",
          "difficulty": "Média",
          "title": "Espaço livre marcado no lugar",
          "subtitle": "17% livre, ali mesmo",
          "simple": "Em vez de só dizer a porcentagem, o painel aponta onde está o espaço vazio.",
          "steps": [
            "Calcule o que está ocupado.",
            "Desenhe a área livre com linhas e seta.",
            "Escreva a porcentagem dentro."
          ],
          "when": "Capacidade, agenda, armazenamento, ocupação.",
          "avoid": "Marcação que não bate com o número.",
          "tech": "Retângulo tracejado posicionado pelo cálculo.",
          "ask": "Mostre sobre [desenho] a área livre, com linhas tracejadas, seta e a porcentagem, atualizando com os dados.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhcaDCmzXqz/"
            }
          ]
        },
        {
          "num": "03",
          "difficulty": "Média",
          "title": "Lista lateral com miniaturas",
          "subtitle": "Escolher e ver ao lado",
          "simple": "Uma coluna com cada item, imagem pequena e medidas. O escolhido ganha borda e troca o centro.",
          "steps": [
            "Mostre imagem, nome e dois dados.",
            "Destaque o selecionado.",
            "Troque o painel sem mudar de página."
          ],
          "when": "Vários itens do mesmo tipo.",
          "avoid": "Miniaturas iguais, sem diferença entre si.",
          "tech": "Lista com botões e aria-current.",
          "ask": "Crie uma lista lateral de [itens] com miniatura e dois dados; ao escolher, o centro mostra o detalhe. Funcione também no teclado.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhcaDCmzXqz/"
            }
          ]
        },
        {
          "num": "04",
          "difficulty": "Média",
          "title": "Barra de ocupação com marcador",
          "subtitle": "De 0% a 100%",
          "simple": "Uma linha fina com um ponto e o número grande ao lado diz o quanto falta.",
          "steps": [
            "Use uma cor de destaque só no preenchido.",
            "Coloque o número grande.",
            "Marque o limite, se houver."
          ],
          "when": "Meta, lotação, progresso.",
          "avoid": "Várias barras coloridas competindo.",
          "tech": "meter nativo estilizado ou SVG.",
          "ask": "Adicione uma barra de ocupação de [valor] com número grande e aviso quando passar de [limite].",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhcaDCmzXqz/"
            }
          ]
        },
        {
          "num": "05",
          "difficulty": "Média",
          "title": "Divisão por setor em blocos",
          "subtitle": "Seção 1 e seção 2",
          "simple": "Cada parte mostra blocos preenchidos, peso e porcentagem. A que pede atenção fica colorida.",
          "steps": [
            "Divida o todo em partes reais.",
            "Desenhe blocos cheios e vazios.",
            "Pinte só a parte que precisa de ação."
          ],
          "when": "Caminhão, prateleiras, turnos, equipes.",
          "avoid": "Cor sem texto explicando.",
          "tech": "Grid de spans calculado pelos dados.",
          "ask": "Mostre a distribuição de [recurso] por [setores] em blocos segmentados, destacando o que está fora do ideal e explicando em texto.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhcaDCmzXqz/"
            }
          ]
        },
        {
          "num": "06",
          "difficulty": "Média",
          "title": "Mapa ao vivo com linha do tempo",
          "subtitle": "Onde está e a que horas",
          "simple": "Um cartão escuro com rota, ponto atual, estado online e uma régua das horas do dia.",
          "steps": [
            "Mostre a rota e a posição.",
            "Diga quando foi a última atualização.",
            "Permita voltar no tempo pela régua."
          ],
          "when": "Entregas, atendimento em domicílio, equipes externas.",
          "avoid": "Dizer ao vivo com posição antiga. Localização de pessoas exige aviso e base legal.",
          "tech": "Leaflet ou MapLibre.",
          "ask": "Crie um cartão de acompanhamento com mapa, rota, horário da última atualização e linha do tempo do dia.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhcaDCmzXqz/"
            }
          ]
        },
        {
          "num": "07",
          "difficulty": "Média",
          "title": "Itens adicionados com quantidade",
          "subtitle": "Imagem, medida e vezes",
          "simple": "A lista do que foi incluído usa foto do item, medidas e um selo com a quantidade.",
          "steps": [
            "Uma linha por tipo de item.",
            "Imagem pequena reconhecível.",
            "Botão para adicionar no topo."
          ],
          "when": "Carga, pedido, orçamento, kit.",
          "avoid": "Quantidade escondida no meio do texto.",
          "tech": "Lista com botão de adicionar e remover.",
          "ask": "Monte a lista de itens adicionados a [pedido] com imagem, medidas, quantidade e adicionar ou remover.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhcaDCmzXqz/"
            }
          ]
        },
        {
          "num": "08",
          "difficulty": "Média",
          "title": "Abas que trocam a lente",
          "subtitle": "Carga, eixo, refrigeração",
          "simple": "Abaixo do desenho, abas mostram outros aspectos do mesmo objeto.",
          "steps": [
            "Escolha de três a cinco assuntos.",
            "Mantenha o desenho e troque as marcações.",
            "Deixe clara a aba ativa."
          ],
          "when": "Um mesmo item com muitos dados.",
          "avoid": "Abas que escondem um alerta importante.",
          "tech": "role=tablist e painéis.",
          "ask": "Adicione abas sob [desenho] que mostram [assuntos] no mesmo objeto, sem trocar de página.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhcaDCmzXqz/"
            }
          ]
        }
      ],
      "blocks": [
        {
          "type": "prompt",
          "label": "Pedido completo",
          "text": "Redesenhe o painel de [sistema]. O centro é [objeto principal] desenhado, com os dados sobre ele e a área livre marcada. À esquerda, lista com miniaturas; à direita, [mapa ou contato] e itens adicionados com quantidade. Embaixo, divisão por setor e abas. Fundo claro, tons neutros e uma cor de destaque. Trate estados vazio, carregando e erro, e adapte para celular. Use só dados reais ou marcados como exemplo."
        }
      ]
    },
    {
      "id": "rapidez",
      "num": "30",
      "short": "Rapidez",
      "title": "9 regras para o site parecer mais rápido",
      "pages": "conteúdo novo",
      "count": "9",
      "desc": "Pequenas animações e respostas que fazem a espera parecer menor. Cada ficha tem o pedido pronto. A regra do Ref: usar em todo projeto o que couber nele.",
      "origin": {
        "fields": [
          [
            "Vídeo",
            "Reel de jorgedaweb: 9 regras para qualquer app parecer mais rápido."
          ],
          [
            "Como escrevi",
            "Nomes e exemplos do vídeo, vistos quadro a quadro; explicações, cuidados e pedidos são do Ref."
          ]
        ],
        "links": [
          {
            "label": "Vídeo",
            "url": "https://www.instagram.com/reel/DhgnWqSsdqw/"
          },
          {
            "label": "Leis de UX (lawsofux.com)",
            "url": "https://lawsofux.com/"
          }
        ]
      },
      "first": [
        {
          "type": "prompt",
          "label": "Pedido obrigatório: cole em todo projeto",
          "text": "Aplique neste projeto as regras de rapidez percebida que couberem: formulários que aceitam qualquer formato e validam no campo; botão que reage em até 100 ms e confirma; tela esqueleto no que carrega; etapas reais nas esperas longas; progresso com prazo; opções secundárias em Mais; interface otimista só no que dá para desfazer; opção mais comum já marcada, nunca paga. Respeite movimento reduzido. No fim, diga quais aplicou e quais não couberam, e por quê."
        }
      ],
      "cards": [
        {
          "num": "01",
          "difficulty": "Baixa",
          "title": "Aceitar o que a pessoa digita",
          "subtitle": "Lei de Postel",
          "simple": "A pessoa digita o telefone do jeito dela e o site arruma sozinho, sem bronca de formato.",
          "steps": [
            "Aceite com ou sem espaço, parêntese e traço.",
            "Formate enquanto a pessoa digita.",
            "Só avise erro se faltar informação de verdade."
          ],
          "when": "Telefone, CPF, CEP, data, valor.",
          "avoid": "Máscara que apaga o que foi colado ou não deixa corrigir.",
          "tech": "inputmode, autocomplete e limpeza do valor no código.",
          "ask": "Nos formulários, aceite [telefone, CEP] em qualquer formato, formate sozinho, abra o teclado certo no celular e não apague o que a pessoa colou.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhgnWqSsdqw/"
            },
            {
              "label": "Leis de UX (lawsofux.com)",
              "url": "https://lawsofux.com/"
            }
          ]
        },
        {
          "num": "02",
          "difficulty": "Média",
          "title": "Mostrar o trabalho sendo feito",
          "subtitle": "Ilusão do trabalho",
          "simple": "Em vez de só girar uma rodinha, a tela conta o que está fazendo: 21 de 40 companhias.",
          "steps": [
            "Liste as etapas reais.",
            "Marque cada uma quando terminar.",
            "Mostre o resultado assim que der."
          ],
          "when": "Busca, cálculo, análise, geração com IA.",
          "avoid": "Inventar etapas ou atrasar de propósito para parecer trabalhoso.",
          "tech": "Lista atualizada pelo andamento real, com aria-live.",
          "ask": "Enquanto [a busca] carrega, mostre as etapas reais com marcação de concluído. Não invente etapa nem atraso.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhgnWqSsdqw/"
            },
            {
              "label": "Leis de UX (lawsofux.com)",
              "url": "https://lawsofux.com/"
            }
          ]
        },
        {
          "num": "03",
          "difficulty": "Baixa",
          "title": "Validação na hora",
          "subtitle": "O erro aparece no campo",
          "simple": "O aviso surge ao sair do campo, diz o que faltou e o campo certo ganha um visto.",
          "steps": [
            "Confira ao sair do campo, não a cada tecla.",
            "Escreva o que corrigir: faltou o ponto.",
            "Tire o erro assim que for corrigido."
          ],
          "when": "Todo formulário.",
          "avoid": "Vermelho antes de a pessoa terminar de digitar.",
          "tech": "blur, aria-invalid e aria-describedby.",
          "ask": "Valide cada campo do formulário ao sair dele, com mensagem que diz como corrigir e visto quando estiver certo.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhgnWqSsdqw/"
            },
            {
              "label": "Leis de UX (lawsofux.com)",
              "url": "https://lawsofux.com/"
            }
          ]
        },
        {
          "num": "04",
          "difficulty": "Média",
          "title": "Mostrar aos poucos",
          "subtitle": "Revelação progressiva",
          "simple": "Ficam à vista as opções mais usadas e o resto entra em um botão Mais.",
          "steps": [
            "Escolha de três a cinco ações principais.",
            "Guarde o resto em Mais.",
            "Abra sem trocar de página."
          ],
          "when": "Menus, compartilhar, filtros, planos com muitos detalhes.",
          "avoid": "Esconder preço, condição ou o botão principal.",
          "tech": "details ou botão com aria-expanded.",
          "ask": "Deixe visíveis só as [três] ações mais usadas e coloque as outras em um botão Mais, acessível pelo teclado.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhgnWqSsdqw/"
            },
            {
              "label": "Leis de UX (lawsofux.com)",
              "url": "https://lawsofux.com/"
            }
          ]
        },
        {
          "num": "05",
          "difficulty": "Baixa",
          "title": "Tela esqueleto",
          "subtitle": "O formato antes do conteúdo",
          "simple": "Blocos cinza no lugar das fotos e textos mostram que já está chegando, sem tela branca.",
          "steps": [
            "Desenhe blocos do mesmo tamanho do conteúdo.",
            "Brilho suave, só enquanto carrega.",
            "Troque sem a página pular."
          ],
          "when": "Listas, galerias, painéis, o que vem do servidor.",
          "avoid": "Esqueleto em conteúdo que abre na hora.",
          "tech": "CSS com aspect-ratio; pare o brilho com movimento reduzido.",
          "ask": "Enquanto [a lista] carrega, mostre uma tela esqueleto com o mesmo formato do conteúdo, sem pulo na troca, com estados de vazio e erro.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhgnWqSsdqw/"
            },
            {
              "label": "Leis de UX (lawsofux.com)",
              "url": "https://lawsofux.com/"
            }
          ]
        },
        {
          "num": "06",
          "difficulty": "Alta",
          "title": "Interface otimista",
          "subtitle": "Aparece antes da confirmação",
          "simple": "A mensagem enviada entra na conversa na hora; o envio termina por trás.",
          "steps": [
            "Mostre o resultado imediatamente.",
            "Envie em segundo plano.",
            "Se falhar, desfaça, avise e ofereça tentar de novo."
          ],
          "when": "Curtir, salvar, favoritar, enviar mensagem.",
          "avoid": "Pagamento, exclusão e tudo que não dá para desfazer.",
          "tech": "Atualizar o estado, chamar o servidor e reverter no erro.",
          "ask": "Faça [curtir e salvar] aparecerem na hora, com envio em segundo plano; se falhar, desfaça e mostre Tentar de novo. Não use em pagamento.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhgnWqSsdqw/"
            },
            {
              "label": "Leis de UX (lawsofux.com)",
              "url": "https://lawsofux.com/"
            }
          ]
        },
        {
          "num": "07",
          "difficulty": "Baixa",
          "title": "Resposta em 0,1 segundo",
          "subtitle": "O botão reage ao toque",
          "simple": "O botão muda na hora para Salvando. O resultado pode demorar, a resposta não.",
          "steps": [
            "Afunde o botão no toque.",
            "Troque o texto para a ação em curso.",
            "Termine com Salvo e um visto."
          ],
          "when": "Todo botão do site.",
          "avoid": "Botão que parece não ter funcionado e é clicado duas vezes.",
          "tech": ":active, estado desativado e aria-live.",
          "ask": "Todo botão deve reagir em até 100 ms, mostrar o que está fazendo, impedir clique duplo e confirmar quando terminar.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhgnWqSsdqw/"
            },
            {
              "label": "Leis de UX (lawsofux.com)",
              "url": "https://lawsofux.com/"
            }
          ]
        },
        {
          "num": "08",
          "difficulty": "Baixa",
          "title": "Opção já marcada",
          "subtitle": "Efeito do padrão",
          "simple": "A escolha mais comum já vem selecionada, e a pessoa só confirma.",
          "steps": [
            "Descubra a escolha mais comum de verdade.",
            "Deixe marcada e fácil de trocar.",
            "Escreva Mais escolhido só se for verdade."
          ],
          "when": "Entrega, forma de contato, plano, quantidade.",
          "avoid": "Marcar algo pago, assinatura ou autorização de marketing por conta da pessoa.",
          "tech": "radio com checked no HTML.",
          "ask": "Em [a escolha], deixe marcada a opção mais comum, sem custo extra, fácil de trocar. Não marque aceite nem adicional pago.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhgnWqSsdqw/"
            },
            {
              "label": "Leis de UX (lawsofux.com)",
              "url": "https://lawsofux.com/"
            }
          ]
        },
        {
          "num": "09",
          "difficulty": "Média",
          "title": "Espera com prazo",
          "subtitle": "Quanto falta",
          "simple": "Barra de progresso com o tempo restante, no lugar de Exportando sem fim.",
          "steps": [
            "Calcule pelo andamento real.",
            "Mostre a barra e o que falta.",
            "Permita cancelar se for demorado."
          ],
          "when": "Envio de arquivo, exportação, processamento.",
          "avoid": "Barra que chega a 99% e fica parada.",
          "tech": "progress nativo ou barra com aria-valuenow.",
          "ask": "Na [exportação], mostre barra de progresso real com tempo estimado e opção de cancelar.",
          "links": [
            {
              "label": "Vídeo",
              "url": "https://www.instagram.com/reel/DhgnWqSsdqw/"
            },
            {
              "label": "Leis de UX (lawsofux.com)",
              "url": "https://lawsofux.com/"
            }
          ]
        }
      ],
      "blocks": []
    }
  ]
};

// Mapa exato das 108 imagens extraídas do PDF (1:1 com a ordem das páginas)
const IMG_BASE = "assets/ref-img/";
const CARD_IMAGES = {
  servicos: ["img-001.webp","img-002.webp","img-003.webp","img-004.webp","img-005.webp","img-006.webp","img-007.webp"],
  portfolio: ["img-008.webp","img-009.webp","img-010.webp","img-011.webp","img-012.webp","img-013.webp","img-014.webp"],
  "como-funciona": ["img-015.webp","img-016.webp","img-017.webp","img-018.webp","img-019.webp","img-020.webp","img-021.webp"],
  hero: ["img-022.webp","img-023.webp","img-024.webp","img-025.webp","img-026.webp"],
  footer: ["img-027.webp","img-028.webp","img-029.webp","img-030.webp","img-031.webp","img-032.webp","img-033.webp","img-034.webp"],
  imagem: ["img-035.webp","img-036.webp","img-037.webp","img-038.webp","img-039.webp","img-040.webp","img-041.webp"],
  scroll: ["img-042.webp","img-043.webp","img-044.webp","img-045.webp","img-046.webp","img-047.webp","img-048.webp"],
  transicoes: ["img-049.webp","img-050.webp","img-051.webp","img-052.webp","img-053.webp","img-054.webp","img-055.webp"],
  texto: [
    "img-056.webp","img-057.webp","img-058.webp","img-059.webp","img-060.webp","img-061.webp",
    "img-062.webp","img-063.webp","img-064.webp","img-065.webp","img-066.webp","img-067.webp",
    "img-068.webp","img-069.webp","img-070.webp","img-071.webp","img-072.webp","img-073.webp"
  ],
  microinteracoes: [
    "img-074.webp","img-075.webp","img-076.webp","img-077.webp","img-078.webp",
    "img-079.webp","img-080.webp","img-081.webp","img-082.webp","img-083.webp"
  ],
  efeitos: [
    "img-084.webp","img-085.webp","img-086.webp","img-087.webp","img-088.webp",
    "img-089.webp","img-090.webp","img-091.webp","img-092.webp","img-093.webp"
  ],
  bibliotecas: [
    "img-094.webp","img-095.webp","img-096.webp","img-097.webp","img-098.webp",
    "img-099.webp","img-100.webp","img-101.webp","img-102.webp","img-103.webp"
  ]
};

const SKILL_IMAGES = {
  "Figma MCP": "img-104.webp",
  "hairline": "img-105.webp",
  "emilkowalski/skills": "img-106.webp",
  "Playwright CLI": "img-107.webp",
  "Antialgorithm": "previews/skill-antialgorithm.webp",
  "Hallmark": "previews/skill-hallmark.webp",
  "unslop-anything": "previews/skill-unslop-anything.webp",
  "ui-ux-pro-max-skill": "previews/skill-ui-ux-pro-max-skill.webp",
  "AI Studio by Scrolltide": "previews/skill-ai-studio-by-scrolltide.webp",
  "gsap-skills": "previews/skill-gsap-skills.webp",
  "Transitions.dev (skill)": "previews/skill-transitions-dev-skill.webp",
  "Line Art Animation": "previews/skill-line-art-animation.webp",
  "Sprite Stacking": "previews/skill-sprite-stacking.webp",
  "Visualize": "previews/skill-visualize.webp",
  "Brag": "previews/skill-brag.webp",
  "HyperFrames": "previews/skill-hyperframes.webp",
  "video-shotcraft": "previews/skill-video-shotcraft.webp",
  "Remotion": "previews/skill-remotion.webp",
  "astra-animation": "previews/skill-astra-animation.webp",
  "Claude Animated Shorts": "previews/skill-claude-animated-shorts.webp",
  "FFmpeg Skill": "previews/skill-ffmpeg-skill.webp",
  "Whisper com FFmpeg 8.0": "previews/skill-whisper-com-ffmpeg-8-0.webp",
  "humanizer": "previews/skill-humanizer.webp",
  "diagram-design": "previews/skill-diagram-design.webp",
  "archify": "previews/skill-archify.webp",
  "Last 30 Days": "previews/skill-last-30-days.webp",
  "Claude SEO": "previews/skill-claude-seo.webp",
  "Instagram Agent Skill": "previews/skill-instagram-agent-skill.webp",
  "Agent Browser": "previews/skill-agent-browser.webp",
  "Orca": "previews/skill-orca.webp",
  "T3 Code (app)": "previews/skill-t3-code-app.webp",
  "Security Audit Skill da Cloudflare": "previews/skill-security-audit-skill-da-cloudflare.webp",
  "Claude BugHunter": "previews/skill-claude-bughunter.webp",
  "unslop": "previews/skill-unslop.webp",
  "dimensional-drawing": "previews/skill-dimensional-drawing.webp",
  "shadcn/ui": "previews/skill-shadcn-ui.webp",
  "canvas-ui": "previews/skill-canvas-ui.webp",
  "liquid-glass": "previews/skill-liquid-glass.webp",
  "looseleaf": "previews/skill-looseleaf.webp",
  "tegaki": "previews/skill-tegaki.webp",
  "ascii": "previews/skill-ascii.webp",
  "css-doodle": "previews/skill-css-doodle.webp",
  "spectral.js": "previews/skill-spectral-js.webp",
  "glsl-studies": "previews/skill-glsl-studies.webp",
  "maptoposter": "previews/skill-maptoposter.webp",
  "three.js": "previews/skill-three-js.webp",
  "pixelcore": "previews/skill-pixelcore.webp",
  "anatomy": "previews/skill-anatomy.webp"
};
const SITE_PREVIEW_IMAGES = {
  "awwwards.com": "assets/ref-img/previews/site-awwwards-com.webp",
  "mobbin.com": "assets/ref-img/previews/site-mobbin-com.webp",
  "21st.dev": "assets/ref-img/previews/site-21st-dev.webp",
  "aceternity.com": "assets/ref-img/previews/site-aceternity-com.webp",
  "outclass.design": "assets/ref-img/previews/site-outclass-design.webp",
  "affectui.com": "assets/ref-img/previews/site-affectui-com.webp",
  "horizonx.so": "assets/ref-img/previews/site-horizonx-so.webp",
  "libraries.dev": "assets/ref-img/previews/site-libraries-dev.webp",
  "uiarc.dev": "assets/ref-img/previews/site-uiarc-dev.webp",
  "kobra.systems": "assets/ref-img/previews/site-kobra-systems.webp",
  "bencho.dev": "assets/ref-img/previews/site-bencho-dev.webp",
  "boardui.com": "assets/ref-img/previews/site-boardui-com.webp",
  "beui.dev": "assets/ref-img/previews/site-beui-dev.webp",
  "transitions.dev": "assets/ref-img/previews/site-transitions-dev.webp",
  "evilcharts.com": "assets/ref-img/previews/site-evilcharts-com.webp",
  "extrafazant.nl": "assets/ref-img/previews/site-extrafazant-nl.webp",
  "icomat.co.uk": "assets/ref-img/previews/site-icomat-co-uk.webp",
  "mindmarket.com": "assets/ref-img/previews/site-mindmarket-com.webp",
  "estrela.studio": "assets/ref-img/previews/site-estrela-studio.webp",
  "segerman.dev": "assets/ref-img/previews/site-segerman-dev.webp",
  "coffee-tech.com": "assets/ref-img/previews/site-coffee-tech-com.webp",
  "dapper.agency": "assets/ref-img/previews/site-dapper-agency.webp"
};

const TOPIC_COVERS = {
  guia: { src: IMG_BASE + "cover-guia.webp", title: "Guia de uso e sistemas de layout", sub: "Capa editorial minimalista" },
  bibliotecas: { src: IMG_BASE + "cover-bibliotecas.webp", title: "Bibliotecas e componentes de UI", sub: "Capa editorial minimalista" },
  skills: { src: IMG_BASE + "cover-skills.webp", title: "Skills e ferramentas para IA", sub: "Capa editorial minimalista" }
};

const SITE_REFS = [
  { domain: "awwwards.com", title: "Awwwards", desc: "Referência visual de sites premiados em hero, scroll, transições e tipografia.", url: "https://www.awwwards.com" },
  { domain: "mobbin.com", title: "Mobbin", desc: "Telas e fluxos reais de apps e sites conhecidos.", url: "https://mobbin.com" },
  { domain: "21st.dev", title: "21st.dev", desc: "Componentes React prontos para copiar.", url: "https://21st.dev" },
  { domain: "aceternity.com", title: "Aceternity UI", desc: "Componentes animados para hero, cartões e fundos.", url: "https://aceternity.com/" },
  { domain: "outclass.design", title: "Outclass Design", desc: "Gera telas de app com IA e leva camada por camada para o Figma.", url: "https://outclass.design" },
  { domain: "affectui.com", title: "affectUI", desc: "Componentes React para interfaces de agentes de IA.", url: "https://affectui.com" },
  { domain: "horizonx.so", title: "HorizonX", desc: "Biblioteca premium de UI e código com React, Tailwind, Figma e templates.", url: "https://horizonx.so/" },
  { domain: "libraries.dev", title: "Libraries.dev", desc: "Coleção de efeitos React para IA (Thinking Orbs, Border Beam, Metal FX).", url: "https://libraries.dev/" },
  { domain: "uiarc.dev", title: "Arc UI", desc: "Componentes animados com Holo Card e Customer Galaxy.", url: "https://uiarc.dev/" },
  { domain: "kobra.systems", title: "Kobra", desc: "Componentes de movimento para shadcn/ui (Color Palette e Color Picker).", url: "https://kobra.systems/" },
  { domain: "bencho.dev", title: "Bencho", desc: "Componentes React com microinterações e sons sintetizados.", url: "https://bencho.dev" },
  { domain: "boardui.com", title: "BoardUI", desc: "Componentes de dashboard distribuídos via shadcn.", url: "https://boardui.com" },
  { domain: "beui.dev", title: "beUI", desc: "72 componentes animados para React e React Native.", url: "https://beui.dev" },
  { domain: "transitions.dev", title: "Transitions.dev", desc: "18 transições CSS open source para copiar e colar.", url: "https://transitions.dev" },
  { domain: "evilcharts.com", title: "Evil Charts", desc: "49 gráficos animados sobre shadcn/ui e Recharts.", url: "https://evilcharts.com" },
  { domain: "extrafazant.nl", title: "Extrafazant", desc: "Referência de transição Blue scribble (Threads).", url: "https://extrafazant.nl" },
  { domain: "icomat.co.uk", title: "iCOMAT", desc: "Referência de transição Gradient sweep (Threads).", url: "https://icomat.co.uk" },
  { domain: "mindmarket.com", title: "MindMarket", desc: "Referência de transição Color stack (Threads).", url: "https://mindmarket.com" },
  { domain: "estrela.studio", title: "Estrela Studio", desc: "Referência de transição Diagonal wipe (Threads).", url: "https://estrela.studio" },
  { domain: "segerman.dev", title: "Segerman.dev", desc: "Referência de transição Bending images (Threads).", url: "https://segerman.dev" },
  { domain: "coffee-tech.com", title: "Coffee-Tech", desc: "Referência de transição Expanding box (Threads).", url: "https://coffee-tech.com" },
  { domain: "dapper.agency", title: "Dapper Agency", desc: "Referência de transição Logo cover (Threads).", url: "https://dapper.agency" }
];

// Links exatos extraídos do PDF (Reels, Threads, Sites e GitHub)
const TOPIC_LINKS = {
  servicos: [{ label: "Assistir Reel (kopp)", url: "https://www.instagram.com/reel/DhBz9QPIR6j/" }],
  portfolio: [{ label: "Assistir Reel (kopp)", url: "https://www.instagram.com/reel/Dg8fTaSIGv2/" }],
  "como-funciona": [{ label: "Assistir Reel (kopp)", url: "https://www.instagram.com/reel/Dg_NWeRo_3d/" }],
  hero: [{ label: "Assistir Reel (louyi.ux)", url: "https://www.instagram.com/reel/DdroLq5g5Bk/" }, { label: "Assistir Reel (kopp)", url: "https://www.instagram.com/reel/DhRSC2dJZCf/" }],
  footer: [{ label: "Assistir Reel (charles.unemployed)", url: "https://www.instagram.com/reel/DhI2iydxwXg/" }],
  imagem: [{ label: "Assistir Reel (kopp)", url: "https://www.instagram.com/reel/DhJeiJJoJuZ/" }],
  scroll: [{ label: "Assistir Reel (kopp)", url: "https://www.instagram.com/reel/DhL7SvEoPvj/" }],
  transicoes: [
    { label: "Ver post no Threads (kopp)", url: "https://www.threads.com/@kopp/post/DhFlhh-kiKh" },
    { label: "Details MCP", url: "https://details.so/mcp" }
  ],
  texto: [{ label: "Assistir Reel (talescavalcanti.ia)", url: "https://www.instagram.com/reel/Dg7_HmbRuLC/" }],
  microinteracoes: [{ label: "Assistir Reel (theecommguy)", url: "https://www.instagram.com/reel/Dg_YniKNg2k/" }],
  efeitos: [{ label: "Assistir Reel (talescavalcanti.ia)", url: "https://www.instagram.com/reel/DgXj5pJx6eU/" }],
  bibliotecas: [
    { label: "Assistir Reel (artofthepossible.ai)", url: "https://www.instagram.com/reel/DhHv0TxhNtx/" },
    { label: "Post Threads (aadarshhx8)", url: "https://www.threads.com/@aadarshhx8/post/DhNH6O1GBir" }
  ],
  skills: [
    { label: "Pirâmide de 40 skills (Threads)", url: "https://www.threads.com/@charliehills/post/DhK8W9hoHFp" },
    { label: "Reel de Skills & UI (Instagram)", url: "https://www.instagram.com/reel/DhNirg5qY40/" },
    { label: "Reel de plugins (nick_saraev)", url: "https://www.instagram.com/reel/DhQYMHcvjAz/" }
  ]
};

const TRANSITION_SITE_LINKS = {
  "Blue scribble (rabisco azul)": "https://extrafazant.nl",
  "Gradient sweep (varredura em degradê)": "https://icomat.co.uk",
  "Color stack (pilha de cores)": "https://mindmarket.com",
  "Diagonal wipe (cortina diagonal)": "https://estrela.studio",
  "Bending images (imagens que se curvam)": "https://segerman.dev",
  "Expanding box (caixa que expande)": "https://coffee-tech.com",
  "Logo cover (cobertura com logo)": "https://dapper.agency"
};

const LIBRARY_LINKS = {
  "affectUI": [{ label: "affectui.com", url: "https://affectui.com/" }],
  "HorizonX": [
    { label: "horizonx.so", url: "https://horizonx.so/" },
    { label: "NexusFlow Dashboard", url: "https://horizonx.so/explore/nexusflow-dashboard" }
  ],
  "Libraries.dev": [
    { label: "libraries.dev", url: "https://libraries.dev/" },
    { label: "Thinking Orbs", url: "https://libraries.dev/orbs" }
  ],
  "Bencho": [
    { label: "bencho.dev", url: "https://bencho.dev/" },
    { label: "GitHub", url: "https://github.com/cabralorenzo/bencho" }
  ],
  "BoardUI": [{ label: "boardui.com", url: "https://boardui.com/" }],
  "beUI": [{ label: "beui.dev", url: "https://beui.dev/" }],
  "Transitions.dev": [{ label: "transitions.dev", url: "https://transitions.dev/" }],
  "Arc UI": [{ label: "uiarc.dev", url: "https://uiarc.dev/" }],
  "Kobra": [{ label: "kobra.systems", url: "https://kobra.systems/" }],
  "Evil Charts": [
    { label: "evilcharts.com", url: "https://evilcharts.com/" },
    { label: "GitHub", url: "https://github.com/legions-developer/evilcharts" }
  ]
};

const SKILL_LINKS = {
  "Antialgorithm": [
    { label: "GitHub", url: "https://github.com/mankidev/antialgorithm" },
    { label: "Reel nocode.joshua", url: "https://www.instagram.com/reel/Dg7kVGohINU/" }
  ],
  "Hallmark": [
    { label: "GitHub", url: "https://github.com/nutlope/hallmark" },
    { label: "Post charliehills", url: "https://www.threads.com/@charliehills/post/DhK8W9hoHFp" }
  ],
  "unslop-anything": [
    { label: "GitHub", url: "https://github.com/erkamyaman/unslop-anything" },
    { label: "Post charliehills", url: "https://www.threads.com/@charliehills/post/DhK8W9hoHFp" }
  ],
  "ui-ux-pro-max-skill": [
    { label: "GitHub", url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill" },
    { label: "Post charliehills", url: "https://www.threads.com/@charliehills/post/DhK8W9hoHFp" }
  ],
  "AI Studio by Scrolltide": [
    { label: "GitHub", url: "https://github.com/scrolltide/ai-studio-skill" },
    { label: "Reel nocode.joshua", url: "https://www.instagram.com/reel/Dg7kVGohINU/" }
  ],
  "Figma MCP": [
    { label: "GitHub", url: "https://github.com/figma/mcp-server-guide" },
    { label: "Reel nateherkai", url: "https://www.instagram.com/reel/DgDaC_BjwGM/" }
  ],
  "hairline": [
    { label: "GitHub", url: "https://github.com/lucasmarkes/hairline" },
    { label: "Reel ox8erlin", url: "https://www.instagram.com/reel/DfjvhnotZjn/" }
  ],
  "gsap-skills": [
    { label: "GitHub", url: "https://github.com/greensock/gsap-skills" },
    { label: "Post charliehills", url: "https://www.threads.com/@charliehills/post/DhK8W9hoHFp" }
  ],
  "Transitions.dev (skill)": [
    { label: "GitHub", url: "https://github.com/Jakubantalik/transitions.dev" },
    { label: "transitions.dev", url: "https://transitions.dev/" },
    { label: "Reel artofthepossible.ai", url: "https://www.instagram.com/reel/DhHv0TxhNtx/" }
  ],
  "emilkowalski/skills": [
    { label: "GitHub", url: "https://github.com/emilkowalski/skills" },
    { label: "Reel nateherkai", url: "https://www.instagram.com/reel/DgDaC_BjwGM/" }
  ],
  "Line Art Animation": [
    { label: "GitHub", url: "https://github.com/JDhruv14/line-art-animation" },
    { label: "Reel wonx.ai", url: "https://www.instagram.com/reel/DgIrFJrhEIZ/" }
  ],
  "Sprite Stacking": [
    { label: "GitHub", url: "https://github.com/danielwh2/sprite-stacking" },
    { label: "Reel nocode.joshua", url: "https://www.instagram.com/reel/Dg7kVGohINU/" }
  ],
  "Visualize": [
    { label: "GitHub", url: "https://github.com/Aaryan1524/Visualize" },
    { label: "Reel nocode.joshua", url: "https://www.instagram.com/reel/Dg7kVGohINU/" }
  ],
  "Brag": [
    { label: "GitHub", url: "https://github.com/latent-spaces/brag" },
    { label: "SkillSelion", url: "https://skillselion.com/skills/latent-spaces/brag" },
    { label: "Reel itstundeanthony", url: "https://www.instagram.com/reel/DdWmIHTC322/" }
  ],
  "HyperFrames": [
    { label: "GitHub", url: "https://github.com/heygen-com/hyperframes" },
    { label: "Reel falandonerd", url: "https://www.instagram.com/reel/DgONdfoBTwz/" },
    { label: "Reel wonx.ai", url: "https://www.instagram.com/reel/DgIrFJrhEIZ/" }
  ],
  "video-shotcraft": [
    { label: "GitHub", url: "https://github.com/Vincentwei1021/video-shotcraft" },
    { label: "Post charliehills", url: "https://www.threads.com/@charliehills/post/DhK8W9hoHFp" }
  ],
  "Remotion": [
    { label: "Skills GitHub", url: "https://github.com/remotion-dev/skills" },
    { label: "Framework GitHub", url: "https://github.com/remotion-dev/remotion" },
    { label: "Reel falandonerd", url: "https://www.instagram.com/reel/DgONdfoBTwz/" }
  ],
  "astra-animation": [
    { label: "GitHub", url: "https://github.com/systoai-design/astra-animation" }
  ],
  "Claude Animated Shorts": [
    { label: "GitHub", url: "https://github.com/mromidev/claude-animated-shorts" },
    { label: "Alt GitHub", url: "https://github.com/fahniazz/claude-shorts-skills" },
    { label: "Reel nocode.joshua", url: "https://www.instagram.com/reel/Dg7kVGohINU/" },
    { label: "Reel wonx.ai", url: "https://www.instagram.com/reel/DgIrFJrhEIZ/" }
  ],
  "FFmpeg Skill": [
    { label: "GitHub", url: "https://github.com/kajisho5/ffmpeg-skill" },
    { label: "Reel lowcodepedro", url: "https://www.instagram.com/reel/Dg_K8CXIofL/" },
    { label: "Reel wonx.ai", url: "https://www.instagram.com/reel/DgIrFJrhEIZ/" }
  ],
  "Whisper com FFmpeg 8.0": [
    { label: "Whisper GitHub", url: "https://github.com/openai/whisper" },
    { label: "FFmpeg GitHub", url: "https://github.com/FFmpeg/FFmpeg" },
    { label: "Reel falandonerd", url: "https://www.instagram.com/reel/DgONdfoBTwz/" }
  ],
  "humanizer": [
    { label: "GitHub", url: "https://github.com/blader/humanizer" },
    { label: "Post charliehills", url: "https://www.threads.com/@charliehills/post/DhK8W9hoHFp" }
  ],
  "diagram-design": [
    { label: "GitHub", url: "https://github.com/cathrynlavery/diagram-design" },
    { label: "Post charliehills", url: "https://www.threads.com/@charliehills/post/DhK8W9hoHFp" }
  ],
  "archify": [
    { label: "GitHub", url: "https://github.com/tt-a1i/archify" },
    { label: "Post charliehills", url: "https://www.threads.com/@charliehills/post/DhK8W9hoHFp" }
  ],
  "Last 30 Days": [
    { label: "GitHub", url: "https://github.com/mvanhorn/last30days-skill" },
    { label: "Reel lowcodepedro", url: "https://www.instagram.com/reel/Dg_K8CXIofL/" }
  ],
  "Claude SEO": [
    { label: "GitHub", url: "https://github.com/AgriciDaniel/claude-seo" },
    { label: "Reel wonx.ai", url: "https://www.instagram.com/reel/DgIrFJrhEIZ/" }
  ],
  "Instagram Agent Skill": [
    { label: "GitHub", url: "https://github.com/Jakeschincariol/instagram-agent-skill" },
    { label: "Reel wonx.ai", url: "https://www.instagram.com/reel/DgIrFJrhEIZ/" }
  ],
  "Playwright CLI": [
    { label: "GitHub", url: "https://github.com/microsoft/playwright-cli" },
    { label: "Reel nateherkai", url: "https://www.instagram.com/reel/DgDaC_BjwGM/" }
  ],
  "Agent Browser": [
    { label: "GitHub", url: "https://github.com/vercel-labs/agent-browser" },
    { label: "Reel wonx.ai", url: "https://www.instagram.com/reel/DgIrFJrhEIZ/" }
  ],
  "Orca": [
    { label: "GitHub", url: "https://github.com/stablyai/orca" },
    { label: "Reel lowcodepedro", url: "https://www.instagram.com/reel/Dg_K8CXIofL/" }
  ],
  "T3 Code (app)": [
    { label: "GitHub", url: "https://github.com/pingdotgg/t3code" },
    { label: "Reel wonx.ai", url: "https://www.instagram.com/reel/DgIrFJrhEIZ/" }
  ],
  "Security Audit Skill da Cloudflare": [
    { label: "GitHub", url: "https://github.com/cloudflare/security-audit-skill" },
    { label: "Reel wonx.ai", url: "https://www.instagram.com/reel/DgIrFJrhEIZ/" }
  ],
  "Claude BugHunter": [
    { label: "GitHub", url: "https://github.com/elementalsouls/Claude-BugHunter" },
    { label: "Reel wonx.ai", url: "https://www.instagram.com/reel/DgIrFJrhEIZ/" }
  ],
  "unslop": [{"label":"GitHub","url":"https://github.com/heydamir/unslop"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}],
  "dimensional-drawing": [{"label":"GitHub","url":"https://github.com/enesozturk/dimensional-drawing"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}],
  "shadcn/ui": [{"label":"ui.shadcn.com","url":"https://ui.shadcn.com/"},{"label":"GitHub","url":"https://github.com/shadcn-ui/ui"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}],
  "canvas-ui": [{"label":"canvasui.dev","url":"https://canvasui.dev/"},{"label":"GitHub","url":"https://github.com/DavidHDev/canvas-ui"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}],
  "liquid-glass": [{"label":"Demo","url":"https://liquidglass.onemorethink.dev/"},{"label":"GitHub","url":"https://github.com/bilalgursen/liquid-glass"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}],
  "looseleaf": [{"label":"Site","url":"https://kevintngo.github.io/looseleaf/"},{"label":"GitHub","url":"https://github.com/kevintngo/looseleaf"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}],
  "tegaki": [{"label":"tegaki.ink","url":"https://tegaki.ink/"},{"label":"GitHub","url":"https://github.com/gkurt/tegaki"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}],
  "ascii": [{"label":"ascii.rest","url":"https://ascii.rest/"},{"label":"GitHub","url":"https://github.com/bas3line/ascii"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}],
  "css-doodle": [{"label":"css-doodle.com","url":"https://css-doodle.com/"},{"label":"GitHub","url":"https://github.com/css-doodle/css-doodle"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}],
  "spectral.js": [{"label":"spectraljs.com","url":"https://spectraljs.com/"},{"label":"GitHub","url":"https://github.com/rvanwijnen/spectral.js"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}],
  "glsl-studies": [{"label":"GitHub","url":"https://github.com/gokayfem/glsl-studies"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}],
  "maptoposter": [{"label":"GitHub","url":"https://github.com/originalankur/maptoposter"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}],
  "three.js": [{"label":"threejs.org","url":"https://threejs.org/"},{"label":"GitHub","url":"https://github.com/mrdoob/three.js"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}],
  "pixelcore": [{"label":"GitHub","url":"https://github.com/xikhar/pixelcore"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}],
  "anatomy": [{"label":"Site","url":"https://skills.wheresryan.sh/anatomy"},{"label":"GitHub","url":"https://github.com/wheresryan22/anatomy"},{"label":"Reel","url":"https://www.instagram.com/reel/DhNirg5qY40/","subtle":true}]
};

const TABLE_DOMAIN_URLS = {
  "outclass.design": "https://outclass.design/",
  "21st.dev": "https://21st.dev/",
  "aceternity.com": "https://aceternity.com/",
  "mobbin.com": "https://mobbin.com/",
  "awwwards.com": "https://www.awwwards.com/"
};

// Injeta imagens e links diretamente nos dados
DATA.topics.forEach(t => {
  if (TOPIC_LINKS[t.id]) {
    if (!t.origin) t.origin = { fields: [], links: TOPIC_LINKS[t.id] };
    else t.origin.links = TOPIC_LINKS[t.id];
  }
  if (t.cards) {
    t.cards.forEach((c, i) => {
      if (CARD_IMAGES[t.id] && CARD_IMAGES[t.id][i]) {
        c.img = IMG_BASE + CARD_IMAGES[t.id][i];
      }
      if (t.id === "skills" && SKILL_IMAGES[c.title]) {
        c.img = IMG_BASE + SKILL_IMAGES[c.title];
      }
      const links = [];
      if (t.id === "skills" && SKILL_LINKS[c.title]) {
        links.push(...SKILL_LINKS[c.title]);
      } else if (t.id === "bibliotecas") {
        if (LIBRARY_LINKS[c.title]) links.push(...LIBRARY_LINKS[c.title]);
        if (TOPIC_LINKS.bibliotecas && TOPIC_LINKS.bibliotecas[0]) {
          links.push({ label: "Reel", url: TOPIC_LINKS.bibliotecas[0].url, subtle: true });
        }
      } else if (t.id === "transicoes") {
        if (TRANSITION_SITE_LINKS[c.title]) {
          links.push({ label: c.site || "Abrir site", url: TRANSITION_SITE_LINKS[c.title] });
        }
        if (TOPIC_LINKS.transicoes && TOPIC_LINKS.transicoes[0]) {
          links.push({ label: "Threads", url: TOPIC_LINKS.transicoes[0].url, subtle: true });
        }
      } else if (TOPIC_LINKS[t.id] && TOPIC_LINKS[t.id][0]) {
        links.push({ label: "Assistir no vídeo", url: TOPIC_LINKS[t.id][0].url, subtle: true });
      }
      if (links.length && !c.links) c.links = links; // links escritos na própria ficha têm prioridade
    });
  }
});
