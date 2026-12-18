/* Opengea website: the home page (four doors, news carousel, world grid) and the shared bits of legal.html.
 * No framework, no cookies. The only network calls are to the public GitHub API, for the latest release numbers
 * (when that fails the values baked in below, and in the HTML, stay), and, in Chinese only, the Noto Sans SC web
 * font from Google Fonts (loaded once the page is in zh; the other languages never touch it).
 * Languages: pt-BR, en, es, zh. legal.html has its text in pt-BR and en only; in es/zh it shows the English text. */
(() => {
  'use strict';

  const LAUNCHER_REPO = 'launcher-client-dist/launcher';
  const CLIENT_REPO = 'launcher-client-dist/dist';
  const DOWNLOAD_URL = 'https://opengea.tech/download';
  // The Linux launcher: an asset of the same launcher release (the entry-point rule allows only the latest release's files).
  const LINUX_ASSET = 'opengea-launcher-linux-x64.tar.gz';
  const LINUX_URL = `https://github.com/${LAUNCHER_REPO}/releases/latest/download/${LINUX_ASSET}`;
  const WIKI = 'https://wiki.opengea.tech';

  // Fallback release data (launcher v0.3.15, client v0.3.34), refreshed from GitHub on load.
  // linuxPublished: the Linux box, its requirements row and the Linux download card show only when the latest launcher
  // release carries LINUX_ASSET (the GitHub API says so on load); set it true here once a release has it, so they also
  // show when the API is unreachable.
  const release = {
    launcherVersion: '0.3.15',
    launcherBytes: 66425021,
    launcherSha: '86d75fc99b2ac7d8dd1217e0b839875588e83144327cec6fe21bd516a0478d7a',
    linuxPublished: true,
    linuxBytes: 38515991,
    clientVersion: '0.3.34',
    clientBytes: 561051881,
    clientInstalledBytes: 862687782
  };

  /* ------------------------------------------------------------------ */
  /* News carousel: one entry per slide, in order. To add or swap a slide, edit this list and its strings
   * (slide.<key>.tag / .title / .text, plus .pending for a slide still waiting for its picture).
   *   img:     a file in assets/img/home/ (no extension); fit 'contain' for a window or portrait shot, pos to crop
   *   lineup:  monster renders standing in a row (wiki renders), each with its place in the picture
   *   pending: true while the game picture is missing: the slide shows a marked grey panel instead
   *   names:   chips linking wiki pages ([name key, en path, pt path, es path]; zh uses the en path);
   *            link: the slide's button ([en path, pt path, es path]) */
  const SLIDES = [
    { key: 'season1', img: 'season1-yggdrasil', pos: '50% 22%' },
    {
      key: 'bosses',
      img: 'boss-fight',
      pos: '50% 58%',
      names: [
        ['the-blackhat', 'monsters/the-blackhat', 'monstros/o-chapeu-negro', 'monstruos/el-sombrero-negro'],
        ['queen-zoe', 'monsters/queen-zoe', 'monstros/rainha-zoe', 'monstruos/reina-zoe'],
        ['the-broodmother', 'monsters/the-broodmother', 'monstros/a-mae-da-ninhada', 'monstruos/la-madre-de-la-cria'],
        ['the-gardener', 'monsters/the-gardener', 'monstros/o-jardineiro', 'monstruos/el-jardinero']
      ],
      link: ['monsters', 'monstros', 'monstruos']
    },
    { key: 'forge', img: 'forge', fit: 'contain', thumbPos: '50% 8%', thumbSize: '150%' },
    { key: 'mounts', img: 'mounts' },
    { key: 'cart', img: 'bear-cart', pos: '45% 50%' },
    { key: 'houses', img: 'house-castle-river-house' },
    { key: 'analyzers', img: 'analyzers', pos: '100% 18%', thumbPos: '100% 0' }
  ];

  /* ------------------------------------------------------------------ */
  /* Strings                                                            */
  /* ------------------------------------------------------------------ */
  const STRINGS = {
    en: {
      'meta.title': 'Opengea — Launcher and game client',
      'home.metaTitle': 'Opengea — Play in your browser or on Windows',
      'skip': 'Skip to content',
      'brand.tagline': 'Launcher &amp;<br/>game client',
      'nav.label': 'Primary',
      'nav.home': 'Home',
      'nav.news': 'News',
      'nav.world': 'The world',
      'nav.media': 'The world',
      'nav.how': 'How to play',
      'nav.req': 'Requirements',
      'nav.wiki': 'Wiki',
      'nav.legal': 'Legal',
      'wiki.href': `${WIKI}/en/`,
      'lang.code': 'PT',
      'lang.switch': 'Mudar para português',
      'lang.label': 'Language',
      'menu.open': 'Open menu',
      'menu.close': 'Close menu',
      'menu.label': 'Menu',
      'cta.short': 'Download',
      'cta.drawer': 'Download launcher',
      'cta.otherOs': 'Opengea for Windows 10/11 (64-bit). On this device, play in the browser.',
      'os.windows': 'Windows 10/11',
      'top.play': 'Play<span class="long"> now</span>',
      'hero.eyebrow': 'Open-world online RPG',
      'hero.h1': 'Your adventure begins<br />in <b>Opengea</b>',
      'hero.sub': 'Pick one of the four doors. The fastest way is to play in your browser, with nothing to download.',
      'door.play.badge': 'Fastest',
      'door.play.title': 'Play in the browser',
      'door.play.text': 'Open it, sign in with your account and take your first step now.',
      'door.play.meta': 'play.opengea.tech · nothing to install',
      'door.play.btn': 'Play now',
      'door.dl.badge': 'Best experience',
      'door.dl.title': 'Download the game',
      'door.dl.text': 'The whole game on Windows, always kept up to date by the launcher.',
      'door.dl.btn': 'Download for Windows',
      'door.wiki.badge': 'In 4 languages',
      'door.wiki.text': 'Monsters, items, places and quests, with a map.',
      'door.wiki.btn': 'Open the Wiki',
      'door.dc.badge': 'Community',
      'door.dc.text': 'Find a group, ask questions and talk to the team.',
      'door.dc.meta': 'Community server',
      'door.dc.btn': 'Join the Discord',
      'news.eyebrow': 'News',
      'news.title': "What's new in Opengea",
      'carousel.role': 'carousel',
      'carousel.prev': 'Previous slide',
      'carousel.next': 'Next slide',
      'carousel.go': 'Slide {n}: {title}',
      'carousel.pending': 'Game picture pending',
      'carousel.pendingShort': 'picture pending',
      'slide.bosses.tag': 'Bosses',
      'slide.bosses.title': 'Bosses that call for a group',
      'slide.bosses.text': 'Each one guards its own corner of the map. Gather your friends and go after them.',
      'slide.bosses.cta': 'See the bosses on the Wiki',
      'slide.forge.tag': 'The Forge',
      'slide.forge.title': 'Forge your gear',
      'slide.forge.text': 'Take your equipment to the anvil and raise the rarity of each piece.',
      'slide.mounts.tag': 'Mounts',
      'slide.mounts.title': 'Ride across the world',
      'slide.mounts.text': 'Pick your mount and set out on the roads of Opengea.',
      'slide.cart.tag': 'Bear Cart',
      'slide.cart.title': 'The Bear Cart',
      'slide.cart.text': 'A bear, a cart and the open road ahead.',
      'slide.houses.tag': 'Houses',
      'slide.houses.title': 'A house of your own',
      'slide.houses.text': 'Houses in the towns of Opengea, waiting for their owners.',
      'slide.analyzers.tag': 'Analyzers',
      'slide.analyzers.title': 'Hunt analyzers',
      'slide.analyzers.text': 'Watch your damage, your loot and your experience per hour while you hunt.',
      'slide.season1.tag': 'Season 1',
      'slide.season1.title': 'Yggdrasil is open',
      'slide.season1.text': 'The first Season is live: a new world to explore and its own Trait Tree. Play now. No reset: nothing you have earned is lost.',
      'world.eyebrow': 'The world',
      'world.title': "Who you'll meet",
      'world.text': 'From the roads near town to the deepest caves.',
      'world.all': 'See them all on the Wiki',
      'how.eyebrow': 'How to play',
      'how.title': 'Enter Opengea in 3 steps',
      'how.lead': 'In the browser, just open play.opengea.tech. On Windows, the launcher installs, updates and verifies the game for you.',
      'how.1.title': 'Download the launcher',
      'how.1.text': 'Get <code>ClientLauncher.exe</code> (<span data-rel="launcherSize"></span>, Windows x64) from the official GitHub releases. No .NET install needed.',
      'how.2.title': 'Open it and install',
      'how.2.text': 'It installs itself for your user (no admin), then downloads client v<span data-rel="clientVersion"></span> (<span data-rel="clientSize"></span>) and checks it against its SHA-256.',
      'how.3.title': 'Create your account and play',
      'how.3.text': 'Create your account right inside the game client, sign in and play. The launcher keeps the client up to date and can verify or repair your files at any time.',
      'blocked.title': 'Windows blocked the launcher?',
      'blocked.text': 'On some Windows 11 PCs, <strong>Smart App Control</strong> says it "blocked an app that may be unsafe". It blocks programs whose publisher it can\'t verify, and our launcher isn\'t signed yet. The message doesn\'t mean a virus was found, and that window has no "Run anyway" button. We are working on it.',
      'blocked.smartscreen': 'If the message says "Windows protected your PC" instead, that is SmartScreen: click <strong>More info</strong>, then <strong>Run anyway</strong>.',
      'blocked.source': 'Only download the launcher from opengea.tech, never from other sites or from files sent in chat.',
      'blocked.otherpc': 'If you have another Windows PC without Smart App Control, you can play there.',
      'blocked.help': 'Questions? Ask us on <a href="https://discord.gg/a8VQhTh5tE" target="_blank" rel="noopener">Discord</a>.',
      'blocked.nonprofit': 'Opengea is free and non-profit: we sell nothing and take no donations.',
      'linux.title': 'On Linux or Steam Deck?',
      'linux.text': 'The launcher also comes as a native Linux app (x86_64). It installs, updates and verifies the game just like on Windows, and PLAY starts the game through <strong>umu-launcher</strong>, Steam\'s <strong>Proton</strong> or <strong>Wine</strong>: have one of them installed.',
      'linux.step1': 'Extract the archive into any folder and open <code>opengea-launcher</code>. The first time, it adds itself to your applications menu.',
      'linux.step2': 'Steam / Steam Deck: <strong>Add a Non-Steam Game</strong> and pick <code>opengea-launcher</code>. To go straight into the game, put <code>--play</code> in its launch options. Don\'t set Proton for it: the launcher picks it on its own.',
      'linux.btn': 'Download for Linux',
      'linux.door': 'The full game on Linux and Steam Deck, always kept up to date by the launcher.',
      'req.eyebrow': 'What you need',
      'req.title': 'System requirements',
      'req.lead': 'The launcher and the game client run on Windows. To play in the browser, you install nothing.',
      'req.leadLinux': 'The launcher runs on Windows and on Linux (x86_64); on Linux the game client runs through umu-launcher, Proton or Wine. To play in the browser, you install nothing.',
      'req.clientLinux': 'Through umu-launcher, Proton or Wine',
      'req.launcher': 'Launcher',
      'req.client': 'Game client',
      'req.os': 'OS',
      'req.osValue': 'Windows 10 / 11 (64-bit)',
      'req.download': 'Download',
      'req.runtime': 'Runtime',
      'req.runtimeValue': 'Self-contained, no .NET install',
      'req.perm': 'Permissions',
      'req.permValue': 'Per-user install, no admin',
      'req.copy': 'Copy',
      'req.copied': 'SHA-256 copied to the clipboard',
      'req.copyFailed': 'Could not copy; select the hash instead',
      'req.installed': 'Installed size',
      'req.free': 'Free space to install',
      'req.freeValue': '≈ 1.3 GB (during install)',
      'req.updates': 'Updates',
      'req.updatesValue': 'Automatic, through the launcher',
      'community.launcher': 'Latest launcher',
      'footer.about': 'A community-made game client and server, with its own launcher that installs, updates and verifies the game.',
      'footer.game': 'Game',
      'footer.guides': 'Apogea guides',
      'footer.guidesHref': '/apogea/',
      'footer.releases': 'Releases',
      'footer.legal': 'Legal',
      'footer.legalNote': 'Non-profit · 100% free · no donations',
      'footer.disclaimer': 'Opengea is a non-profit community project: 100% free, with no donations. It is an unofficial fan project, not affiliated with or endorsed by any game studio or publisher.',
      'legal.eyebrow': 'Legal documents',
      'legal.title': 'Legal & privacy',
      'legal.lead': 'Opengea is a non-profit project made by members of the community who love the game. It is 100% free: there are no donations, no shop and nothing for sale. Here is everything about how it works.',
      'legal.badge1': '✓ 100% free',
      'legal.badge2': '✓ Non-profit',
      'legal.badge3': '✓ No donations',
      'legal.badge4': '✓ No data shared or sold',
      'legal.notice': 'Legal notice',
      'legal.noticeDesc': 'Who we are, non-profit, no affiliation',
      'legal.rules': 'Rules',
      'legal.rulesDesc': 'Game rules and player conduct',
      'legal.terms': 'Terms of use',
      'legal.termsDesc': 'The conditions for using Opengea',
      'legal.privacy': 'Privacy',
      'legal.privacyDesc': 'What is stored, and what never leaves',
      'legal.metaTitle': 'Legal — Opengea'
    },
    'pt-BR': {
      'meta.title': 'Opengea — Launcher e cliente do jogo',
      'home.metaTitle': 'Opengea — Jogue no navegador ou no Windows',
      'skip': 'Pular para o conteúdo',
      'brand.tagline': 'Launcher e<br/>cliente do jogo',
      'nav.label': 'Principal',
      'nav.home': 'Início',
      'nav.news': 'Novidades',
      'nav.world': 'O mundo',
      'nav.media': 'O mundo',
      'nav.how': 'Como jogar',
      'nav.req': 'Requisitos',
      'nav.wiki': 'Wiki',
      'nav.legal': 'Legal',
      'wiki.href': `${WIKI}/pt/`,
      'lang.code': 'EN',
      'lang.switch': 'Switch to English',
      'lang.label': 'Idioma',
      'menu.open': 'Abrir menu',
      'menu.close': 'Fechar menu',
      'menu.label': 'Menu',
      'cta.short': 'Baixar',
      'cta.drawer': 'Baixar o launcher',
      'cta.otherOs': 'Opengea para Windows 10/11 (64 bits). Neste aparelho, jogue no navegador.',
      'os.windows': 'Windows 10/11',
      'top.play': 'Jogar<span class="long"> agora</span>',
      'hero.eyebrow': 'RPG online de mundo aberto',
      'hero.h1': 'Sua aventura começa<br />em <b>Opengea</b>',
      'hero.sub': 'Escolha uma das quatro portas. O jeito mais rápido é jogar no navegador, sem baixar nada.',
      'door.play.badge': 'Mais rápido',
      'door.play.title': 'Jogar no navegador',
      'door.play.text': 'Abra, entre com a sua conta e dê o primeiro passo agora.',
      'door.play.meta': 'play.opengea.tech · sem instalar',
      'door.play.btn': 'Jogar agora',
      'door.dl.badge': 'Melhor experiência',
      'door.dl.title': 'Baixar o jogo',
      'door.dl.text': 'O jogo inteiro no Windows, sempre atualizado pelo launcher.',
      'door.dl.btn': 'Baixar para Windows',
      'door.wiki.badge': 'Em 4 idiomas',
      'door.wiki.text': 'Monstros, itens, lugares e missões, com mapa.',
      'door.wiki.btn': 'Abrir a Wiki',
      'door.dc.badge': 'Comunidade',
      'door.dc.text': 'Ache um grupo, tire dúvidas e fale com a equipe.',
      'door.dc.meta': 'Servidor da comunidade',
      'door.dc.btn': 'Entrar no Discord',
      'news.eyebrow': 'Novidades',
      'news.title': 'O que tem de novo em Opengea',
      'carousel.role': 'carrossel',
      'carousel.prev': 'Slide anterior',
      'carousel.next': 'Próximo slide',
      'carousel.go': 'Slide {n}: {title}',
      'carousel.pending': 'Foto do jogo pendente',
      'carousel.pendingShort': 'foto pendente',
      'slide.bosses.tag': 'Chefes',
      'slide.bosses.title': 'Chefes que pedem um grupo',
      'slide.bosses.text': 'Cada um guarda seu canto do mapa. Junte os amigos e vá atrás deles.',
      'slide.bosses.cta': 'Ver os chefes na Wiki',
      'slide.forge.tag': 'A Forja',
      'slide.forge.title': 'Forje o seu equipamento',
      'slide.forge.text': 'Leve seus equipamentos à bigorna e suba a raridade de cada peça.',
      'slide.mounts.tag': 'Montarias',
      'slide.mounts.title': 'Atravesse o mundo montado',
      'slide.mounts.text': 'Escolha a sua montaria e ganhe as estradas de Opengea.',
      'slide.cart.tag': 'Carrinho do Urso',
      'slide.cart.title': 'O Carrinho do Urso',
      'slide.cart.text': 'Um urso, um carrinho e a estrada pela frente.',
      'slide.houses.tag': 'Casas',
      'slide.houses.title': 'Uma casa para chamar de sua',
      'slide.houses.text': 'Casas nas cidades de Opengea, esperando os seus donos.',
      'slide.analyzers.tag': 'Analisadores',
      'slide.analyzers.title': 'Analisadores de caçada',
      'slide.analyzers.text': 'Veja o seu dano, o loot e a experiência por hora enquanto caça.',
      'slide.season1.tag': 'Temporada 1',
      'slide.season1.title': 'Yggdrasil está aberta',
      'slide.season1.text': 'A primeira Temporada está no ar: um novo mundo para explorar e sua própria Árvore de Talentos. Jogue agora. Sem reset: nada do que você conquistou se perde.',
      'world.eyebrow': 'O mundo',
      'world.title': 'Quem você vai encontrar',
      'world.text': 'Das estradas perto da cidade até as cavernas mais fundas.',
      'world.all': 'Ver todos na Wiki',
      'how.eyebrow': 'Como jogar',
      'how.title': 'Entre em Opengea em 3 passos',
      'how.lead': 'No navegador é só abrir play.opengea.tech. No Windows, o launcher instala, atualiza e verifica o jogo para você.',
      'how.1.title': 'Baixe o launcher',
      'how.1.text': 'Baixe o <code>ClientLauncher.exe</code> (<span data-rel="launcherSize"></span>, Windows x64) das versões oficiais no GitHub. Não precisa instalar .NET.',
      'how.2.title': 'Abra e instale',
      'how.2.text': 'Ele se instala para o seu usuário (sem administrador), baixa o cliente v<span data-rel="clientVersion"></span> (<span data-rel="clientSize"></span>) e confere o SHA-256.',
      'how.3.title': 'Crie sua conta e jogue',
      'how.3.text': 'Crie sua conta direto no cliente do jogo, entre e jogue. O launcher mantém o cliente atualizado e pode verificar ou reparar seus arquivos a qualquer momento.',
      'blocked.title': 'O Windows bloqueou o launcher?',
      'blocked.text': 'Em alguns PCs com Windows 11, o <strong>Controle Inteligente de Aplicativos</strong> avisa que bloqueou um aplicativo que pode não ser seguro. Ele bloqueia programas cujo editor não consegue verificar, e o nosso launcher ainda não é assinado. A mensagem não quer dizer que foi encontrado um vírus, e essa janela não tem a opção "Executar assim mesmo". Estamos trabalhando nisso.',
      'blocked.smartscreen': 'Se a mensagem for "O Windows protegeu o computador", é o SmartScreen: clique em <strong>Mais informações</strong> e depois em <strong>Executar assim mesmo</strong>.',
      'blocked.source': 'Baixe o launcher só em opengea.tech, nunca de outros sites ou de arquivos enviados no chat.',
      'blocked.otherpc': 'Se você tem outro PC com Windows sem esse controle, dá para jogar nele.',
      'blocked.help': 'Dúvidas? Fale com a gente no <a href="https://discord.gg/a8VQhTh5tE" target="_blank" rel="noopener">Discord</a>.',
      'blocked.nonprofit': 'O Opengea é gratuito e sem fins lucrativos: não vendemos nada e não aceitamos doações.',
      'linux.title': 'No Linux ou Steam Deck?',
      'linux.text': 'O launcher também tem uma versão nativa para Linux (x86_64). Ele instala, atualiza e verifica o jogo como no Windows, e no JOGAR abre o jogo pelo <strong>umu-launcher</strong>, pelo <strong>Proton</strong> do Steam ou pelo <strong>Wine</strong>: tenha um deles instalado.',
      'linux.step1': 'Extraia o arquivo em qualquer pasta e abra o <code>opengea-launcher</code>. Na primeira vez ele se adiciona ao menu de aplicativos.',
      'linux.step2': 'Steam / Steam Deck: <strong>Adicionar jogo não-Steam</strong> e escolha o <code>opengea-launcher</code>. Para ir direto ao jogo, use <code>--play</code> nas opções de inicialização. Não escolha o Proton para ele: o launcher escolhe sozinho.',
      'linux.btn': 'Baixar para Linux',
      'linux.door': 'O jogo inteiro no Linux e no Steam Deck, sempre atualizado pelo launcher.',
      'req.eyebrow': 'O que você precisa',
      'req.title': 'Requisitos do sistema',
      'req.lead': 'O launcher e o cliente do jogo rodam no Windows. Para jogar no navegador, não precisa instalar nada.',
      'req.leadLinux': 'O launcher roda no Windows e no Linux (x86_64); no Linux o cliente do jogo abre pelo umu-launcher, Proton ou Wine. Para jogar no navegador, não precisa instalar nada.',
      'req.clientLinux': 'Pelo umu-launcher, Proton ou Wine',
      'req.launcher': 'Launcher',
      'req.client': 'Cliente do jogo',
      'req.os': 'Sistema',
      'req.osValue': 'Windows 10 / 11 (64 bits)',
      'req.download': 'Download',
      'req.runtime': 'Runtime',
      'req.runtimeValue': 'Autocontido, sem instalar .NET',
      'req.perm': 'Permissões',
      'req.permValue': 'Instala por usuário, sem administrador',
      'req.copy': 'Copiar',
      'req.copied': 'SHA-256 copiado para a área de transferência',
      'req.copyFailed': 'Não foi possível copiar; selecione o hash',
      'req.installed': 'Tamanho instalado',
      'req.free': 'Espaço livre para instalar',
      'req.freeValue': '≈ 1,3 GB (durante a instalação)',
      'req.updates': 'Atualizações',
      'req.updatesValue': 'Automáticas, pelo launcher',
      'community.launcher': 'Launcher mais recente',
      'footer.about': 'Um cliente e servidor de jogo feitos pela comunidade, com um launcher próprio que instala, atualiza e verifica o jogo.',
      'footer.game': 'Jogo',
      'footer.guides': 'Guias de Apogea',
      'footer.guidesHref': '/pt/apogea/',
      'footer.releases': 'Versões',
      'footer.legal': 'Legal',
      'footer.legalNote': 'Sem fins lucrativos · 100% gratuito · sem doações',
      'footer.disclaimer': 'Opengea é um projeto da comunidade sem fins lucrativos: 100% gratuito, sem doações. É um projeto não oficial, feito por fãs, sem afiliação ou endosso de nenhum estúdio ou distribuidora de jogos.',
      'legal.eyebrow': 'Documentos legais',
      'legal.title': 'Legal e privacidade',
      'legal.lead': 'O Opengea é um projeto sem fins lucrativos feito por membros da comunidade que gostam do jogo. Ele é 100% gratuito: não há doações, loja nem nada à venda. Aqui está tudo sobre como ele funciona.',
      'legal.badge1': '✓ 100% gratuito',
      'legal.badge2': '✓ Sem fins lucrativos',
      'legal.badge3': '✓ Sem doações',
      'legal.badge4': '✓ Nenhum dado compartilhado ou vendido',
      'legal.notice': 'Aviso legal',
      'legal.noticeDesc': 'Quem somos, sem fins lucrativos, sem afiliação',
      'legal.rules': 'Regras',
      'legal.rulesDesc': 'Regras do jogo e conduta dos jogadores',
      'legal.terms': 'Termos de uso',
      'legal.termsDesc': 'As condições para usar o Opengea',
      'legal.privacy': 'Privacidade',
      'legal.privacyDesc': 'O que é guardado, e o que nunca sai daqui',
      'legal.metaTitle': 'Legal — Opengea'
    },
    es: {
      'meta.title': 'Opengea — Launcher y cliente del juego',
      'home.metaTitle': 'Opengea — Juega en el navegador o en Windows',
      'skip': 'Saltar al contenido',
      'brand.tagline': 'Launcher y<br/>cliente del juego',
      'nav.label': 'Principal',
      'nav.home': 'Inicio',
      'nav.news': 'Novedades',
      'nav.world': 'El mundo',
      'nav.media': 'El mundo',
      'nav.how': 'Cómo jugar',
      'nav.req': 'Requisitos',
      'nav.wiki': 'Wiki',
      'nav.legal': 'Legal',
      'wiki.href': `${WIKI}/es/`,
      'lang.code': 'PT',
      'lang.switch': 'Mudar para português',
      'lang.label': 'Idioma',
      'menu.open': 'Abrir menú',
      'menu.close': 'Cerrar menú',
      'menu.label': 'Menú',
      'cta.short': 'Descargar',
      'cta.drawer': 'Descargar el launcher',
      'cta.otherOs': 'Opengea para Windows 10/11 (64 bits). En este dispositivo, juega en el navegador.',
      'os.windows': 'Windows 10/11',
      'top.play': 'Jugar<span class="long"> ahora</span>',
      'hero.eyebrow': 'RPG online de mundo abierto',
      'hero.h1': 'Tu aventura empieza<br />en <b>Opengea</b>',
      'hero.sub': 'Elige una de las cuatro puertas. La forma más rápida es jugar en el navegador, sin descargar nada.',
      'door.play.badge': 'Más rápido',
      'door.play.title': 'Jugar en el navegador',
      'door.play.text': 'Ábrelo, entra con tu cuenta y da tu primer paso ahora.',
      'door.play.meta': 'play.opengea.tech · sin instalar',
      'door.play.btn': 'Jugar ahora',
      'door.dl.badge': 'La mejor experiencia',
      'door.dl.title': 'Descargar el juego',
      'door.dl.text': 'El juego completo en Windows, siempre actualizado por el launcher.',
      'door.dl.btn': 'Descargar para Windows',
      'door.wiki.badge': 'En 4 idiomas',
      'door.wiki.text': 'Monstruos, objetos, lugares y misiones, con mapa.',
      'door.wiki.btn': 'Abrir la Wiki',
      'door.dc.badge': 'Comunidad',
      'door.dc.text': 'Encuentra un grupo, resuelve dudas y habla con el equipo.',
      'door.dc.meta': 'Servidor de la comunidad',
      'door.dc.btn': 'Unirse al Discord',
      'news.eyebrow': 'Novedades',
      'news.title': 'Qué hay de nuevo en Opengea',
      'carousel.role': 'carrusel',
      'carousel.prev': 'Diapositiva anterior',
      'carousel.next': 'Diapositiva siguiente',
      'carousel.go': 'Diapositiva {n}: {title}',
      'carousel.pending': 'Imagen del juego pendiente',
      'carousel.pendingShort': 'imagen pendiente',
      'slide.bosses.tag': 'Jefes',
      'slide.bosses.title': 'Jefes que piden un grupo',
      'slide.bosses.text': 'Cada uno guarda su rincón del mapa. Reúne a tus amigos y ve por ellos.',
      'slide.bosses.cta': 'Ver los jefes en la Wiki',
      'slide.forge.tag': 'La Forja',
      'slide.forge.title': 'Forja tu equipo',
      'slide.forge.text': 'Lleva tu equipo al yunque y sube la rareza de cada pieza.',
      'slide.mounts.tag': 'Monturas',
      'slide.mounts.title': 'Cruza el mundo a lomos de tu montura',
      'slide.mounts.text': 'Elige tu montura y recorre los caminos de Opengea.',
      'slide.cart.tag': 'Carreta del Oso',
      'slide.cart.title': 'La Carreta del Oso',
      'slide.cart.text': 'Un oso, una carreta y el camino por delante.',
      'slide.houses.tag': 'Casas',
      'slide.houses.title': 'Una casa para llamar tuya',
      'slide.houses.text': 'Casas en las ciudades de Opengea, esperando a sus dueños.',
      'slide.analyzers.tag': 'Analizadores',
      'slide.analyzers.title': 'Analizadores de caza',
      'slide.analyzers.text': 'Mira tu daño, tu botín y tu experiencia por hora mientras cazas.',
      'slide.season1.tag': 'Temporada 1',
      'slide.season1.title': 'Yggdrasil está abierta',
      'slide.season1.text': 'La primera Temporada ya está en marcha: un nuevo mundo por explorar y su propio Árbol de Talentos. Juega ya. Sin reinicio: no pierdes nada de lo que has ganado.',
      'world.eyebrow': 'El mundo',
      'world.title': 'A quién vas a encontrar',
      'world.text': 'Desde los caminos cerca de la ciudad hasta las cuevas más profundas.',
      'world.all': 'Ver todos en la Wiki',
      'how.eyebrow': 'Cómo jugar',
      'how.title': 'Entra en Opengea en 3 pasos',
      'how.lead': 'En el navegador solo abre play.opengea.tech. En Windows, el launcher instala, actualiza y verifica el juego por ti.',
      'how.1.title': 'Descarga el launcher',
      'how.1.text': 'Descarga <code>ClientLauncher.exe</code> (<span data-rel="launcherSize"></span>, Windows x64) desde las versiones oficiales en GitHub. No hace falta instalar .NET.',
      'how.2.title': 'Ábrelo e instala',
      'how.2.text': 'Se instala para tu usuario (sin administrador), descarga el cliente v<span data-rel="clientVersion"></span> (<span data-rel="clientSize"></span>) y comprueba su SHA-256.',
      'how.3.title': 'Crea tu cuenta y juega',
      'how.3.text': 'Crea tu cuenta directamente en el cliente del juego, entra y juega. El launcher mantiene el cliente actualizado y puede verificar o reparar tus archivos en cualquier momento.',
      'blocked.title': '¿Windows bloqueó el launcher?',
      'blocked.text': 'En algunos PC con Windows 11, el <strong>Control inteligente de aplicaciones</strong> avisa de que bloqueó una aplicación que puede no ser segura. Bloquea los programas cuyo editor no puede verificar, y nuestro launcher aún no está firmado. El mensaje no significa que se haya encontrado un virus, y esa ventana no tiene la opción "Ejecutar de todas formas". Estamos trabajando en ello.',
      'blocked.smartscreen': 'Si el mensaje dice "Windows protegió su PC", es SmartScreen: haz clic en <strong>Más información</strong> y luego en <strong>Ejecutar de todas formas</strong>.',
      'blocked.source': 'Descarga el launcher solo desde opengea.tech, nunca desde otros sitios ni desde archivos enviados por chat.',
      'blocked.otherpc': 'Si tienes otro PC con Windows sin ese control, puedes jugar en él.',
      'blocked.help': '¿Dudas? Habla con nosotros en el <a href="https://discord.gg/a8VQhTh5tE" target="_blank" rel="noopener">Discord</a>.',
      'blocked.nonprofit': 'Opengea es gratuito y sin ánimo de lucro: no vendemos nada y no aceptamos donaciones.',
      'linux.title': '¿En Linux o Steam Deck?',
      'linux.text': 'El launcher también tiene una versión nativa para Linux (x86_64). Instala, actualiza y verifica el juego igual que en Windows, y JUGAR abre el juego con <strong>umu-launcher</strong>, el <strong>Proton</strong> de Steam o <strong>Wine</strong>: ten uno de ellos instalado.',
      'linux.step1': 'Extrae el archivo en cualquier carpeta y abre <code>opengea-launcher</code>. La primera vez se añade al menú de aplicaciones.',
      'linux.step2': 'Steam / Steam Deck: <strong>Añadir un juego que no es de Steam</strong> y elige <code>opengea-launcher</code>. Para ir directo al juego, pon <code>--play</code> en sus opciones de lanzamiento. No le asignes Proton: el launcher lo elige solo.',
      'linux.btn': 'Descargar para Linux',
      'linux.door': 'El juego completo en Linux y Steam Deck, siempre actualizado por el launcher.',
      'req.eyebrow': 'Lo que necesitas',
      'req.title': 'Requisitos del sistema',
      'req.lead': 'El launcher y el cliente del juego funcionan en Windows. Para jugar en el navegador, no hace falta instalar nada.',
      'req.leadLinux': 'El launcher funciona en Windows y en Linux (x86_64); en Linux el cliente del juego se abre con umu-launcher, Proton o Wine. Para jugar en el navegador, no hace falta instalar nada.',
      'req.clientLinux': 'Con umu-launcher, Proton o Wine',
      'req.launcher': 'Launcher',
      'req.client': 'Cliente del juego',
      'req.os': 'Sistema',
      'req.osValue': 'Windows 10 / 11 (64 bits)',
      'req.download': 'Descarga',
      'req.runtime': 'Runtime',
      'req.runtimeValue': 'Autónomo, sin instalar .NET',
      'req.perm': 'Permisos',
      'req.permValue': 'Se instala por usuario, sin administrador',
      'req.copy': 'Copiar',
      'req.copied': 'SHA-256 copiado al portapapeles',
      'req.copyFailed': 'No se pudo copiar; selecciona el hash',
      'req.installed': 'Tamaño instalado',
      'req.free': 'Espacio libre para instalar',
      'req.freeValue': '≈ 1,3 GB (durante la instalación)',
      'req.updates': 'Actualizaciones',
      'req.updatesValue': 'Automáticas, mediante el launcher',
      'community.launcher': 'Último launcher',
      'footer.about': 'Un cliente y servidor de juego hechos por la comunidad, con un launcher propio que instala, actualiza y verifica el juego.',
      'footer.game': 'Juego',
      'footer.guides': 'Guías de Apogea',
      'footer.guidesHref': '/apogea/',
      'footer.releases': 'Versiones',
      'footer.legal': 'Legal',
      'footer.legalNote': 'Sin ánimo de lucro · 100% gratuito · sin donaciones',
      'footer.disclaimer': 'Opengea es un proyecto comunitario sin ánimo de lucro: 100% gratuito, sin donaciones. Es un proyecto no oficial, hecho por fans, sin afiliación ni respaldo de ningún estudio o distribuidora de juegos.',
      'legal.notice': 'Aviso legal',
      'legal.rules': 'Reglas',
      'legal.terms': 'Términos de uso',
      'legal.privacy': 'Privacidad'
    },
    zh: {
      'meta.title': 'Opengea — 启动器与游戏客户端',
      'home.metaTitle': 'Opengea — 在浏览器或 Windows 上开玩',
      'skip': '跳到正文',
      'brand.tagline': '启动器与<br/>游戏客户端',
      'nav.label': '主导航',
      'nav.home': '首页',
      'nav.news': '最新动态',
      'nav.world': '游戏世界',
      'nav.media': '游戏世界',
      'nav.how': '如何开始',
      'nav.req': '系统要求',
      'nav.wiki': 'Wiki',
      'nav.legal': '法律信息',
      'wiki.href': `${WIKI}/zh/`,
      'lang.code': 'PT',
      'lang.switch': 'Mudar para português',
      'lang.label': '语言',
      'menu.open': '打开菜单',
      'menu.close': '关闭菜单',
      'menu.label': '菜单',
      'cta.short': '下载',
      'cta.drawer': '下载启动器',
      'cta.otherOs': 'Opengea 适用于 Windows 10/11（64 位）。在此设备上，请在浏览器中游玩。',
      'os.windows': 'Windows 10/11',
      'top.play': '<span class="long">立即</span>开玩',
      'hero.eyebrow': '开放世界在线 RPG',
      'hero.h1': '你的冒险，从<br /><b>Opengea</b> 开始',
      'hero.sub': '四扇门任你选。最快的方式是直接在浏览器里玩，无需下载。',
      'door.play.badge': '最快',
      'door.play.title': '在浏览器中游玩',
      'door.play.text': '打开网页，登录账号，立刻迈出第一步。',
      'door.play.meta': 'play.opengea.tech · 无需安装',
      'door.play.btn': '立即开玩',
      'door.dl.badge': '最佳体验',
      'door.dl.title': '下载游戏',
      'door.dl.text': '完整游戏运行于 Windows，由启动器始终保持最新。',
      'door.dl.btn': '下载 Windows 版',
      'door.wiki.badge': '提供 4 种语言',
      'door.wiki.text': '怪物、物品、地点与任务，附带地图。',
      'door.wiki.btn': '打开 Wiki',
      'door.dc.badge': '社区',
      'door.dc.text': '找到队伍，提出问题，与团队交流。',
      'door.dc.meta': '社区服务器',
      'door.dc.btn': '加入 Discord',
      'news.eyebrow': '最新动态',
      'news.title': 'Opengea 有什么新鲜事',
      'carousel.role': '轮播',
      'carousel.prev': '上一张',
      'carousel.next': '下一张',
      'carousel.go': '第 {n} 张：{title}',
      'carousel.pending': '游戏截图待补',
      'carousel.pendingShort': '截图待补',
      'slide.bosses.tag': '首领',
      'slide.bosses.title': '需要组队才能挑战的首领',
      'slide.bosses.text': '每一位都镇守着地图的一隅。召集好友，前去挑战。',
      'slide.bosses.cta': '在 Wiki 查看首领',
      'slide.forge.tag': '锻造',
      'slide.forge.title': '锻造你的装备',
      'slide.forge.text': '把装备带到铁砧前，提升每件装备的稀有度。',
      'slide.mounts.tag': '坐骑',
      'slide.mounts.title': '骑着坐骑踏遍世界',
      'slide.mounts.text': '选一匹坐骑，踏上 Opengea 的道路。',
      'slide.cart.tag': '熊车',
      'slide.cart.title': '熊车',
      'slide.cart.text': '一头熊，一辆车，前方是漫漫长路。',
      'slide.houses.tag': '房屋',
      'slide.houses.title': '属于你自己的房子',
      'slide.houses.text': 'Opengea 各城镇里的房屋，正等待它们的主人。',
      'slide.analyzers.tag': '分析器',
      'slide.analyzers.title': '狩猎分析器',
      'slide.analyzers.text': '狩猎时实时查看每小时的伤害、战利品与经验。',
      'slide.season1.tag': '第一赛季',
      'slide.season1.title': 'Yggdrasil 现已开启',
      'slide.season1.text': '第一赛季现已开启：一个全新的世界等你探索，还有专属的天赋树。立即开玩。不重置：你获得的一切都不会失去。',
      'world.eyebrow': '游戏世界',
      'world.title': '你将遇见谁',
      'world.text': '从城镇附近的道路，到最深的洞穴。',
      'world.all': '在 Wiki 查看全部',
      'how.eyebrow': '如何开始',
      'how.title': '3 步进入 Opengea',
      'how.lead': '在浏览器中，只需打开 play.opengea.tech。在 Windows 上，启动器会为你安装、更新并校验游戏。',
      'how.1.title': '下载启动器',
      'how.1.text': '从 GitHub 官方发布页下载 <code>ClientLauncher.exe</code>（<span data-rel="launcherSize"></span>，Windows x64）。无需安装 .NET。',
      'how.2.title': '打开并安装',
      'how.2.text': '它会为你的用户账户安装（无需管理员权限），然后下载客户端 v<span data-rel="clientVersion"></span>（<span data-rel="clientSize"></span>）并校验其 SHA-256。',
      'how.3.title': '创建账号，开始游戏',
      'how.3.text': '直接在游戏客户端里创建账号，登录即可游玩。启动器会让客户端保持最新，并可随时校验或修复你的文件。',
      'blocked.title': 'Windows 拦截了启动器？',
      'blocked.text': '在部分 Windows 11 电脑上，<strong>智能应用控制</strong>会提示已“阻止可能不安全的应用”。它会拦截无法验证发布者的程序，而我们的启动器目前尚未签名。该提示并不表示检测到病毒，且这个窗口没有“仍要运行”按钮。我们正在解决这个问题。',
      'blocked.smartscreen': '如果提示的是“Windows 已保护你的电脑”，那是 SmartScreen：点击<strong>更多信息</strong>，再点击<strong>仍要运行</strong>。',
      'blocked.source': '请只从 opengea.tech 下载启动器，切勿从其他网站或聊天中发来的文件下载。',
      'blocked.otherpc': '如果你有另一台没有智能应用控制的 Windows 电脑，可以在那台电脑上玩。',
      'blocked.help': '有疑问？欢迎到 <a href="https://discord.gg/a8VQhTh5tE" target="_blank" rel="noopener">Discord</a> 找我们。',
      'blocked.nonprofit': 'Opengea 完全免费且非营利：我们不卖任何东西，也不接受捐赠。',
      'linux.title': '使用 Linux 或 Steam Deck？',
      'linux.text': '启动器也有原生 Linux 版本（x86_64）。它会像在 Windows 上一样安装、更新并校验游戏，点击“开始游戏”时通过 <strong>umu-launcher</strong>、Steam 的 <strong>Proton</strong> 或 <strong>Wine</strong> 运行游戏：请先安装其中之一。',
      'linux.step1': '将压缩包解压到任意文件夹，然后打开 <code>opengea-launcher</code>。首次运行时它会把自己添加到应用程序菜单。',
      'linux.step2': 'Steam / Steam Deck：选择<strong>添加非 Steam 游戏</strong>，然后选中 <code>opengea-launcher</code>。若想直接进入游戏，在启动选项中填写 <code>--play</code>。不要为它设置 Proton：启动器会自行选择。',
      'linux.btn': '下载 Linux 版',
      'linux.door': '在 Linux 和 Steam Deck 上畅玩完整游戏，启动器会保持其最新。',
      'req.eyebrow': '你需要什么',
      'req.title': '系统要求',
      'req.lead': '启动器和游戏客户端运行于 Windows。在浏览器中游玩则无需安装任何东西。',
      'req.leadLinux': '启动器可在 Windows 和 Linux（x86_64）上运行；在 Linux 上，游戏客户端通过 umu-launcher、Proton 或 Wine 运行。在浏览器中游玩则无需安装任何东西。',
      'req.clientLinux': '通过 umu-launcher、Proton 或 Wine',
      'req.launcher': '启动器',
      'req.client': '游戏客户端',
      'req.os': '系统',
      'req.osValue': 'Windows 10 / 11（64 位）',
      'req.download': '下载大小',
      'req.runtime': '运行时',
      'req.runtimeValue': '自带运行时，无需安装 .NET',
      'req.perm': '权限',
      'req.permValue': '按用户安装，无需管理员权限',
      'req.copy': '复制',
      'req.copied': 'SHA-256 已复制到剪贴板',
      'req.copyFailed': '无法复制，请手动选中哈希值',
      'req.installed': '安装后大小',
      'req.free': '安装所需可用空间',
      'req.freeValue': '约 1.3 GB（安装期间）',
      'req.updates': '更新',
      'req.updatesValue': '由启动器自动更新',
      'community.launcher': '最新启动器',
      'footer.about': '由社区制作的游戏客户端与服务器，配有可安装、更新并校验游戏的专属启动器。',
      'footer.game': '游戏',
      'footer.guides': 'Apogea 指南',
      'footer.guidesHref': '/apogea/',
      'footer.releases': '版本',
      'footer.legal': '法律信息',
      'footer.legalNote': '非营利 · 100% 免费 · 无捐赠',
      'footer.disclaimer': 'Opengea 是非营利的社区项目：100% 免费，不接受捐赠。这是一个非官方的爱好者项目，与任何游戏工作室或发行商均无关联，也未获其认可。',
      'legal.notice': '法律声明',
      'legal.rules': '规则',
      'legal.terms': '使用条款',
      'legal.privacy': '隐私'
    }
  };

  // Names of the monsters and places in the grid and the boss chips: the game's own names (English, as the PT page
  // already shows them); only zh swaps them for the wiki's Chinese names.
  const NAMES = {
    'wolf': ['Wolf', '狼'], 'goblin': ['Goblin', '哥布林'], 'skeleton': ['Skeleton', '骷髅'], 'orc-infantry': ['Orc Infantry', '兽人步兵'],
    'cave-troll': ['Cave Troll', '洞穴巨魔'], 'minotaur': ['Minotaur', '牛头怪'],
    'the-blackhat': ['The Blackhat', '黑帽客'], 'queen-zoe': ['Queen Zoe', '佐伊女王'], 'the-broodmother': ['The Broodmother', '孵育之母'], 'the-gardener': ['The Gardener', '园丁'],
    'vecan': ['Vecan', '维坎'], 'dorosam': ['Dorosam', '多罗萨姆'], 'nordha': ['Nordha', '诺尔达']
  };
  for (const [k, [en, zh]] of Object.entries(NAMES)) {
    for (const code of ['en', 'pt-BR', 'es']) STRINGS[code][`name.${k}`] = en;
    STRINGS.zh[`name.${k}`] = zh;
  }

  /* ------------------------------------------------------------------ */
  /* Helpers                                                            */
  /* ------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const storage = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* private mode */ } }
  };

  const HOME_LANGS = ['pt-BR', 'en', 'es', 'zh'];
  const isHome = Boolean($('#carousel'));

  let lang = (() => {
    const saved = storage.get('opengea.lang');
    let l;
    if (saved && HOME_LANGS.includes(saved)) l = saved;
    else {
      const nav = (navigator.language || 'en').toLowerCase();
      l = nav.startsWith('pt') ? 'pt-BR' : nav.startsWith('es') ? 'es' : nav.startsWith('zh') ? 'zh' : 'en';
    }
    // legal.html only has pt-BR and en text: es/zh show the English one (the saved choice is kept).
    return !isHome && l !== 'pt-BR' ? 'en' : l;
  })();
  // Where the language is a home-page choice but the page has no such text: the language of the text blocks.
  const blockLang = () => (lang === 'pt-BR' ? 'pt-BR' : 'en');

  const t = (key, vars = {}) => {
    const s = (STRINGS[lang] && STRINGS[lang][key]) ?? STRINGS.en[key] ?? key;
    return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  };

  // A wiki page in the current language: paths are "en path|pt path|es path" (all empty = the wiki's front page).
  // The zh wiki uses the English paths.
  const WIKI_CODE = { en: 'en', 'pt-BR': 'pt', es: 'es', zh: 'zh' };
  const wikiUrl = (en, pt, es) => {
    const p = lang === 'pt-BR' ? pt : lang === 'es' ? es : en;
    return `${WIKI}/${WIKI_CODE[lang]}/${p ? `${p}/` : ''}`;
  };

  const formatMB = (bytes) => `${Math.round(bytes / 1e6).toLocaleString(lang)} MB`;

  const relValues = () => ({
    launcherVersion: release.launcherVersion,
    launcherSize: formatMB(release.launcherBytes),
    launcherShaShort: `${release.launcherSha.slice(0, 4)}…${release.launcherSha.slice(-4)}`,
    linuxSize: formatMB(release.linuxBytes),
    clientVersion: release.clientVersion,
    clientSize: formatMB(release.clientBytes),
    clientInstalled: formatMB(release.clientInstalledBytes)
  });

  /* ------------------------------------------------------------------ */
  /* Rendering                                                          */
  /* ------------------------------------------------------------------ */
  // Chinese needs a CJK face: Noto Sans SC from Google Fonts, added once and only when the page is in zh (the pixel
  // and Rubik fonts stay first in the stacks, home.css adds it after them, so Latin text keeps its look).
  function loadCjkFont() {
    if (document.getElementById('cjk-font')) return;
    const link = document.createElement('link');
    link.id = 'cjk-font';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&display=swap';
    document.head.appendChild(link);
  }

  function applyRelease() {
    const v = relValues();
    $$('[data-rel]').forEach((el) => {
      const key = el.getAttribute('data-rel');
      if (key in v) el.textContent = v[key];
    });
    const sha = $('#launcher-sha');
    if (sha) { sha.textContent = release.launcherSha; sha.title = release.launcherSha; }
    $$('[data-download]').forEach((a) => { a.href = DOWNLOAD_URL; });
    $$('[data-linux]').forEach((a) => { a.href = LINUX_URL; });
    $$('[data-linux-only]').forEach((el) => { el.hidden = !release.linuxPublished; });
    $$('[data-linux-off]').forEach((el) => { el.hidden = release.linuxPublished; });
    markOS();
  }

  function applyStrings() {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
    if (lang === 'zh') loadCjkFont();
    document.title = t(document.body.dataset.title || 'meta.title');
    // Blocks written per language: show the current one; its sections own the plain #anchors.
    $$('[data-lang]').forEach((block) => {
      const shown = block.getAttribute('data-lang') === blockLang();
      block.hidden = !shown;
      $$('[data-anchor]', block).forEach((sec) => {
        const anchor = sec.getAttribute('data-anchor');
        sec.id = shown ? anchor : `${anchor}-${block.getAttribute('data-lang')}`;
      });
    });
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.getAttribute('data-i18n')); });
    // Only our own strings above go through innerHTML.
    $$('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-attr]').forEach((el) => {
      el.getAttribute('data-i18n-attr').split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        el.setAttribute(attr, t(key));
      });
    });
    $$('[data-wiki]').forEach((a) => {
      const [en, pt, es] = a.getAttribute('data-wiki').split('|');
      a.href = wikiUrl(en, pt, es);
    });
    $$('[data-set-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang)));
    const dateFmt = new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
    $$('time[datetime]').forEach((el) => { el.textContent = dateFmt.format(new Date(el.getAttribute('datetime'))); });
  }

  function detectOS() {
    const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    const ua = navigator.userAgent || '';
    if (/win/i.test(platform) || /windows/i.test(ua)) return 'windows';
    // A Linux desktop or a Steam Deck (x86_64); Android and ChromeOS also say "Linux", and get the browser instead.
    if (!/android|cros/i.test(platform + ' ' + ua) && /linux/i.test(platform + ' ' + ua) && !/aarch64|arm/i.test(platform + ' ' + ua)) return 'linux';
    if (/mac|iphone|ipad|ipod|android|linux|cros/i.test(platform + ' ' + ua)) return 'other';
    return 'windows'; // unknown: offer the normal download
  }

  // On Linux, once the Linux launcher is published, the download door gives the Linux package. Elsewhere off Windows,
  // the door says the game is for Windows and points to the browser (the file still downloads if clicked).
  function markOS() {
    const meta = $('#dl-meta');
    const door = $('#dl-door');
    if (!meta || !door) return;
    const os = detectOS();
    const linux = os === 'linux' && release.linuxPublished;
    door.href = linux ? LINUX_URL : DOWNLOAD_URL;
    door.classList.toggle('linux', linux);
    const btn = $('#dl-btn');
    if (btn) btn.textContent = t(linux ? 'linux.btn' : 'door.dl.btn');
    const text = $('#dl-text');
    if (text) text.textContent = t(linux ? 'linux.door' : 'door.dl.text');
    let linuxMeta = $('#dl-meta-linux');
    if (linux && !linuxMeta) {
      linuxMeta = document.createElement('span');
      linuxMeta.id = 'dl-meta-linux';
      linuxMeta.className = 'meta';
      meta.after(linuxMeta);
    }
    meta.hidden = linux;
    if (linuxMeta) {
      linuxMeta.hidden = !linux;
      linuxMeta.textContent = `Linux x86_64 · v${release.launcherVersion} · ${formatMB(release.linuxBytes)}`;
    }
    const other = os === 'other' || (os === 'linux' && !linux);
    meta.classList.toggle('warn', other);
    let note = $('#dl-os-note');
    if (other && !note) {
      note = document.createElement('span');
      note.id = 'dl-os-note';
      note.className = 'meta warn';
      meta.after(note);
    }
    if (note) note.textContent = other ? t('cta.otherOs') : '';
  }

  /* News carousel ---------------------------------------------------- */
  const ICON = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 5v16M8 7h7"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>'
  };
  const imgUrl = (name) => `assets/img/home/${name}.webp`;
  let slideIndex = 0;

  function slidePicture(s) {
    if (s.pending) {
      return `<div class="pic pending">${ICON.camera}<b>${esc(t('carousel.pending'))}</b><span>${esc(t(`slide.${s.key}.pending`))}</span></div>`;
    }
    if (s.lineup) {
      return `<div class="pic lineup">${s.lineup.map((m) => `<img src="${imgUrl(m.img)}" alt="" style="${m.style}" />`).join('')}<div class="floor"></div></div>`;
    }
    const pos = s.pos ? ` style="object-position:${s.pos}"` : '';
    return `<div class="pic${s.fit === 'contain' ? ' contain' : ''}"><img src="${imgUrl(s.img)}" alt="${esc(t(`slide.${s.key}.title`))}"${pos} /></div>`;
  }

  function slideHTML(s, i) {
    const names = s.names ? `<div class="names">${s.names.map(([key, en, pt, es]) => `<a href="${wikiUrl(en, pt, es)}">${esc(t(`name.${key}`))}</a>`).join('')}</div>` : '';
    const cta = s.link ? `<a class="btn" href="${wikiUrl(...s.link)}">${ICON.book}<span>${esc(t(`slide.${s.key}.cta`))}</span></a>` : '';
    return `
      <article class="slide" id="slide-${i}" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${SLIDES.length}">
        ${slidePicture(s)}
        <div class="txt">
          <span class="eyebrow">${esc(t(`slide.${s.key}.tag`))}</span>
          <h3 class="px">${esc(t(`slide.${s.key}.title`))}</h3>
          <p>${esc(t(`slide.${s.key}.text`))}</p>
          ${names}${cta}
        </div>
      </article>`;
  }

  function thumbHTML(s, i) {
    const label = esc(t(`slide.${s.key}.tag`));
    const aria = esc(t('carousel.go', { n: i + 1, title: t(`slide.${s.key}.title`) }));
    if (s.pending) return `<button type="button" class="pend" data-slide="${i}" aria-label="${aria}"><em>${esc(t('carousel.pendingShort'))}</em><span>${label}</span></button>`;
    if (s.lineup) {
      const [a, b] = [s.lineup[0], s.lineup[s.lineup.length - 1]];
      return `<button type="button" data-slide="${i}" aria-label="${aria}"><div class="mini"><img src="${imgUrl(a.img)}" alt="" style="left:18%" /><img src="${imgUrl(b.img)}" alt="" style="left:52%" /></div><span>${label}</span></button>`;
    }
    const style = `background-image:url(${imgUrl(s.img)});background-position:${s.thumbPos || s.pos || 'center'}${s.thumbSize ? `;background-size:${s.thumbSize}` : ''}`;
    return `<button type="button" data-slide="${i}" aria-label="${aria}" style="${style}"><span>${label}</span></button>`;
  }

  function renderCarousel() {
    const stage = $('#carousel-stage');
    if (!stage) return;
    stage.innerHTML = SLIDES.map(slideHTML).join('');
    $('#carousel-dots').innerHTML = SLIDES.map((s, i) => `<button type="button" data-slide="${i}" aria-label="${esc(t('carousel.go', { n: i + 1, title: t(`slide.${s.key}.title`) }))}"></button>`).join('');
    const thumbs = $('#carousel-thumbs');
    thumbs.style.setProperty('--n', String(SLIDES.length));
    thumbs.innerHTML = SLIDES.map(thumbHTML).join('');
    showSlide(slideIndex);
  }

  function showSlide(i) {
    const n = SLIDES.length;
    slideIndex = ((i % n) + n) % n;
    // The slides share one grid cell (the stage keeps the tallest one's height); the others are invisible and inert.
    $$('#carousel-stage .slide').forEach((el, k) => {
      const off = k !== slideIndex;
      el.classList.toggle('off', off);
      el.inert = off;
      if (off) el.setAttribute('aria-hidden', 'true'); else el.removeAttribute('aria-hidden');
    });
    $$('#carousel-dots [data-slide], #carousel-thumbs [data-slide]').forEach((b) => {
      if (Number(b.getAttribute('data-slide')) === slideIndex) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
  }

  function initCarousel() {
    const root = $('#carousel');
    if (!root) return;
    $('#carousel-prev').addEventListener('click', () => showSlide(slideIndex - 1));
    $('#carousel-next').addEventListener('click', () => showSlide(slideIndex + 1));
    root.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-slide]');
      if (b) showSlide(Number(b.getAttribute('data-slide')));
    });
    root.addEventListener('keydown', (e) => {
      if (e.target.closest('a')) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); showSlide(slideIndex - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); showSlide(slideIndex + 1); }
    });
    // Swipe on touch screens.
    let x0 = null;
    const stage = $('#carousel-stage');
    stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 50) showSlide(slideIndex + (dx < 0 ? 1 : -1));
    });
    const fromHash = /^#slide-(\d+)$/.exec(location.hash);
    if (fromHash) slideIndex = Number(fromHash[1]);
  }

  /* Mobile drawer (legal.html) --------------------------------------- */
  function initDrawer() {
    const drawer = $('#mobile-drawer');
    const backdrop = $('#drawer-backdrop');
    const trigger = $('#menu-open');
    if (!drawer || !backdrop || !trigger) return;
    const set = (open) => {
      trigger.setAttribute('aria-expanded', String(open));
      drawer.classList.toggle('translate-x-full', !open);
      drawer.classList.toggle('invisible', !open);
      document.body.classList.toggle('overflow-hidden', open);
      if (open) {
        backdrop.classList.remove('hidden');
        requestAnimationFrame(() => backdrop.classList.remove('opacity-0'));
        $('#menu-close').focus();
      } else {
        backdrop.classList.add('opacity-0');
        setTimeout(() => backdrop.classList.add('hidden'), 200);
      }
    };
    trigger.addEventListener('click', () => set(true));
    $('#menu-close').addEventListener('click', () => { set(false); trigger.focus(); });
    backdrop.addEventListener('click', () => set(false));
    $$('[data-close-drawer]', drawer).forEach((a) => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') { set(false); trigger.focus(); }
    });
    window.matchMedia('(min-width: 1280px)').addEventListener('change', (e) => { if (e.matches) set(false); });
  }

  /* Toast + copy (home) ---------------------------------------------- */
  let toastTimer;
  function toast(msg) {
    const box = $('#toast');
    if (!box) return;
    $('#toast-text').textContent = msg;
    box.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.remove('show'), 2600);
  }

  function initCopy() {
    const btn = $('#copy-sha');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(release.launcherSha);
        toast(t('req.copied'));
      } catch {
        toast(t('req.copyFailed'));
      }
    });
  }

  /* Language --------------------------------------------------------- */
  function render() {
    applyStrings();
    applyRelease();
    if (!isHome) return;
    renderCarousel();
  }

  function setLang(next) {
    lang = next;
    storage.set('opengea.lang', lang);
    render();
  }

  function initLang() {
    // legal.html: one toggle button; the home: a PT | EN switch.
    $('#lang-toggle')?.addEventListener('click', () => setLang(lang === 'pt-BR' ? 'en' : 'pt-BR'));
    $$('[data-set-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.getAttribute('data-set-lang'))));
  }

  /* Live release numbers from GitHub --------------------------------- */
  async function latest(repo) {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) throw new Error(`${repo}: HTTP ${res.status}`);
    return res.json();
  }

  async function refreshRelease() {
    const [launcher, client] = await Promise.allSettled([latest(LAUNCHER_REPO), latest(CLIENT_REPO)]);
    if (launcher.status === 'fulfilled') {
      const r = launcher.value;
      const exe = (r.assets || []).find((a) => a.name === 'ClientLauncher.exe');
      release.launcherVersion = String(r.tag_name || release.launcherVersion).replace(/^v/, '');
      if (exe) {
        release.launcherBytes = exe.size;
        if (typeof exe.digest === 'string' && exe.digest.startsWith('sha256:')) release.launcherSha = exe.digest.slice(7);
      }
      const linux = (r.assets || []).find((a) => a.name === LINUX_ASSET);
      release.linuxPublished = Boolean(linux);
      if (linux) release.linuxBytes = linux.size;
    }
    if (client.status === 'fulfilled') {
      const r = client.value;
      const pkg = (r.assets || []).find((a) => a.name === 'client.zip.enc');
      // Tags can carry a suffix (v0.0.10-r2); the version is the number.
      const m = String(r.tag_name || '').match(/\d+(\.\d+)+/);
      if (m && m[0] !== release.clientVersion) {
        release.clientVersion = m[0];
      }
      if (pkg) release.clientBytes = pkg.size;
    }
    applyRelease();
  }

  /* Boot ------------------------------------------------------------- */
  if (isHome) {
    initCarousel();
    initCopy();
  }
  initDrawer();
  initLang();
  render();
  if (location.hash && !location.hash.startsWith('#slide-')) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  if (isHome) refreshRelease().catch(() => { /* keep the baked-in values */ });
})();
