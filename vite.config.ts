import { defineConfig } from 'vite';
import { configDefaults } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { existsSync, readFileSync } from 'node:fs';
import { versaoDoApk71 } from './scripts/build/versaoDoApk71.mjs';

type InfoDeModulo = { importedIds: readonly string[] } | null;
const BASE = new Map<string, boolean>();
const CAMADA_DE_CIMA = /[\\/]src[\\/]motor[\\/](conteudo[\\/]|ano\.ts|acoes\.ts|fachada\.ts|save\.ts|criacao\.ts)/;
/** Um módulo do motor é da camada de base se tudo o que ele importa (em tempo de execução) é catálogo ou base também. */
const DADOS_75 = /[\\/]src[\\/]motor[\\/](dados75[\\/]|dados[\\/]veiculos75\.ts)/;
/**
 * ERAS v4 · uma FOLHA PURA: um módulo do motor que não importa nada em tempo de execução (só tipos, apagados no build). Um
 * pacote feito só de folhas não importa pacote nenhum — não pode entrar em ciclo, fique onde ficar no grafo. É a saída
 * estrutural para os catálogos (o pacote dos catálogos estava a 0,7 kB do limite de 800 kB na v3): cada catálogo puro,
 * novo ou antigo, cai sozinho no pacote das folhas, sem lista de nomes para manter.
 */
function ehFolhaPura(id: string, info: (id: string) => InfoDeModulo): boolean {
  const m = info(id);
  // VIDA 75: importar só os itens novos (`dados75`, puros e embaixo de tudo) não tira o catálogo das folhas.
  return !!m && m.importedIds.every(d => DADOS_75.test(d));
}
function ehBase(id: string, info: (id: string) => InfoDeModulo, visitando = new Set<string>()): boolean {
  const ja = BASE.get(id);
  if (ja !== undefined) return ja;
  if (CAMADA_DE_CIMA.test(id) || visitando.has(id)) return false;
  visitando.add(id);
  const m = info(id);
  const r = !!m && m.importedIds.every(d => /[\\/]src[\\/]motor[\\/]dados[\\/]/.test(d) || (/[\\/]src[\\/]motor[\\/]/.test(d) && ehBase(d, info, visitando)));
  visitando.delete(id);
  BASE.set(id, r);
  return r;
}

