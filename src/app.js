/* Opengea website: the home page (four doors, news carousel, world grid) and the shared bits of legal.html.
 * No framework, no cookies. The only network calls are to the public GitHub API, for the latest release numbers;
 * when that fails the values baked in below (and in the HTML) stay. */
(() => {
  'use strict';

  const LAUNCHER_REPO = 'launcher-client-dist/launcher';
  const CLIENT_REPO = 'launcher-client-dist/dist';
  const DOWNLOAD_URL = `https://github.com/${LAUNCHER_REPO}/releases/latest/download/ClientLauncher.exe`;
  const WIKI = 'https://wiki.opengea.tech';

  // Fallback release data (launcher v0.3.12, client v0.2.9), refreshed from GitHub on load.
  const release = {
    launcherVersion: '0.3.12',
    launcherBytes: 66417340,
    launcherSha: 'b8d059dba0d003e9bddd8af3f5d1ddd8a75a40c25ad5e3d56153aadb0f10d465',
    clientVersion: '0.2.9',
    clientBytes: 492150977,
    clientInstalledBytes: 786288805
  };

  /* ------------------------------------------------------------------ */
  /* News carousel: one entry per slide, in order. To add or swap a slide, edit this list and its strings
   * (slide.<key>.tag / .title / .text, plus .pending for a slide still waiting for its picture).
   *   img:     a file in assets/img/home/ (no extension); fit 'contain' for a window or portrait shot, pos to crop
   *   lineup:  monster renders standing in a row (wiki renders), each with its place in the picture
   *   pending: true while the game picture is missing: the slide shows a marked grey panel instead
   *   names:   chips linking wiki pages ([label, en path, pt path]); link: the slide's button ([en path, pt path]) */
  const SLIDES = [
    {
      key: 'bosses',
      lineup: [
        { img: 'the-blackhat', style: 'left:3%;height:74%' },
        { img: 'queen-zoe', style: 'left:25%;height:86%' },
        { img: 'the-broodmother', style: 'left:47%;height:46%;bottom:7%' },
        { img: 'the-gardener', style: 'right:4%;height:80%' }
      ],
      names: [
        ['The Blackhat', 'monsters/the-blackhat', 'monstros/o-chapeu-negro'],
        ['Queen Zoe', 'monsters/queen-zoe', 'monstros/rainha-zoe'],
        ['The Broodmother', 'monsters/the-broodmother', 'monstros/a-mae-da-ninhada'],
        ['The Gardener', 'monsters/the-gardener', 'monstros/o-jardineiro']
      ],
      link: ['monsters', 'monstros']
    },
    { key: 'forge', img: 'forge', fit: 'contain', thumbPos: '50% 8%', thumbSize: '150%' },
    { key: 'mounts', pending: true },
    { key: 'cart', pending: true },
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
      'slide.mounts.pending': 'the mounts in game, outdoors in daylight (ideally all three together)',
      'slide.cart.tag': 'Bear Cart',
      'slide.cart.title': 'The Bear Cart',
      'slide.cart.text': 'A bear, a cart and the open road ahead.',
      'slide.cart.pending': 'the bear pulling the cart, outdoors in daylight',
      'slide.houses.tag': 'Houses',
      'slide.houses.title': 'A house of your own',
      'slide.houses.text': 'Houses in the towns of Opengea, waiting for their owners.',
      'slide.analyzers.tag': 'Analyzers',
      'slide.analyzers.title': 'Hunt analyzers',
      'slide.analyzers.text': 'Watch your damage, your loot and your experience per hour while you hunt.',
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
      'req.eyebrow': 'What you need',
      'req.title': 'System requirements',
      'req.lead': 'The launcher and the game client run on Windows. To play in the browser, you install nothing.',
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
      'slide.mounts.pending': 'as montarias no jogo, ao ar livre e de dia (de preferência as três juntas)',
      'slide.cart.tag': 'Carrinho do Urso',
      'slide.cart.title': 'O Carrinho do Urso',
      'slide.cart.text': 'Um urso, um carrinho e a estrada pela frente.',
      'slide.cart.pending': 'o urso puxando o carrinho, ao ar livre e de dia',
      'slide.houses.tag': 'Casas',
      'slide.houses.title': 'Uma casa para chamar de sua',
      'slide.houses.text': 'Casas nas cidades de Opengea, esperando os seus donos.',
      'slide.analyzers.tag': 'Analisadores',
      'slide.analyzers.title': 'Analisadores de caçada',
      'slide.analyzers.text': 'Veja o seu dano, o loot e a experiência por hora enquanto caça.',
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
      'req.eyebrow': 'O que você precisa',
      'req.title': 'Requisitos do sistema',
      'req.lead': 'O launcher e o cliente do jogo rodam no Windows. Para jogar no navegador, não precisa instalar nada.',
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
    }
  };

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

  let lang = (() => {
    const saved = storage.get('opengea.lang');
    if (saved && STRINGS[saved]) return saved;
    return (navigator.language || 'en').toLowerCase().startsWith('pt') ? 'pt-BR' : 'en';
  })();

  const t = (key, vars = {}) => {
    const s = (STRINGS[lang] && STRINGS[lang][key]) ?? STRINGS.en[key] ?? key;
    return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  };

  // A wiki page in the current language: paths are "en path|pt path" (both empty = the wiki's front page).
  const wikiUrl = (en, pt) => {
    const p = lang === 'en' ? en : pt;
    return `${WIKI}/${lang === 'en' ? 'en' : 'pt'}/${p ? `${p}/` : ''}`;
  };

  const formatMB = (bytes) => `${Math.round(bytes / 1e6).toLocaleString(lang)} MB`;

  const relValues = () => ({
    launcherVersion: release.launcherVersion,
    launcherSize: formatMB(release.launcherBytes),
    launcherShaShort: `${release.launcherSha.slice(0, 4)}…${release.launcherSha.slice(-4)}`,
    clientVersion: release.clientVersion,
    clientSize: formatMB(release.clientBytes),
    clientInstalled: formatMB(release.clientInstalledBytes)
  });

  /* ------------------------------------------------------------------ */
  /* Rendering                                                          */
  /* ------------------------------------------------------------------ */
  function applyRelease() {
    const v = relValues();
    $$('[data-rel]').forEach((el) => {
      const key = el.getAttribute('data-rel');
      if (key in v) el.textContent = v[key];
    });
    const sha = $('#launcher-sha');
    if (sha) { sha.textContent = release.launcherSha; sha.title = release.launcherSha; }
    $$('[data-download]').forEach((a) => { a.href = DOWNLOAD_URL; });
  }

  function applyStrings() {
    document.documentElement.lang = lang;
    document.title = t(document.body.dataset.title || 'meta.title');
    // Blocks written per language: show the current one; its sections own the plain #anchors.
    $$('[data-lang]').forEach((block) => {
      const shown = block.getAttribute('data-lang') === lang;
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
      const [en, pt] = a.getAttribute('data-wiki').split('|');
      a.href = wikiUrl(en, pt);
    });
    $$('[data-set-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang)));
    const dateFmt = new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
    $$('time[datetime]').forEach((el) => { el.textContent = dateFmt.format(new Date(el.getAttribute('datetime'))); });
  }

  function detectOS() {
    const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    const ua = navigator.userAgent || '';
    if (/win/i.test(platform) || /windows/i.test(ua)) return 'windows';
    if (/mac|iphone|ipad|ipod|android|linux|cros/i.test(platform + ' ' + ua)) return 'other';
    return 'windows'; // unknown: offer the normal download
  }

  // Off Windows, the download door says so and points to the browser (the file still downloads if clicked).
  function markOS() {
    const meta = $('#dl-meta');
    if (!meta) return;
    const other = detectOS() === 'other';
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
    const names = s.names ? `<div class="names">${s.names.map(([label, en, pt]) => `<a href="${wikiUrl(en, pt)}">${esc(label)}</a>`).join('')}</div>` : '';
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
  const isHome = Boolean($('#carousel'));

  function render() {
    applyStrings();
    applyRelease();
    if (!isHome) return;
    renderCarousel();
    markOS();
  }

  function setLang(next) {
    lang = next;
    storage.set('opengea.lang', lang);
    render();
  }

  function initLang() {
    // legal.html: one toggle button; the home: a PT | EN switch.
    $('#lang-toggle')?.addEventListener('click', () => setLang(lang === 'en' ? 'pt-BR' : 'en'));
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
