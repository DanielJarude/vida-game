/**
 * O único estado da interface: a vida (e em que tela estamos).
 *
 * Toda mudança passa pelo motor (`executar`, `avancarAno`); este hook só
 * guarda o resultado, salva e mostra avisos. Nenhuma regra de jogo mora aqui.
 *
 * PWA: quem lê e grava é a camada de persistência (`persistencia/`), com
 * IndexedDB e o localStorage de reserva; o motor só transforma texto em vida
 * (`interpretar`) e vida em texto. Com o localStorage (testes, navegadores sem
 * IndexedDB) a carga é síncrona como sempre foi; com o IndexedDB, a tela
 * inicial espera a leitura junto com o motor.
 */

import { guardarAviso } from './atalhos';
import { ondeFoi66 } from './v66/telas/ondeFoi66';
import { idade } from '../motor/nucleo';
import { anoDe } from '../motor/tempo';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { DecisoesDeHeranca, Desfecho13, Vida } from '../motor/tipos';
import type { Armazenamento, Estatisticas } from '../motor/save';
import type { OpcoesCriacao } from '../motor/criacao';
import type { Acao } from '../motor/acoes';
import { sound } from './util/som';
import { carregarMotor, motorCarregado, type Motor } from './motor';
import { persistenciaDoJogo, type Carga } from './persistencia';
import { abrirSalva } from './persistencia/abrir';
import { guardarLivro70 } from './persistencia/estante70';
import { guardarPasso69 } from './persistencia/momentos69';
import { desfazerCopia71, escreverCopia71, lerAqui71, lerPref71, trazerCopia71, type Conteudo71, type Copia71, type Plano71 } from './persistencia/copia71';
import { aplicarTema, lerAparencia, resolverPaleta } from './tema';
import { aplicarPreferencias, lerPreferencias } from './v38/acessibilidade';
import { VERSAO_ATUAL } from './novidadesVersao';

export type Tela = 'inicio' | 'criacao' | 'jogo' | 'vidas' | 'desafios' | 'copia' | 'conquistas';

/**
 * Um aviso curto. `pessoaId`/`quem`: a interação a que ele pertence (REWORK 4 — o playtest viu "A conversa com
 * Danielle foi longe" embaixo da ficha de Adam: o aviso de uma pessoa sobrevivia à troca de ficha). Agora o aviso
 * diz de quem é, e morre quando a ficha muda de pessoa ou o ano passa.
 */
export interface Aviso { id: number; texto: string; tom: 'bom' | 'ruim' | 'neutro'; pessoaId?: string; quem?: string }

/** As estatísticas em texto, com a cara de um armazenamento — para o motor ler e registrar nelas sem saber de onde vieram. */
function gaveta(bruto: string | null): Armazenamento & { bruto: string | null } {
  return { bruto, getItem() { return this.bruto; }, setItem(_k: string, v: string) { this.bruto = v; }, removeItem() { this.bruto = null; } };
}

/** VIDA 70: a vida com as peças que este aparelho liberou (a vida trazida de outro não libera nada aqui). */
function comPecas70(v: Vida, livres?: string[]): Vida {
  const antes = v.exclusivos70 ?? [], agora = livres ?? [];
  if (antes.length === agora.length && agora.every(x => antes.includes(x))) return v;
  const { exclusivos70: _fora, ...resto } = v;
  return (agora.length ? { ...resto, exclusivos70: [...agora] } : resto) as Vida;
}

/** VIDA 56 · fase 9: o que a tela inicial mostra de cada espaço de save. */
export interface ResumoDoEspaco { nome: string; idade: number; morta?: boolean; lugar?: string; ano?: number; ilegivel?: boolean }