// https://vitejs.dev/config/
export default defineConfig({
  // Caminhos RELATIVOS nos assets gerados.
  //
  // O padrão do Vite ('/') emite <script src="/assets/index-xxxx.js">, que só
  // resolve se o jogo estiver na raiz do domínio. O itch.io serve cada projeto
  // HTML5 de um subdiretório com hash (algo como
  // https://html-classic.itch.zone/html/<id>/index.html) dentro de um iframe,
  // então um caminho absoluto aponta para a raiz do CDN e o jogo abre em tela
  // branca — o HTML carrega, o JS 404.
  //
  // './' torna o pacote independente de onde ele é servido: itch.io, um
  // subdiretório qualquer, ou até `file://` para conferência local. Não afeta
  // `npm run dev`, que continua servindo da raiz.
  base: './',
  plugins: [
    react(),
    // VIDA 71: `versao.json`, o que o app Android pergunta ao site. `apk` é a versão de dentro do APK publicado (lida do
    // próprio arquivo): enquanto o APK novo não estiver junto, o aviso não chama ninguém para um arquivo velho.
    {
      name: 'vida-versao71', apply: 'build',
      generateBundle() {
        const versao = /VERSAO_ATUAL = '([\d.]+)'/.exec(readFileSync('src/ui/novidadesVersao.ts', 'utf8'))?.[1];
        const apk = existsSync('public/android/vida.apk') ? versaoDoApk71(readFileSync('public/android/vida.apk')) : null;
        this.emitFile({ type: 'asset', fileName: 'versao.json', source: JSON.stringify({ versao, ...(apk ? { apk } : {}) }) });
      }
    },
    // PWA offline (docs/notas/PWA-OFFLINE.md). `generateSW`: o service worker é só precache + navegação — nada de
    // lógica própria que justificasse escrever um (injectManifest). O registro é nosso (ui/pwa/registrar.ts):
    // silencioso, fora de iframes (itch.io) e com AVISO de versão nova ('prompt') — nunca recarrega no meio de um ano.
    VitePWA({
      strategies: 'generateSW',
      registerType: 'prompt',
      injectRegister: false,
      // Os ícones e o manifesto já entram pelo globPatterns abaixo; incluí-los de novo duplicaria entradas no precache.
      includeManifestIcons: false,
      manifest: {
        id: './',
        name: 'VIDA',
        short_name: 'VIDA',
        description: 'VIDA — simulador de vida brasileiro. Pequenas escolhas, grandes histórias.',
        lang: 'pt-BR',
        dir: 'ltr',
        // Relativos ao manifesto: servem na raiz (Netlify) e num subdiretório qualquer.
        start_url: './',
        scope: './',
        display: 'standalone',
        // VIDA 31: a moldura do app (branca no tema claro) (REWORK 6.5: no app aberto, a cor da barra segue o tema — ui/tema.ts).
        theme_color: '#ffffff',
        background_color: '#f2f4f7',
        categories: ['games', 'entertainment'],
        icons: [
          { src: 'icones/icone-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icones/icone-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icones/icone-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        // TUDO o que o build gera entra no precache — o app, cada pacote sob demanda (o motor e os que vierem), o
        // CSS, as fontes e os ícones: depois da primeira visita, uma vida inteira roda sem rede.
        globPatterns: ['**/*.{js,css,html,woff2,woff,ttf,png,svg,jpg,jpeg,webp,ico,json}'],
        globIgnores: ['versao.json'],
        // Os pacotes do motor ficam perto do limite de aviso (800 kB): folga para eles e para os catálogos novos.
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        // 'prompt': a versão nova espera o jogador (sem skipWaiting/clientsClaim automáticos).
        skipWaiting: false,
        clientsClaim: false
      },
      devOptions: { enabled: false }
    })
  ],
  // REWORK 2: o pacote único passou de 1,8 MB (o motor é ~70% dele). Agora a
  // primeira tela carrega só o React e a interface inicial; o motor e as telas
  // do jogo vêm sob demanda (`ui/motor.ts`, `ui/util/sobDemanda.tsx`), logo em
  // seguida. O React fica num pacote próprio (muda pouco: o navegador guarda);
  // o motor, em três por camada — sistemas, conteúdo (os textos, com o que os
  // orquestra) e dados (os catálogos) —, sem ciclos, que carregam em paralelo. O limite de aviso não foi
  // aumentado.
  build: {
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks(id: string, { getModuleInfo }) {
          if (/node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react';
          // ATT Mundo: cada região do mundo é um pacote próprio, carregado sob demanda (`motor/mundo/carregar`) e guardado
          // pelo service worker. Um país novo engorda só o pacote da região dele — nunca o motor. O Brasil fica na base.
          const regiao = /[\\/]src[\\/]motor[\\/]mundo[\\/]paises[\\/]([a-z-]+)\.ts$/.exec(id);
          if (regiao && regiao[1] !== 'br') return `mundo-${regiao[1]}`;
          // O conteúdo (os textos) e o que o orquestra (o ano, as ações, a fachada, a relevância das telas) ficam
          // juntos: são eles que importam o conteúdo, e o conteúdo importa os sistemas — sem ciclo entre pacotes.
          // ATT Mundo (o pacote do conteúdo chegou a 792 kB): os TEXTOS — o catálogo de acontecimentos e os sistemas que só
          // eles e as ações usam (entrevista, cuidados, interações, experiências...) — vão para um pacote próprio, abaixo
          // do que os orquestra (o ano, as ações, a fachada, o save, o nascimento). Nenhum deles importa a camada de cima
          // (só tipos): sem ciclo, e os dois pacotes com folga, sem aumentar o limite.
          // REWORK 4: os sistemas novos que só a camada de cima chama (as ações, o ano, as telas) — os gestos com as pessoas,
          // os pertences e os presentes, a rede social, a vida estudantil — vão com os textos: o pacote dos sistemas não cresce.
          // FIX pós-REWORK 4: os verbos novos (as redes sociais, o estresse lido, o que se faz junto, na formação e no
          // trabalho) num pacote próprio, ENTRE os sistemas e os textos: importam só os sistemas (e a base); os textos, as
          // ações, o ano e as telas os importam. Sem ciclo, e nenhum dos dois pacotes grandes cresce.
          // REWORK 9: a agenda da semana (horários, conflitos, presença) vai com os verbos: só o ano, as ações e as telas a
          // chamam — e ela se registra em `compromissos` (que está embaixo) para dizer o conflito de horário de uma proposta.
          // VIDA 13 · Fama: o núcleo do reconhecimento (as origens, os marcos, a imagem, o que o mundo devolve) — só o ano, o
          // save, os acontecimentos e as telas o importam; ele só importa os sistemas e a base. Pacote próprio, sem ciclo.
          // VIDA 14: cada frente nova mora num diretório próprio e vira um pacote próprio. Os sistemas e textos da frente
          // (`motor/v14/<frente>/`) ficam ACIMA dos sistemas e da base (só os importam) e ABAIXO de quem os chama (o ano, as
          // ações, o save, os textos, as telas). Os catálogos puros (`motor/dados14/<frente>/`, só imports de tipo) ficam
          // embaixo de tudo. Nenhum pacote antigo cresce, e nenhum módulo de baixo importa um de cima: sem ciclo.
          const v14 = /[\\/]src[\\/]motor[\\/]v14[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v14) return `motor14-${v14[1]}`;
          const d14 = /[\\/]src[\\/]motor[\\/]dados14[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (d14) return `dados14-${d14[1]}`;
          // VIDA 15: a mesma regra (motor/v15/<frente> → motor15-<frente>; motor/dados15/<frente> → dados15-<frente>).
          const v15 = /[\\/]src[\\/]motor[\\/]v15[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v15) return `motor15-${v15[1]}`;
          const d15 = /[\\/]src[\\/]motor[\\/]dados15[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (d15) return `dados15-${d15[1]}`;
          // VIDA 16: a mesma regra (motor/v16/<frente> → motor16-<frente>; motor/dados16/<frente> → dados16-<frente>).
          const v16 = /[\\/]src[\\/]motor[\\/]v16[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v16) return `motor16-${v16[1]}`;
          const d16 = /[\\/]src[\\/]motor[\\/]dados16[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (d16) return `dados16-${d16[1]}`;
          // VIDA 17: a mesma regra (motor/v17/<frente> → motor17-<frente>; motor/dados17/<frente> → dados17-<frente>).
          const v17 = /[\\/]src[\\/]motor[\\/]v17[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v17) return `motor17-${v17[1]}`;
          const d17 = /[\\/]src[\\/]motor[\\/]dados17[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (d17) return `dados17-${d17[1]}`;
          // VIDA 18: o campo, as apostas e os acontecimentos num pacote só (motor18) e os catálogos puros em dados18.
          // ERAS HISTÓRICAS: os dados da época (acontecimentos, cultura) e o motor do ano histórico num pacote próprio, acima
          // dos sistemas e do mundo; a base (`eras/base`: séries, moedas, tecnologias, o contexto) fica com quem a importa.
          // ERAS v3: cada país com época é um pacote próprio de dados (`eras/paises/<id>/`), carregado sob demanda; o ano histórico
          // dos outros países (`eras/v3`) vai com o motor da época.
          const eraPais = /[\\/]src[\\/]motor[\\/]eras[\\/]paises[\\/]([a-z]+)[\\/]/.exec(id);
          if (eraPais) return `eras-${eraPais[1]}`;
          if (/[\\/]src[\\/]motor[\\/]eras[\\/](dados[\\/]|v3[\\/]|v4[\\/]|ano\.ts)/.test(id)) return 'motor-eras';
          // A base histórica (só dados e funções puras, sem import de nenhum pacote do motor): pacote próprio, embaixo de tudo.
          if (/[\\/]src[\\/]motor[\\/]eras[\\/]base[\\/]/.test(id)) return 'eras-base';
          if (/[\\/]src[\\/]motor[\\/]v18[\\/]/.test(id)) return 'motor18';
          // VIDA 19: as vidas próprias dos NPCs e a VIDA Conectada (motor/v19/<frente> → motor19-<frente>); tipos em dados19.
          const v19 = /[\\/]src[\\/]motor[\\/]v19[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v19) return `motor19-${v19[1]}`;
          if (/[\\/]src[\\/]motor[\\/]dados19[\\/]/.test(id)) return 'dados19';
          // VIDA 20: a mesma regra (motor/v20/<frente> → motor20-<frente>; os catálogos e tipos puros em dados20).
          const v20 = /[\\/]src[\\/]motor[\\/]v20[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v20) return `motor20-${v20[1]}`;
          // VIDA 41: o pacote `motor` chegou a 798,8 kB. As equipes fundadas (v32) só são importadas pela camada de cima (o ano,
          // as ações, o save) e pela interface: vão para um pacote próprio, acima do motor, como as frentes da v14 e da v20.
          const v32 = /[\\/]src[\\/]motor[\\/]v32[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v32) return `motor32-${v32[1]}`;
          // VIDA 41: clube por dentro, torcida com peso, política além dos cargos eleitos — tudo num pacote próprio, acima do
          // motor (cada sistema se registra ao ser avaliado; `sistemas/extrasCarregar41` os carrega junto do motor).
          if (/[\\/]src[\\/]motor[\\/](v41[\\/]|dados41[\\/]|sistemas[\\/]extrasCarregar41\.ts)/.test(id)) return 'motor-extras41';
          // VIDA 42: esportes e artes a fundo — o mesmo molde, num pacote próprio.
          if (/[\\/]src[\\/]motor[\\/](v42[\\/]|sistemas[\\/]extrasCarregar42\.ts)/.test(id)) return 'motor-extras42';
          if (/[\\/]src[\\/]motor[\\/](v43[\\/]|sistemas[\\/]extrasCarregar43\.ts)/.test(id)) return 'motor-extras43';
          if (/[\\/]src[\\/]motor[\\/](v44[\\/]|sistemas[\\/]extrasCarregar44\.ts)/.test(id)) return 'motor-extras44';
          // VIDA 53: os sistemas que só o `extrasCarregar53` (e as telas) importam ficam num pacote próprio, acima do motor.
          // Sem esta regra, o bicho (que usa um nome da v42) caiu na base (`motor-dados`) e fechou o ciclo motor-dados →
          // motor-extras42 → motor25-esports → motor-dados: o site abria em branco ("Cannot access before initialization").
          // Ficam de fora o que a camada de baixo importa (a memória, as vagas, os medidores, a fama, as crises, os tipos e o
          // partido, que os acontecimentos da política usam).
          if (/[\\/]src[\\/]motor[\\/](sistemas[\\/]extrasCarregar53\.ts|v53[\\/](garagem53|registroOficios53|tecnico[\\/]selecao53|politica[\\/](pastas53|partido53)|laco[\\/](laco53|vontades53)|torcida[\\/]torcida53|mesa[\\/]mesa53b?|oficio[\\/]oficio53b?|velhice[\\/]velhice53|arte[\\/]obra53|bicho[\\/]bicho53|carnaval[\\/]carnaval53|espaco[\\/]astronauta53)\.ts)/.test(id)) return 'motor-extras53';
          // VIDA 66: o rumo (agência, estrada) fica com quem ele chama; os pedidos do filho são uma folha. Em qualquer outro
          // pacote, fechavam o ciclo com `motor-dados` e o site abria em branco.
          if (/[\\/]src[\\/]motor[\\/]v66[\\/](esporte[\\/](seletiva66|alvosTorcida66|tipos66)|trabalho[\\/]tiposPlano66)\.ts/.test(id)) return 'motor-catalogos';
          if (/[\\/]src[\\/]motor[\\/]sistemas[\\/]extrasCarregar66\.ts/.test(id) || /[\\/]src[\\/]motor[\\/]v66[\\/](rumo66\.ts|esporte[\\/]|trabalho[\\/]|dinheiro[\\/](?!regras66))/.test(id)) return 'motor-extras57';
          if (/[\\/]src[\\/]motor[\\/]v57[\\/]familia[\\/]pedidos66\.ts/.test(id)) return 'motor-catalogos';
          // VIDA 65: o conteúdo novo do laço, da mesa do atleta e do ENEM/esperas só é importado pelo `extrasCarregar64` e pelas telas;
          // no pacote base ele puxava o laço (v44/v53) para baixo e fechava o ciclo motor-patrimonio → motor → motor-extras44.
          if (/[\\/]src[\\/]motor[\\/](sistemas[\\/]extrasCarregar64\.ts|v66[\\/]oficio66\.ts|v64[\\/](enem64|esperas64)\.ts|v65[\\/](vontades65|acoesLaco65|mesa65)\.ts)/.test(id)) return 'motor-extras53';
          // VIDA 54: o mesmo molde — tudo o que mora em `v54/` só é importado pelo `extrasCarregar54` e pelas telas.
          // VIDA 55: o que só o `extrasCarregar53` e as telas importam fica em cima, com os da 53; os dados puros do crime e da
          // torcida descem para os dados (a tela final e os caminhos leem); o resto fica junto de quem o chama. Sem isto, o
          // motor importava os pacotes de cima e o jogo abria em branco. Conferir: node scripts/pacotes-ciclo.mjs
          if (/[\\/]src[\\/]motor[\\/]v55[\\/](arte|ponte)[\\/]/.test(id)) return 'motor-extras53';
          if (/[\\/]src[\\/]motor[\\/](v40[\\/]crime[\\/]dados40|dados40[\\/]cargosTorcida40|v55[\\/](legado[\\/]guardar55|buscaParecida55))\.ts/.test(id)) return 'motor-dados';
          if (/[\\/]src[\\/]motor[\\/]v55[\\/]crime[\\/]/.test(id)) return 'motor-extras40';
          if (/[\\/]src[\\/]motor[\\/]v55[\\/]legado[\\/]legado55\.ts/.test(id)) return 'motor-carreira';
          if (/[\\/]src[\\/]motor[\\/]v55[\\/]rumos[\\/]portas55\.ts/.test(id)) return 'motor-acontecimentos';
          if (/[\\/]src[\\/]motor[\\/]v55[\\/]rumos[\\/]/.test(id)) return 'motor26-carreira';
          if (/[\\/]src[\\/]motor[\\/]v55[\\/]legado[\\/]fim55\.ts/.test(id)) return 'motor-extras53';
          if (/[\\/]src[\\/]motor[\\/](v54[\\/]|sistemas[\\/]extrasCarregar54\.ts)/.test(id)) return 'motor-extras54';
          // VIDA 56: o mesmo molde da 54 (os módulos de `v56/` só são importados pelo `extrasCarregar56` e pelas telas).
          // O que o pacote-base lê da 56 vai com quem o lê (como na 55): o legado com a carreira, os caminhos com a busca.
          if (/[\\/]src[\\/]motor[\\/]v56[\\/]legado56\.ts/.test(id)) return 'motor-carreira';
          if (/[\\/]src[\\/]motor[\\/]v56[\\/]rumos56\.ts/.test(id)) return 'motor26-carreira';
          if (/[\\/]src[\\/]motor[\\/](v56[\\/]|sistemas[\\/]extrasCarregar56\.ts)/.test(id)) return 'motor-extras56';
          // VIDA 57: o mesmo molde da 56. Os dados (`dados57/`) são folhas que o pacote-base lê (os ramos de negócio): pacote
          // próprio, abaixo de todos. O link da vida e o desafio são folhas que a tela inicial abre antes do motor. O modo
          // rápido vai com quem o chama (a fachada, o ano e as ações). O resto de `v57/` só é importado pelo
          // `extrasCarregar57` e pelas telas. Sem estas regras o empacotador espalhava os módulos da 57 pelos pacotes do
          // motor e o jogo não abria ("Cannot access ... before initialization").
          // VIDA 75: os itens novos são dados puros (só imports de tipo) e a base histórica (`eras-base`) e os catálogos os usam ao ser
          // avaliados: pacote próprio, embaixo de todos. Dentro de outro pacote, fecham um ciclo e o jogo não abre.
          if (DADOS_75.test(id)) return 'dados75';
          // VIDA 76: as conquistas são uma folha que a tela inicial lê antes do motor; as peças delas entram nos catálogos ao serem avaliadas.
          if (/[\\/]src[\\/]motor[\\/]dados76[\\/]conquistas76\.ts/.test(id)) return 'conquistas76';
          if (/[\\/]src[\\/]motor[\\/]dados76[\\/]premios76\.ts/.test(id)) return 'dados75';
          if (/[\\/]src[\\/]motor[\\/]dados57[\\/]/.test(id)) return 'dados57';
          if (/[\\/]src[\\/]motor[\\/]v57[\\/]link[\\/](codigo57|desafio57)\.ts/.test(id)) return 'link57';
          if (/[\\/]src[\\/]motor[\\/]v57[\\/]rapido[\\/]/.test(id)) return 'motor-conteudo';
          if (/[\\/]src[\\/]motor[\\/](v57[\\/]|sistemas[\\/]extrasCarregar57\.ts)/.test(id)) return 'motor-extras57';
          // VIDA 59: o mesmo molde da 57 (os módulos de `v59/` só são importados pelo `extrasCarregar59` e pelas telas).
          // Sem esta regra o empacotador os espalhou pelos pacotes do motor e o jogo abriu em branco no pacote servido.
          if (/[\\/]src[\\/]motor[\\/](v59[\\/]|sistemas[\\/]extrasCarregar59\.ts)/.test(id)) return 'motor-extras59';
          // VIDA 69: só o `extrasCarregar69` e as telas importam `v69/`. O "E se?" chama o motor inteiro: pacote próprio, no topo.
          if (/[\\/]src[\\/]motor[\\/](v69[\\/]|sistemas[\\/]extrasCarregar69\.ts)/.test(id)) return 'motor-extras69';
          // VIDA 71: a montagem das Vidas Desafio chama a da 71 e é chamada por ela: fica lá, para os dois pacotes não fecharem ciclo.
          if (/[\\/]src[\\/]motor[\\/]v70[\\/]desafios70\.ts/.test(id)) return 'motor-extras71';
          // VIDA 70: o mesmo molde da 69 (só o `extrasCarregar70` e as telas sob demanda importam `v70/`).
          // O livro e as conquistas leem os pacotes de cima (o ofício, os objetivos, o legado) e só as telas os chamam.
          if (/[\\/]src[\\/]motor[\\/](sistemas[\\/](livroDaVida70|conquistas70)|v55[\\/]legado[\\/]fim55)\.ts/.test(id)) return 'motor-livro70';
          if (/[\\/]src[\\/]motor[\\/](v70[\\/]|sistemas[\\/]extrasCarregar70\.ts)/.test(id)) return 'motor-extras70';
          // VIDA 71: `extrasTodos71` importa todos os pacotes de conteúdo; fora daqui cairia em `motor` e a abertura baixaria tudo.
          // VIDA 71: o ambiente do trabalho é lido pelos dados, pela carreira e pelos acontecimentos; em `motor-textos`, trazia 800 KB à abertura.
          if (/[\\/]src[\\/]motor[\\/]sistemas[\\/]ambiente\.ts/.test(id)) return 'motor-dados';
          // VIDA 71: duas folhas que o motor básico lê ficam com quem as usa; dentro de `motor-extras71`, puxariam o pacote
          // inteiro (e, por ele, quase todo o jogo) para a abertura.
          if (/[\\/]src[\\/]motor[\\/]v71[\\/]desafiosLer71\.ts/.test(id)) return 'motor';
          if (/[\\/]src[\\/]motor[\\/]v71[\\/]dados[\\/]nomesFora71\.ts/.test(id)) return 'motor-nomes71';
          // VIDA 71: o mesmo molde da 70 (só o `extrasCarregar71` e as telas sob demanda importam `v71/`).
          if (/[\\/]src[\\/]motor[\\/](v71[\\/]|sistemas[\\/](extrasCarregar71|extrasTodos71)\.ts)/.test(id)) return 'motor-extras71';
          // VIDA 73: a lista de viagens só é importada pela tela sob demanda; ela lê `v57/` e as experiências. Pacote próprio, no topo.
          if (/[\\/]src[\\/]motor[\\/]v73[\\/]/.test(id)) return 'motor-viagens73';
          // VIDA 74: o passado e as conversas das Vidas Desafio vão com quem as usa (sem regra, caíam em `motor`, que está embaixo).
          // VIDA 74: o ecossistema das empresas em pacote próprio; o conteúdo de cada tipo, num arquivo só dele, buscado quando a tela abre.
          const eco = /[\\/]src[\\/]motor[\\/]v74[\\/]empresa[\\/]dados[\\/]([a-z_0-9]+)\.ts/.exec(id);
          if (eco) return `eco74-${eco[1]}`;
          if (/[\\/]src[\\/]motor[\\/]v74[\\/]empresa[\\/]/.test(id)) return 'motor-eco74';
          if (/[\\/]src[\\/]motor[\\/]v74[\\/]/.test(id)) return 'motor-extras71';
          // VIDA 72: o mesmo molde (só o `extrasCarregar72` e as telas sob demanda importam `v72/`).
          if (/[\\/]src[\\/]motor[\\/](v72[\\/]|sistemas[\\/]extrasCarregar72\.ts)/.test(id)) return 'motor-extras72';
          if (/[\\/]src[\\/]motor[\\/]dados20[\\/]/.test(id)) return 'dados20';
          // VIDA 21: a mesma regra (motor/v21/<frente> → motor21-<frente>; os catálogos e as falas em dados21-<frente>).
          const v21 = /[\\/]src[\\/]motor[\\/]v21[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v21) return `motor21-${v21[1]}`;
          const d21 = /[\\/]src[\\/]motor[\\/]dados21[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (d21) return `dados21-${d21[1]}`;
          // VIDA 22: a mesma regra (motor/v22/<frente> → motor22-<frente>; os catálogos em dados22-<frente>).
          const v22 = /[\\/]src[\\/]motor[\\/]v22[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v22) return `motor22-${v22[1]}`;
          const d22 = /[\\/]src[\\/]motor[\\/]dados22[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (d22) return `dados22-${d22[1]}`;
          // VIDA 23: a mesma regra (motor/v23/<frente> → motor23-<frente>). `v23/corpo` é folha (sem importações): a identidade,
          // o save, as ações e as telas o leem sem ciclo; `v23/acao` (a ação de mudar o corpo) fica acima do motor.
          const v23 = /[\\/]src[\\/]motor[\\/]v23[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v23) return `motor23-${v23[1]}`;
          // VIDA 24: idem (motor/v24/<frente> → motor24-<frente>); `v24/corpo` é folha como `v23/corpo`.
          const v24 = /[\\/]src[\\/]motor[\\/]v24[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v24) return `motor24-${v24[1]}`;
          // VIDA 25: idem (motor/v25/<frente> → motor25-<frente>): os e-sports.
          const v25 = /[\\/]src[\\/]motor[\\/]v25[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v25) return `motor25-${v25[1]}`;
          // VIDA 30: idem (motor/v30/<frente> → motor30-<frente>): o meio famoso.
          const v30 = /[\\/]src[\\/]motor[\\/]v30[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v30) return `motor30-${v30[1]}`;
          // VIDA 32: idem (motor/v31/<frente> → motor31-<frente>): a organização de e-sports do dono.
          const v31 = /[\\/]src[\\/]motor[\\/]v31[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v31) return `motor31-${v31[1]}`;
          // VIDA 33: idem (motor/v33/<frente> → motor33-<frente>): o que todo dono de time usa (a identidade visual, os
          // patrocínios). Folhas: só importam o rng e os tipos.
          const v33 = /[\\/]src[\\/]motor[\\/]v33[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v33) return `motor33-${v33[1]}`;
          // VIDA 27: idem (motor/v27/<frente> → motor27-<frente>): a saúde mental.
          const v27 = /[\\/]src[\\/]motor[\\/]v27[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v27) return `motor27-${v27[1]}`;
          // VIDA 26: idem (motor/v26/<frente> → motor26-<frente>): o corpo (capacidades, folha), o catálogo dos atributos
          // esportivos (folha), as ocupações do pós-carreira (folha) e os caminhos (pós-carreira e trajetórias).
          const v26 = /[\\/]src[\\/]motor[\\/]v26[\\/]([a-z0-9]+)[\\/]/.exec(id);
          if (v26) return `motor26-${v26[1]}`;
          if (/[\\/]src[\\/]motor[\\/]dados18[\\/]/.test(id)) return 'dados18';
          if (/[\\/]src[\\/]motor[\\/]sistemas[\\/]reconhecimento13\.ts/.test(id)) return 'motor-fama';
          if (/[\\/]src[\\/]motor[\\/]sistemas[\\/](redes|leituraDoEstresse|juntos|naFormacao|noOficio|microcenas|prisao|mundoVivo|agenda|avaliacaoDaRotina|convivio|apostas|ecos|seguroDesemprego|indiretos|afetos|fama|pedidosDaCrianca|afetosAdultos|casamento|convivio126|casaNoDia|viagens126)\.ts/.test(id)) return 'motor-vida';
          // REWORK 10: o pacote dos textos estava a ~50 kB do limite e a Fase F traz muitos acontecimentos. Os conteúdos novos
          // (a margem, os acontecimentos do REWORK 10) e as peças que todo conteúdo usa (a base, os efeitos, os papéis, os
          // textos locais) vão para um pacote próprio, ABAIXO dos textos: eles só importam sistemas e dados; os textos os
          // importam. Sem ciclo, e o pacote dos textos volta a ter folga sem aumentar o limite.
          if (/[\\/]src[\\/]motor[\\/]conteudo[\\/](base|efeitos|papeis|local|narracao|margem|submundo|aliancas|possibilidades|acontecimentos[a-zA-Z0-9]*)\.ts/.test(id)) return 'motor-acontecimentos';
          if (/[\\/]src[\\/]motor[\\/](conteudo[\\/]|sistemas[\\/](entrevista|cuidados|usos|busca|estilo|independencia|pausa|empregabilidade|interacoes|experiencias|autoria|gestos|pertences|presentes|vidaEstudantil|estetica|conversas|conflitos)\.ts)/.test(id)) return 'motor-textos';
          // VIDA 32: o dia a dia do técnico (só as ações e a prancheta o chamam) vai com as ações — o pacote `motor` não cresce.
          if (/[\\/]src[\\/]motor[\\/](ano\.ts|acoes\.ts|fachada\.ts|sistemas[\\/]relevancia\.ts|sistemas[\\/]desfecho13\.ts|sistemas[\\/]acoesDoTecnico32\.ts)/.test(id)) return 'motor-conteudo';
          // REWORK 3: o que só a camada de cima usa (salvar, nascer, as ações de cuidado, de estilo, de busca, a
          // entrevista, a leitura da independência) vai com ela — o pacote dos sistemas volta a caber no limite, sem ciclo.
          // FIX 3.1: as interações com pessoas, as experiências e a autoria (só as ações e as telas as chamam) também.
          if (/[\\/]src[\\/]motor[\\/](save\.ts|criacao\.ts)/.test(id)) return 'motor-conteudo';
          // Pacote pós-playtest: as situações de carreira e o uso da visibilidade num pacote próprio — o conteúdo (e o ano)
          // os chamam; eles só chamam os sistemas. Sem ciclo, e os dois pacotes de cima seguem abaixo do limite.
          // Generalização de carreiras: o legado (as trajetórias da vida) e a retrospectiva, que só a tela e o fim da vida
          // leem; e a família, as iniciativas, o ilícito e a pessoa, que só o ano, as ações e as interações chamam — o pacote
          // dos sistemas volta a caber no limite. Nenhum deles importa a camada de cima: sem ciclo.
          // Carreira de técnico 2.0: o banco (`tecnico`) vai junto — só o ano, as situações, o legado e a tela o chamam.
          // Sucessão (pacote pré-América do Sul): a partilha e a troca de protagonista leem o legado e a retrospectiva; só a
          // fachada (a tela do legado) e a família a chamam — vai com elas, sem ciclo.
          // REWORK 11: as cenas que lembram (`situacoesMemoria`, que lê o banco do técnico) e as de arte só as situações chamam.
          // REWORK 12.25: o Submundo vivo (a carreira, as contas por fora, as encomendas, os contatos, as organizações, a
          // Justiça por etapas e o roteador das ações) vai junto: só importa os sistemas e a base; quem o chama está acima.
          if (/[\\/]src[\\/]motor[\\/]sistemas[\\/](situacoes|situacoesMemoria|situacoesArte|situacoes125|situacoes126|situacoesEsports28|tecnico|visibilidade|legado|retrospectiva|familia|iniciativas|ilicito|pessoa|sucessao|tribunal|margem|submundo|clandestinos|paralelos|porFora|carreiraCriminal|encomendas|redeCriminal|faccoes|defesa|acoesDoCrime|relatoDoCrime|corrupcaoJudicial|servicosPorFora|bensDoCrime|conflitosCriminais|poderInterno|mercadoCriminal|vidaDupla)\.ts/.test(id)) return 'motor-carreira';
          // REWORK 10.6 · M1: o pacote dos sistemas chegou a 794 kB (5,8 kB de folga). O que lê o ofício e os caminhos da vida
          // como um todo — as ações profissionais (`profissao`), os caminhos possíveis, a mudança de país, o fechamento do ano
          // e as habilitações — só importa os sistemas e a base, e só é chamado de cima (as ações, o ano, os textos, as telas,
          // as situações de carreira): vai para um pacote próprio ENTRE os sistemas e quem os chama. Sem ciclo (nenhum módulo
          // dos sistemas os importa) e sem aumentar o limite.
          if (/[\\/]src[\\/]motor[\\/]sistemas[\\/](profissao|caminhosDeVida|migracao|fechamento|habilitacoes|esportes129)\.ts/.test(id)) return 'motor-oficio';
          // VIDA 12.9 · Estudos: as instituições reais, os processos seletivos, os semestres, a troca de curso — só a camada de
          // cima (as ações, o ano, os acontecimentos, as telas) os chama; eles só importam os sistemas e a base. Sem ciclo.
          if (/[\\/]src[\\/]motor[\\/]sistemas[\\/]estudos129\.ts/.test(id)) return 'motor-estudos';
          // VIDA 12.9 · Presidência: a corrida, o governo do país e o do estado. Registra ganchos em `politica` ao carregar
          // (quem a importa é a camada de cima: os acontecimentos e as telas); só importa os sistemas e a base. Sem ciclo.
          if (/[\\/]src[\\/]motor[\\/]sistemas[\\/](presidencia129|colegioEleitoral129)\.ts/.test(id)) return 'motor-presidencia';
          // REWORK 12: o patrimônio novo (a coleção, as empresas) num pacote próprio, ENTRE os sistemas e quem os chama
          // (o ano, as ações, os acontecimentos, as telas). Importam só os sistemas e a base: sem ciclo, e o pacote dos
          // textos (o mais apertado) não cresce.
          // REWORK 12.2: o que é próprio de cada ramo (`setores`) e os exóticos vêm junto (importam empresas e a base).
          if (/[\\/]src[\\/]motor[\\/]sistemas[\\/](colecao|empresas|setores|exoticos|personalizacao|gostos|casaViva|encontros129|empresas129|empresas13|fortuna129|hobbies129)\.ts/.test(id)) return 'motor-patrimonio';
          // VIDA 12.8: os catálogos novos da casa, das marcas, das coleções e dos bichos (puros: só tipos) num pacote próprio,
          // EMBAIXO dos catálogos de sempre (que os importam) — o pacote dos catálogos estava a 8 kB do limite. Não importam nada
          // em tempo de execução: sem ciclo.
          // VIDA 13 · Ações: a anotação do resultado imediato (sem imports) mora com os catálogos puros, fora de motor-dados.
          if (/[\\/]src[\\/]motor[\\/]sistemas[\\/]anotar13\.ts/.test(id)) return 'motor-casa';
          // VIDA 17: a cota de mensagens e o estado conjugal (sem imports em tempo de execução) e o catálogo de tatuagens
          // (puro: só importa os outros catálogos de tatuagem, também puros) — motor-dados tinha passado de 800 kB.
          if (/[\\/]src[\\/]motor[\\/]sistemas[\\/](cotaDeMensagens|estadoConjugal)\.ts/.test(id)) return 'motor-casa';
          if (/[\\/]src[\\/]motor[\\/]dados[\\/](casa128|perfisDeMarca|colecao128|animais128|categoriasDaCasa|tatuagens|tatuagens129|tatuagens13|tatuagens13c[A-D]|tatuagens13cTipos|veiculos129|veiculos21|veiculos36|tons36|motosClassicas1291|piercings129|piercings13|aparencia13|aparencia73|tatuagens73|instituicoes129|cursos129|encontros129|empresas129|produtos13|nomes13|presidencia129|hobbies129|municipios1291|colegioEleitoral129)\.ts/.test(id)) return 'motor-casa';
          // ERAS v4: os catálogos puros (folhas: nada importado em tempo de execução) num pacote só deles, embaixo de tudo.
          if (/[\\/]src[\\/]motor[\\/](dados|v66[\\/]dados)[\\/]/.test(id) && ehFolhaPura(id, getModuleInfo)) return 'motor-catalogos';
          if (/[\\/]src[\\/]motor[\\/]dados[\\/]/.test(id)) return 'motor-dados';
          // Pacote pré-América do Sul: a CAMADA DE BASE — os sistemas-folha que só importam os catálogos e uns aos outros
          // (núcleo, texto, tempo, mercado, origem, rede, notoriedade, economia...) — vai com os catálogos, embaixo de
          // tudo. É a mesma regra de camadas, só que medida no grafo real (um módulo-folha novo cai aqui sozinho, e um
          // que passe a importar um sistema de cima sai daqui sozinho): nenhum ciclo entre pacotes, e o pacote dos
          // sistemas volta a ter folga sem aumentar o limite.
          // VIDA 13: as regras das mechas e da maquiagem (e o normalizador) num pacote próprio — só importa a base; quem
          // chama é o estilo e o save. Sem isto, caía na base (os catálogos, a 800 kB).
          if (/[\\/]src[\\/]motor[\\/]sistemas[\\/]aparencia13\.ts/.test(id)) return 'motor-aparencia';
          if (/[\\/]src[\\/]motor[\\/]/.test(id) && ehBase(id, getModuleInfo)) return 'motor-dados';
          // VIDA 12.9: o pacote dos sistemas chegou a 799,7 kB. Os sistemas que NENHUM outro módulo dele importa e que só
          // importam os sistemas e os catálogos (as tatuagens, perseguir um sonho, a gestão do negócio, o treinador de
          // goleiros, as premissas, a silhueta) — medido no grafo do build (`scripts/playtest/analisarPacote.mjs`) — vão
          // para um pacote próprio, ACIMA dos sistemas e abaixo de quem os chama. Ele só depende de pacotes de baixo:
          // sem ciclo. Se um deles passar a importar algo de cima, o build acusa "Circular chunk" e o smoke falha.
          if (/[\\/]src[\\/]motor[\\/]sistemas[\\/](tatuagens|perseguir|gestao|treinadorDeGoleiros|premissas|silhueta)\.ts/.test(id)) return 'motor-folhas';
          // VIDA 40: a torcida, a sucessão e a história das empresas, a vida no campo e a diretoria em pacote próprio (os
          // sistemas se registram ao carregar; a diretoria é lida pelo clube e pela organização). O motor não cresce.
          if (/[\\/]src[\\/]motor[\\/](sistemas[\\/](torcida40|empresas40|extrasCarregar40)\.ts|dados40[\\/]torcidas40\.ts|v40[\\/])/.test(id)) return 'motor-extras40';
          // VIDA 38: os sistemas do dia a dia carregam em pacote próprio (são importados pela interface, não pelo motor).
          if (/[\\/]src[\\/]motor[\\/](sistemas[\\/](ajudar38|cotidiano38|vicios38|extrasCarregar38|preconceito39|extrasCarregar39)|dados39[\\/]preconceito)\.ts/.test(id)) return 'motor-extras';
          if (/[\\/]src[\\/]motor[\\/]/.test(id)) return 'motor';
          return undefined;
        }
      }
    }
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
  test: {
    // Testes de motor rodam em Node; os testes de interface do B4 declaram
    // `@vitest-environment jsdom` no topo do arquivo.
    environment: 'node',
    globals: false,
    css: false,
    // Os testes que vivem muitas vidas (média de várias sementes) passam de 5 s em máquina carregada.
    testTimeout: 20000,
    // O `precarregar()` dos testes de interface importa todas as telas: passa de 10 s em disco lento (WSL em /mnt/c).
    hookTimeout: 60000,
    // Cópias de trabalho paralelas (worktrees de agentes) não são a suíte deste checkout.
    exclude: [...configDefaults.exclude, '.claude/**'],
    // O mundo (os pacotes de países por região) é carregado antes de cada arquivo de teste, como a interface faz.
    setupFiles: ['src/motor/__tests__/mundo.setup.ts'],
  },
});