export function useVida() {
  const [tela, setTela] = useState<Tela>('inicio');
  const [vida, setVida] = useState<Vida | null>(null);
  const [salva, setSalva] = useState<{ nome: string; idade: number; morta?: boolean } | null>(null);
  const [aviso, setAviso] = useState<Aviso | null>(null);
  const [resultado, setResultado] = useState<{ titulo: string; texto: string; pessoaId?: string; mudancas?: string[]; desfecho?: Desfecho13 } | null>(null);
  /** Primeira entrada da biografia gerada pelo último ano vivido (para destacar). */
  const [marcaAno, setMarcaAno] = useState<number>(0);
  /** VIDA 70: a peça que acabou de ser liberada (o aviso espera a pessoa fechar). */
  const [premio70, setPremio70] = useState<string | null>(null);
  /** VIDA 76: as conquistas que acabaram de sair (um aviso curto, quando a vida estiver livre). */
  const [conquistas76, setConquistas76] = useState<string[]>([]);
  const fecharConquistas76 = useCallback(() => setConquistas76([]), []);
  const [avisoSave, setAvisoSave] = useState<string | null>(null);
  const [som, setSom] = useState<boolean>(() => {
    try { return localStorage.getItem('VIDA_SOM') !== '0'; } catch { return true; }
  });
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // O motor chega num pacote à parte: a tela inicial abre antes dele.
  const [motor, setMotor] = useState<Motor | null>(motorCarregado);
  useEffect(() => { if (!motor) { let vivo = true; void carregarMotor().then(m => { if (vivo) setMotor(m); }); return () => { vivo = false; }; } return undefined; }, [motor]);
  // A persistência nasce com o motor: é ele quem diz se um save abre.
  const persist = useMemo(() => motor ? persistenciaDoJogo(b => { const r = motor.interpretar(b); return r.tipo === 'invalido' ? r.motivo : null; }) : null, [motor]);
  const [estatisticas, setEstatisticas] = useState<Estatisticas | null>(null);
  /** A vida salva já foi lida (até lá, a tela inicial espera — não se nasce por cima de uma vida que ainda vai aparecer). */
  const [carregado, setCarregado] = useState(false);
  /** A última vida salva (para continuar sem reler o IndexedDB). */
  const salvaRef = useRef<Vida | null>(null);
  const avisouFalhaAoSalvar = useRef(false);
  /** VIDA 56 · fase 9: o espaço em uso (1 a 3) e o resumo da vida guardada em cada um. */
  const [espaco, setEspaco] = useState(1);
  const [espacos, setEspacos] = useState<(ResumoDoEspaco | null)[]>([null, null, null]);
  /** VIDA 71: sobe quando os espaços mudaram por fora (a cópia de tudo): a vida salva é lida de novo. */
  const [releitura71, setReleitura71] = useState(0);
  useEffect(() => { if (persist) setEspaco(persist.espacoAtual()); }, [persist]);

  useEffect(() => { sound.enabled = som; try { localStorage.setItem('VIDA_SOM', som ? '1' : '0'); } catch { /* sem armazenamento */ } }, [som]);

  useEffect(() => {
    if (!motor || !persist) return;
    const { idade, interpretar, lerEstatisticas } = motor;
    let vivo = true;
    // VIDA 56 · fase 9: o resumo dos três espaços (lido à parte; a vida em uso vem de `salva`).
    const resumir = (ts: (string | null)[]) => setEspacos(ts.map(t => {
      if (t === null) return null;
      const r = interpretar(t);
      if (r.tipo !== 'ok') return { nome: 'Vida que não abriu', idade: 0, ilegivel: true };
      return { nome: r.vida.eu.nome, idade: idade(r.vida), morta: !!r.vida.morte, lugar: motor.nomeLugar(r.vida.moradia.municipioId), ano: motor.anoDe(r.vida.t) };
    }));
    const tsJa = persist.textosDosEspacosJa();
    if (tsJa) resumir(tsJa); else void persist.textosDosEspacos().then(ts => { if (vivo) resumir(ts); });
    const abrir = (c: Carga) => {
      setCarregado(true);
      // VIDA 76: o que as vidas passadas já provam vem marcado (uma vez, sem aviso).
      const g76 = gaveta(c.estatisticas), e76 = lerEstatisticas(g76), do76 = motor.conquistasDoPassado76(motor.aparelho76(e76)).filter(x => !e76.conquistas76?.[x]);
      if (do76.length) { motor.registrarConquistas76(do76, {}, g76); if (g76.bruto !== null) void persist.salvarEstatisticas(g76.bruto); }
      setEstatisticas(lerEstatisticas(g76));
      if (c.migracaoInvalida) setAvisoSave(`A vida salva neste navegador não pôde ser trazida para o armazenamento novo: ${c.migracaoInvalida} Uma cópia foi guardada.`);
      if (c.bancoMudo) setAvisoSave('O aparelho não conseguiu abrir as suas vidas agora. Elas não foram apagadas. Feche o jogo, abra de novo e só depois comece outra vida.');
      const r = abrirSalva(c, interpretar);
      if (r.tipo === 'invalido') {
        void persist.guardarBackup(r.descartado);
        setAvisoSave(`Não foi possível abrir a vida salva: ${r.motivo} Uma cópia foi guardada.`);
        return;
      }
      if (r.tipo !== 'ok') return;
      salvaRef.current = r.vida;
      setSalva({ nome: r.vida.eu.nome, idade: idade(r.vida), morta: !!r.vida.morte });
      // O texto que não abriu (ou o original de um save convertido) vai para o backup; a vida aberta volta a ser o principal.
      const guardar = r.descartado ?? (r.migrado ? r.bruto : null);
      if (guardar !== null) void persist.guardarBackup(guardar);
      if (r.recuperado || r.migrado) void persist.salvar(JSON.stringify(r.vida));
      if (r.recuperado) setAvisoSave('A última gravação da sua vida estava danificada e não abriu. O jogo voltou ao salvamento anterior — o último passo pode ter se perdido. Uma cópia da gravação danificada foi guardada.');
      else if (r.migrado) setAvisoSave('Sua vida salva veio de uma versão anterior do jogo e foi convertida. Alguns detalhes foram aproximados.');
    };
    // localStorage: na hora (a primeira tela já abre com o "Continuar"). IndexedDB: quando a leitura chegar.
    const ja = persist.carregarJa();
    if (ja) { abrir(ja); return () => { vivo = false; }; }
    void persist.carregar().then(c => { if (vivo) abrir(c); });
    return () => { vivo = false; };
  }, [motor, persist, espaco, releitura71]);

  /** VIDA 56 · fase 9: passa a jogar em outro espaço. A vida de agora fica gravada no dela; nada é apagado. */
  const escolherEspaco = useCallback((n: number) => {
    if (!persist || n === espaco || n < 1 || n > 3) return;
    // O resumo do espaço que fica para trás é o da vida que estava nele.
    const deixada = salvaRef.current;
    if (motor) setEspacos(xs => xs.map((x, k) => (k === espaco - 1 ? (deixada ? { nome: deixada.eu.nome, idade: motor.idade(deixada), morta: !!deixada.morte, lugar: motor.nomeLugar(deixada.moradia.municipioId), ano: motor.anoDe(deixada.t) } : null) : x)));
    salvaRef.current = null;
    setVida(null);
    setSalva(null);
    setResultado(null);
    setCarregado(false);
    // Armazém síncrono: a troca já valeu. IndexedDB: vale quando a fila chegar nela (atrás do que ainda ia ser gravado).
    const troca = persist.usarEspaco(n);
    if (persist.espacoAtual() === n) setEspaco(n); else void troca.then(() => setEspaco(n));
  }, [persist, espaco, motor]);

  const avisar = useCallback((texto: string, tom: Aviso['tom'] = 'neutro', de?: { pessoaId: string; quem: string }) => {
    setAviso({ id: Date.now(), texto, tom, ...(de ?? {}) });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAviso(null), texto.length > 120 ? 7000 : 4200);
  }, []);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  /** Grava a vida (na fila da persistência). Se não der, avisa uma vez — e sugere exportar. */
  const salvar = useCallback((v: Vida) => {
    if (!persist) return;
    salvaRef.current = v;
    void persist.salvar(JSON.stringify(v)).then(ok => {
      if (ok || avisouFalhaAoSalvar.current) return;
      avisouFalhaAoSalvar.current = true;
      setAvisoSave('Não foi possível salvar neste navegador (o espaço pode ter acabado). Guarde uma cópia de tudo num arquivo, pelo Menu, para não perder nada.');
    });
  }, [persist]);

  const apagarSave = useCallback(() => { salvaRef.current = null; void persist?.apagar(); }, [persist]);

  /** VIDA 76: confere as conquistas desta vida, guarda as novas no aparelho e devolve tudo o que ele libera. */
  const conferir76 = useCallback((v: Vida, antes?: Vida): string[] => {
    if (!motor || !persist) return [];
    const g = gaveta(persist.estatisticas());
    let e = motor.lerEstatisticas(g);
    const novas = motor.novasConquistas76(v, motor.aparelho76(e), e.conquistas76, antes);
    if (novas.length) {
      motor.registrarConquistas76(novas, { quem: v.eu.nome, idade: motor.idade(v) }, g);
      if (g.bruto !== null) void persist.salvarEstatisticas(g.bruto);
      e = motor.lerEstatisticas(g);
      setEstatisticas(e);
      setConquistas76(xs => [...xs, ...novas]);
    }
    return [...(e.desbloqueios ?? []), ...motor.premiosDe76(e.conquistas76), ...motor.bonusDe77(e.conquistas76)];
  }, [motor, persist]);

  /** Aplica uma vida nova: salva, trata a morte. */
  const aplicar = useCallback((veio: Vida) => {
    if (!motor || !persist) return;
    // VIDA 70: o desafio é conferido a cada passo (o prêmio sai na hora), e a vida sabe o que este aparelho já liberou.
    let nova = motor.conferirDesafio70(veio);
    if (nova.desafio70?.cumprido !== undefined && veio.desafio70?.cumprido === undefined) {
      const g70 = gaveta(persist.estatisticas()), peca = motor.desafio70(nova.desafio70.id)?.peca;
      if (peca) { motor.registrarDesbloqueio70(peca, g70); if (g70.bruto !== null) void persist.salvarEstatisticas(g70.bruto); setEstatisticas(motor.lerEstatisticas(g70)); setPremio70(peca); }
    }
    // A vida que terminou é conferida depois de entrar nas vidas passadas (ela conta nas somas).
    if (!nova.morte) nova = comPecas70(nova, conferir76(nova, vida ?? undefined));
    if (vida && nova.id === vida.id && nova.t >= vida.t + 12) persist.esquecerAntesDaCopia71();
    const { registrarVidaPassada, lerEstatisticas, idade, nomeLugar, descricaoEmprego, patrimonio, anoDe, paisDaCidade, vistosDaVida } = motor;
    setVida(nova);
    if (nova.morte) {
      // Sucessão: a vida que terminou fica salva até o jogador decidir (encerrar ou continuar a família) —
      // recarregar volta à tela do legado, com as decisões da partilha que já tomou.
      if (nova.morte.encerrada) { apagarSave(); setSalva(null); } else { salvar(nova); setSalva({ nome: nova.eu.nome, idade: idade(nova), morta: true }); }
      if (vida?.morte) return; // a morte já foi registrada (aqui só mudaram as decisões da partilha)
      const e = nova.trabalho.atual ?? nova.trabalho.historico[nova.trabalho.historico.length - 1];
      const g = gaveta(persist.estatisticas());
      registrarVidaPassada({
        id: nova.id, nome: `${nova.eu.nome} ${nova.eu.sobrenome}`, idadeMorte: idade(nova), lugar: nomeLugar(nova.moradia.municipioId),
        profissao: e ? descricaoEmprego(nova).split(' · ')[0] : '—', patrimonio: patrimonio(nova), causa: nova.morte.causa, ano: anoDe(nova.t), pais: paisDaCidade(nova.moradia.municipioId), vistos: vistosDaVida(nova)
      }, g);
      motor.registrarConversas72(nova, g);
      motor.registrarLidos76(nova, g);
      if (g.bruto !== null) void persist.salvarEstatisticas(g.bruto);
      setEstatisticas(lerEstatisticas(g));
      conferir76(nova, vida ?? undefined);
      // VIDA 70: o livro desta vida vai para a estante (fora do save).
      void import('../motor/sistemas/livroDaVida70').then(m => guardarLivro70(m.livroDaVida70(nova))).catch(() => undefined);
    } else {
      salvar(nova);
      setSalva({ nome: nova.eu.nome, idade: idade(nova) });
    }
  }, [motor, persist, vida, salvar, apagarSave, conferir76]);

  const nascer = useCallback((o: Omit<OpcoesCriacao, 'semente'> & { semente?: number }) => {
    if (!motor) return;
    // REWORK 10.5 · EVT-05: a vida nova lembra do que as duas anteriores viveram (para não repetir as mesmas cenas).
    const memoria = estatisticas ? motor.memoriaDasUltimasVidas(estatisticas) : [];
    const v = motor.criarVida({ ...o, semente: o.semente ?? Math.floor(Math.random() * 2 ** 31), ...(memoria.length ? { memoria } : {}), ...(estatisticas?.conversas72?.length ? { conversas72: estatisticas.conversas72 } : {}), ...(estatisticas?.lidos76?.length ? { lidos76: estatisticas.lidos76 } : {}) });
    setMarcaAno(0);
    aplicar(v);
    setTela('jogo');
    sound.playSuccess();
  }, [aplicar, motor, estatisticas]);

  /** VIDA 70: monta e começa uma Vida Desafio, em fatias (a tela mostra os anos passando). */
  const comecarDesafio70 = useCallback(async (id: string, aoAndar: (x: { anos: number; de: number }) => void): Promise<boolean> => {
    if (!motor) return false;
    try {
      const [{ montagem70 }, { ROSTOS70 }] = await Promise.all([import('../motor/v70/desafios70'), import('./v70/rostosDesafio70')]);
      const g = montagem70(id);
      for (;;) {
        const fim = Date.now() + 40;
        let x = g.next();
        while (!x.done && Date.now() < fim) x = g.next();
        if (x.done) { const r = ROSTOS70[id as keyof typeof ROSTOS70]; if (r) x.value.eu.visual = structuredClone(r.visual); /* o rosto da ficha é o rosto de quem se joga */ if (estatisticas?.conversas72?.length) x.value.pessoas72 = { ...x.value.pessoas72, antes: estatisticas.conversas72 }; if (estatisticas?.lidos76?.length) x.value.lidos76 = { aqui: x.value.lidos76?.aqui ?? [], antes: estatisticas.lidos76 }; setMarcaAno(0); setResultado(null); aplicar(x.value); setTela('jogo'); sound.playSuccess(); return true; }
        aoAndar(x.value);
        await new Promise(ok => setTimeout(ok, 0));
      }
    } catch { return false; }
  }, [aplicar, motor, estatisticas]);

  // VIDA 73: o toque em "Continuar" antes de o jogo acabar de carregar fica guardado (antes, não acontecia nada).
  const [querEntrar, setQuerEntrar] = useState(false);
  const continuar = useCallback(() => {
    if (!motor || !persist || !carregado) { setQuerEntrar(true); avisar('Abrindo a sua vida…'); return; }
    setQuerEntrar(false);
    // Armazém síncrono: relê (como sempre foi). IndexedDB: a vida já aberta na carga, ou a última salva.
    const ja = persist.carregarJa();
    const r = ja ? abrirSalva(ja, motor.interpretar) : null;
    const aberta = r ? (r.tipo === 'ok' ? r.vida : null) : salvaRef.current;
    // VIDA 76: a vida que já vinha de antes das conquistas é conferida ao abrir.
    const v = aberta && (aberta.morte ? aberta : comPecas70(aberta, conferir76(aberta)));
    if (!v) { avisar('Não há vida salva para continuar.', 'ruim'); return; }
    setVida(v);
    setMarcaAno(v.biografia.length);
    setTela('jogo');
  }, [avisar, carregado, motor, persist, conferir76]);
  useEffect(() => { if (querEntrar && motor && persist && carregado) { setAviso(null); if (tela === 'inicio') continuar(); else setQuerEntrar(false); } }, [querEntrar, motor, persist, carregado, tela, continuar]);

  const avancar = useCallback(() => {
    if (!vida || !motor) return;
    const antes = vida.biografia.length;
    const r = motor.avancarAno(vida);
    // VIDA 13: o aviso pode vir com a decisão que esperava a vez já aberta (a vida mudou: fica).
    if (r.aviso) { if (r.vida !== vida) aplicar(r.vida); avisar(r.aviso.texto, r.aviso.tom); return; }
    // O que foi dito sobre o ano que passou não fica pendurado no ano novo.
    setResultado(null); setAviso(null);
    setMarcaAno(antes);
    aplicar(r.vida);
    if (r.vida.morte) sound.playDeath();
    else if (r.vida.momento) sound.playEvent();
    else sound.playAgeUp();
  }, [vida, aplicar, avisar, motor]);

  /** VIDA 57 · fase 19: um passo do modo rápido (resolve uma decisão pequena ou vive um ano); devolve a vida nova e por que parou. */
  const passoRapido57 = useCallback((anosNoTrecho: number) => {
    if (!vida || !motor) return null;
    const r = motor.passoRapido57(vida, anosNoTrecho);
    if (r.vida !== vida) { setResultado(null); setAviso(null); aplicar(r.vida); if (r.vida.morte) sound.playDeath(); }
    return r;
  }, [vida, aplicar, motor]);

  const agir = useCallback((a: Acao): boolean => {
    if (!vida || !motor) return false;
    // O título do resultado é o do processo, sem a etapa ("Entrevista: vendedora", não "· 3 de 3").
    const titulo = (vida.momento?.titulo ?? '').replace(/ · .*$/, '');
    const r = motor.executar(vida, a);
    if (r.vida === vida) {
      if (r.aviso) avisar(r.aviso.texto, 'ruim');
      return false;
    }
    aplicar(r.vida);
    // VIDA 72: a conversa responde nela mesma, fala por fala. Janela e aviso por cima cobririam o que a pessoa disse.
    const op72 = a.tipo === 'personalizar' && a.op.o === 'gente72' ? a.op.a : undefined;
    if (op72 && ['conversar', 'receber', 'dizer', 'sair', 'ritmo'].includes(op72)) { setResultado(null); setAviso(null); sound.playClick(); return true; }
    // VIDA 69 · E se?: a decisão que pesa guarda a vida de antes dela (fora do save, sem segurar o jogo).
    void guardarPasso69(vida, a);
    // A interação com uma pessoa leva o nome dela no aviso (e o aviso some quando outra ficha abre).
    const idAlvo = a.tipo === 'pessoa' || a.tipo === 'presentear' ? a.pessoaId : a.tipo === 'usar_coisa' ? a.pessoaId : a.tipo === 'rede' && 'pessoaId' in a.op ? a.op.pessoaId : undefined;
    const alvo = idAlvo ? r.vida.pessoas[idAlvo] : undefined;
    const deQuem = alvo ? { pessoaId: alvo.id, quem: alvo.nome } : undefined;
    // O que a ação mudou na vida (as consequências, como ficaram na Linha da Vida).
    const mudancas = (r.mudancas ?? []).filter(m => m !== r.resultado);
    // VIDA 53 · o que a escolha mexeu (a relação, a torcida, a pressão): com mais de uma coisa, ou com uma que não seja só
    // o humor/a saúde, o resultado abre inteiro; senão vai junto do aviso.
    const deltas = r.desfecho?.deltas ?? [];
    const pesa = deltas.length >= 2 || deltas.some(d => !/^(Ânimo|Estresse|Saúde)/.test(d.texto));
    const comDeltas = (t: string) => (deltas.length ? `${t} (${deltas.map(d => d.texto).join('; ')})` : t);
    // VIDA 12.6: o que aconteceu fica nos "Últimos avisos" (neste navegador).
    const textoDoAviso = r.resultado ?? r.aviso?.texto;
    if (textoDoAviso) { const onde = ondeFoi66(vida, a, r.pessoaId); guardarAviso(r.vida.id, { texto: textoDoAviso, titulo: r.titulo, ano: anoDe(r.vida.t), idade: idade(r.vida), ...(onde ? { onde } : {}) }); }
    // VIDA 13 · Ações: o resultado que mora na vida (a decisão uma de cada vez, a ação que abriu uma decisão) aparece pela
    // vida — já salvo; recarregar mostra o mesmo, e a próxima decisão espera atrás dele.
    if (r.vida.desfecho13 && r.vida.desfecho13 !== vida.desfecho13) { setResultado(null); sound.playClick(); return true; }
    if (r.resultado) {
      // Resultado de decisão aparece dentro do próprio momento (o modal decide);
      // resultado de ação que não abriu decisão vira aviso — a não ser que tenha mudado coisas na vida.
      if (a.tipo === 'decidir') setResultado({ titulo, texto: r.resultado, mudancas, ...(r.desfecho ? { desfecho: r.desfecho } : {}) });
      else if (r.titulo || mudancas.length >= 2 || r.desfecho?.caixa || r.desfecho?.esperado || pesa) setResultado({ titulo: r.titulo ?? 'O que aconteceu', texto: r.resultado, pessoaId: r.pessoaId, mudancas, desfecho: r.desfecho });
      else avisar(comDeltas(r.resultado), 'neutro', deQuem);
    } else if (r.aviso?.texto) {
      if ((mudancas.length >= 2 || pesa) && !r.vida.momento) setResultado({ titulo: r.titulo ?? 'O que mudou', texto: r.aviso.texto, mudancas, pessoaId: r.pessoaId, ...(r.desfecho ? { desfecho: r.desfecho } : {}) });
      else {
        // O tom vem do que de fato mudou (a ação que piorou algo não aparece em verde).
        const ruins = deltas.filter(d => d.tom === 'ruim').length;
        const tom = r.aviso.tom === 'neutro' && deltas.length ? (ruins * 2 > deltas.length ? 'ruim' : ruins ? 'neutro' : 'bom') : r.aviso.tom;
        avisar(comDeltas(r.aviso.texto), tom, deQuem);
      }
    }
    sound.playClick();
    return true;
  }, [vida, aplicar, avisar, motor]);

  /** Baixa a vida atual num arquivo JSON (para continuar em outro navegador ou aparelho). */
  const exportar = useCallback(() => {
    if (!vida || !motor) return;
    const { exportarVida, anoDe } = motor;
    try {
      const blob = new Blob([exportarVida(vida)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `vida-${vida.eu.nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${anoDe(vida.t)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      avisar('Vida exportada: o arquivo foi baixado.', 'bom');
    } catch {
      avisar('Não foi possível exportar agora.', 'ruim');
    }
  }, [vida, avisar, motor]);

  /** Importa (depois de confirmado): a vida do arquivo passa a ser a vida salva. */
  const importar = useCallback((texto: string): boolean => {
    if (!motor) return false;
    const r = motor.importarVida(texto);
    if (r.tipo !== 'ok') { avisar(r.tipo === 'invalido' ? r.motivo : 'O arquivo está vazio.', 'ruim'); return false; }
    setResultado(null);
    setMarcaAno(r.vida.biografia.length);
    aplicar(r.vida);
    setTela('jogo');
    avisar(`A vida de ${r.vida.eu.nome} continua aqui.`, 'bom');
    return true;
  }, [aplicar, avisar, motor]);

  /* VIDA 71 · a cópia de tudo. Ler nunca muda nada; trazer e desfazer fecham a vida aberta e releem o que ficou salvo. */
  const lerTudo71 = useCallback(async (): Promise<Conteudo71 | null> => (motor && persist ? lerAqui71(motor, persist, salvaRef.current) : null), [motor, persist]);
  const guardarTudo71 = useCallback(async (): Promise<boolean> => {
    if (!motor || !persist) return false;
    try {
      const agora = new Date(), d = (n: number) => String(n).padStart(2, '0');
      const url = URL.createObjectURL(new Blob([escreverCopia71(await lerAqui71(motor, persist, salvaRef.current), VERSAO_ATUAL, agora)], { type: 'application/json' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = `vida-copia-${agora.getFullYear()}-${d(agora.getMonth() + 1)}-${d(agora.getDate())}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 20000);
      try { localStorage.setItem('VIDA_COPIA_EM', agora.toISOString()); } catch { /* sem armazenamento */ }
      return true;
    } catch { return false; }
  }, [motor, persist]);
  /** Depois de uma troca nos espaços: nada da vida que estava aberta pode ser gravado por cima do que chegou. */
  const reler71 = useCallback(() => {
    if (!motor || !persist) return;
    salvaRef.current = null;
    setVida(null); setSalva(null); setResultado(null); setAviso(null); setCarregado(false);
    setEstatisticas(motor.lerEstatisticas(gaveta(persist.estatisticas())));
    const a = lerAparencia();
    aplicarTema(resolverPaleta(a), a);
    aplicarPreferencias(lerPreferencias());
    setSom(lerPref71().VIDA_SOM !== '0');
    setReleitura71(n => n + 1);
  }, [motor, persist]);
  const trazerTudo71 = useCallback(async (aqui: Conteudo71, copia: Copia71, plano: Plano71): Promise<boolean> => {
    if (!motor || !persist) return false;
    try { await trazerCopia71(motor, persist, aqui, copia, plano); } catch { return false; }
    reler71();
    return true;
  }, [motor, persist, reler71]);
  const desfazerTudo71 = useCallback(async (): Promise<boolean> => {
    if (!persist) return false;
    try { if (!(await desfazerCopia71(persist))) return false; } catch { return false; }
    reler71();
    return true;
  }, [persist, reler71]);
  const haVolta71 = useCallback(async (): Promise<boolean> => !!(await persist?.antesDaCopia71()), [persist]);

  /** O destino do patrimônio (a partilha, dentro da regra do país): guardado na vida que terminou. */
  const decidirHeranca = useCallback((d: DecisoesDeHeranca) => {
    if (!vida || !motor) return;
    aplicar(motor.decidirHeranca(vida, d));
  }, [vida, aplicar, motor]);

  /** Continuar a família como um filho ou filha que já vive no mundo (a partilha é feita agora). */
  const continuarComo = useCallback((pessoaId: string): boolean => {
    if (!vida || !motor) return false;
    const r = motor.continuarComo(vida, pessoaId);
    if (r.erro) { avisar(r.erro, 'ruim'); return false; }
    setResultado(null);
    setMarcaAno(0);
    aplicar(r.vida);
    setTela('jogo');
    sound.playSuccess();
    return true;
  }, [vida, aplicar, avisar, motor]);

  /** Encerrar a história aqui (a partilha é feita e registrada; nada continua). */
  const encerrar = useCallback(() => {
    if (!vida || !motor) return;
    const r = motor.encerrarHistoria(vida);
    if (r.erro) { avisar(r.erro, 'ruim'); return; }
    aplicar(r.vida);
  }, [vida, aplicar, avisar, motor]);

  const recomecar = useCallback(() => {
    // REWORK 11 · EVT-11.1: a vida abandonada (a partir dos 3 anos) entra na memória entre vidas — antes, só a morte
    // gravava o que se viveu, e quem recomeçava depois da infância via a mesma infância de novo.
    if (motor && persist && vida && !vida.morte && motor.idade(vida) >= 3) {
      const g = gaveta(persist.estatisticas());
      motor.registrarVidaRecomecada(motor.vistosDaVida(vida), g);
      motor.registrarConversas72(vida, g);
      motor.registrarLidos76(vida, g);
      if (g.bruto !== null) void persist.salvarEstatisticas(g.bruto);
      setEstatisticas(motor.lerEstatisticas(g));
    }
    apagarSave();
    setVida(null);
    setSalva(null);
    setResultado(null);
    setTela('inicio');
  }, [apagarSave, motor, persist, vida]);

  return {
    pronto: !!motor && carregado, estatisticas, espaco, espacos, escolherEspaco,
    tela, setTela, vida, salva, aviso, avisoSave, setAvisoSave, resultado, fecharResultado: () => setResultado(null),
    /** Outra pessoa entrou em foco: o que era de outra interação sai da tela. */
    focarPessoa: (id: string | null) => {
      setAviso(x => (x?.pessoaId && x.pessoaId !== id ? null : x));
      setResultado(x => (x?.pessoaId && x.pessoaId !== id ? null : x));
    },
    lerTudo71, guardarTudo71, trazerTudo71, desfazerTudo71, haVolta71, motor71: motor,
    conquistas76, fecharConquistas76,
    premio70, fecharPremio70: () => setPremio70(null), comecarDesafio70,
    marcaAno, som, setSom, nascer, continuar, avancar, passoRapido57, agir, recomecar, avisar, exportar, importar, decidirHeranca, continuarComo, encerrar
  };
}

export type ControleVida = ReturnType<typeof useVida>;
