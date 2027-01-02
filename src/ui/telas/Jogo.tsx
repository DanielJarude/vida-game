/**
 * O jogo em andamento.
 *
 * Seis áreas ESTÁVEIS (REWORK 9 — `ui/navegacao`), cada uma respondendo a
 * uma pergunta; o que muda com a idade é o conteúdo e o destaque, não o
 * lugar das coisas:
 *   História       o que aconteceu (a Linha da Vida — o centro)
 *   Você           quem eu sou (corpo, cabeça, humor, aparência e estilo)
 *   Pessoas        com quem vivo e me relaciono
 *   Caminhos       estudos, trabalho e trajetória: Agora · Desenvolvimento · Oportunidades · Histórico
 *   Semana   como organizo o tempo: Agenda · Corpo e mente · Hobbies · Sair · Celular
 *   Vida           a vida concreta: Casa · Dinheiro · Compras · Pertences · Cidade · Viagens
 * Dentro das áreas, seções internas — em vez de mais abas no topo. O painel
 * "Agora" (desktop) diz o que pede atenção, sem repetir as áreas.
 */

import { menosMovimento77 } from '../tema';
import { foraAgora74, municipioAgora74 } from '../v71/agora74';
import { Partes67Contexto } from '../v67/Partes67';
import { lugarNaCarga59, useLugares58 } from '../v58/historico58';
import { BarraRapida57, ResumoDoTrecho57, useRapido57 } from '../v57/Rapido57';
import { LimiteDeErro } from '../LimiteDeErro';
import type { Acao } from '../../motor/acoes';
import { abrirCategoriaDaAparencia } from '../v64/destinos64';
import { SeusAtalhos, UltimosAvisos } from '../jogo/Atalhos';
import { noticiasDoAno, type Noticia } from '../../motor/sistemas/mundoVivo';
import { BaixarApp } from './BaixarApp';
import { SeletorTema } from '../SeletorTema';
import { SeletorMovimento77 } from '../Movimento77';
import { Folha } from '../comum';
import { habilitacaoDaVida } from '../../motor/sistemas/autoescola';
import { LembreteCnh25 } from '../v25/cnh/LembreteCnh25';
import { redeDeSaude } from '../../motor/sistemas/saude';
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { temCelular15 } from '../../motor/v15/celular/celular15';
import { selosDoCelular64 } from '../v64/seloCelular64';
import type { App15 } from '../v15/celular/Celular';
import '../v15/jogo15.css';
import '../v17/jogo17.css';
import type { ControleVida } from '../useVida';
import type { Vida } from '../../motor/tipos';
import { idade, idadePessoa } from '../../motor/nucleo';
import { anoDe, MESES, mesDe } from '../../motor/tempo';
import { municipio, nomeLugar } from '../../motor/dados/lugares';
import { entrarNaVida } from '../../motor/mundo/vida';
import { decadaVisual, ICONE_DO_APARELHO, meioDaVida, NOME_DO_APARELHO, nomeDoPaisNaEpoca, simboloDaEpoca } from '../eras/epoca';
import { definirDecadaDaFigura } from '../eras/modaDaDecada';
import '../eras/eras.css';
import { PrimeiraEntrada } from '../v38/PrimeiraEntrada'; // VIDA 38: tutorial da primeira entrada (pode pular)
import { Glossario } from '../v38/glossario'; // VIDA 38: glossário no menu
import { PreferenciasDeAcesso } from '../v38/PreferenciasDeAcesso';
import { aplicarPreferencias, lerPreferencias } from '../v38/acessibilidade'; // VIDA 38: texto maior, contraste, sem animações
import { Retrato } from '../avatar/Retrato';
import { RetratoDoJogador17 } from '../avatar/RetratoDoJogador17'; // VIDA 66: a tatuagem do rosto aparece em todo retrato do jogador
import { Historia, type ParteHistoria } from '../jogo/Historia';
import { memoriasDaVida } from '../../motor/sistemas/albumDaVida';
import { IconeDaMemoria } from '../jogo/IconeDaMemoria';
import { Momento, Resultado } from '../jogo/Momento';
import { Pessoas, type PartePessoas } from '../jogo/Pessoas';
import { Voce, type ParteVoce } from '../jogo/Voce';
import { PaginaCaminhos } from '../jogo/CaminhosDaVida';
import { VidaConcreta } from '../jogo/VidaConcreta';
import { expressaoDe, sinalDeSaude, sinalPessoal } from '../estadoPessoal';
import { Fim } from './Fim';
import { conquistasDoAno, fechamentoDoAno, rotinaDoAno } from '../../motor/sistemas/fechamento';
import { emCasa } from '../leitura';
import '../v64/v64.css';
import { Lado68 } from '../v68/Lado68';
import { InicioDaArea68, ResultadoNoLugar68, Volta68, type NoLugar68 } from '../v68/contexto68';
import '../v68/v68.css';
import { mesaDaCarreira64, quantosPedem64 } from '../v64/fila64';
import { FilaAgora64 } from '../v64/FilaAgora64';
import { Horizonte64 } from '../v64/Horizonte64';
import { doClube } from '../../motor/dados/clubes';
import { AREAS_DA_BARRA, areaDaBarra, chaveDaParte67, resolverDestino, type Aba, type Area, type DivisaoCaminhos, type Lugar, type ParteCaminhos, type SecaoTempo, type SecaoVida } from '../navegacao';

export type { Aba };

/** VIDA 15: o celular (aparelho próprio, carregado quando se abre). */
const Celular = lazy(() => import('../v15/celular/Celular'));
const ICONE_CELULAR = 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2';

function Icone({ d }: { d: string }) {
  return <svg className="icone" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
}

/** O clima da vida agora (a página perde ou ganha cor). */
export function climaDe(v: Vida): 'dificil' | 'bom' | 'normal' {
  const { felicidade: h, estresse: e } = v.mente;
  if (e >= 72 || h < 32 || v.corpo.saude < 35 || v.justica?.prisao) return 'dificil';
  if (h >= 70 && e < 45) return 'bom';
  return 'normal';
}

/** As áreas que abrem numa página inicial. */
type ComInicio67 = 'vida' | 'pessoas' | 'voce' | 'tempo';

export function Jogo({ c }: { c: ControleVida }) {
  // VIDA 38: as preferências de acessibilidade valem desde a entrada no jogo (não só quando o menu é aberto).
  useEffect(() => { aplicarPreferencias(lerPreferencias()); }, []);
  const vida = c.vida!;
  const [lugar, setLugar] = useState<Lugar>({ area: 'linha' });
  const [secao, setSecao] = useState<SecaoVida>('casa');
  const [abaTempo, setAbaTempo] = useState<SecaoTempo>('semana');
  // REWORK 9.6: Caminhos lembra a divisão aberta e a parte aberta de cada divisão (voltar é voltar para onde estava).
  const [divisao, setDivisao] = useState<DivisaoCaminhos>('inicio');
  const [partes, setPartes] = useState<Record<'estudos' | 'trabalho', ParteCaminhos>>({ estudos: 'agora', trabalho: 'agora' });
  const parte = divisao === 'estudos' || divisao === 'trabalho' ? partes[divisao] : 'agora';
  const [explorar, setExplorar] = useState<string | undefined>(undefined);
  const foco = useRef<'formacao' | 'trabalho' | undefined>(undefined);
  const [menu, setMenu] = useState(false);
  // VIDA 31: Vida, Pessoas e Eu abrem na página inicial deles (como a Minha Trajetória); um destino com seção vai direto.
  const [inicio, setInicio] = useState<Record<ComInicio67, boolean>>({ vida: true, pessoas: true, voce: true, tempo: true });
  // VIDA 67: a parte aberta de cada seção com partes (o segundo nível): entra no histórico e pode ser pedida por um destino.
  const [partes67, setPartes67] = useState<Record<string, string>>({});
  const contexto67 = useMemo(() => ({ partes: partes67, mudar: (chave: string, p: string) => setPartes67(x => ({ ...x, [chave]: p })) }), [partes67]);
  // VIDA 67: voltar devolve a altura da página em que se estava; ir a um lugar começa no alto.
  const alturas67 = useRef(new Map<string, number>());
  const voltando67 = useRef(false);
  const chaveDaAltura67 = useRef('');
  const sairDoInicio = (a: ComInicio67) => setInicio(x => (x[a] ? { ...x, [a]: false } : x));
  const voltarAoInicio = (a: ComInicio67) => setInicio(x => (x[a] ? x : { ...x, [a]: true }));
  const [pessoaAberta, setPessoaAberta] = useState<string | null>(null);
  // REWORK 10.6 · UX-23: o convite aberto por cima da página (fechar devolve o jogador exatamente onde estava).
  const [convite, setConvite] = useState<string | null>(null);
  // VIDA 15: o celular aberto (e em qual aplicativo). Outras telas pedem com o evento 'vida:celular' (ex.: o namoro, em Pessoas).
  const [celular, setCelular] = useState<App15 | null>(null);
  useEffect(() => {
    const abrir = (e: Event) => setCelular(((e as CustomEvent).detail as App15) ?? 'inicio');
    window.addEventListener('vida:celular', abrir);
    return () => window.removeEventListener('vida:celular', abrir);
  }, []);
  const fecharCelular = useCallback(() => setCelular(null), []);
  // REWORK 10 · UX-13: a parte aberta de cada área fica aqui — voltar à área é voltar para onde se estava.
  const [parteHistoria, setParteHistoria] = useState<ParteHistoria>('agora');
  const [parteVoce, setParteVoce] = useState<ParteVoce>('resumo');
  const [partePessoas, setPartePessoas] = useState<PartePessoas>('circulo');
  const conteudo = useRef<HTMLElement>(null);
  const fecharMenu = useCallback(() => setMenu(false), []);
  const area = lugar.area;
  const irLugar = (l: Lugar) => {
    if (l.secao) { setSecao(l.secao); sairDoInicio('vida'); }
    if (l.voce) sairDoInicio('voce');
    if (l.aba) { setAbaTempo(l.aba); sairDoInicio('tempo'); }
    const chave67 = chaveDaParte67(l);
    if (chave67 && l.divisao !== 'inicio') setPartes67(x => { const { [chave67]: _velha, ...resto } = x; return l.sub ? { ...resto, [chave67]: l.sub } : resto; });
    if (l.area === 'caminhos') {
      // Um destino antigo que só diz a parte (sem a divisão) cai no lado que pede — ou no trabalho.
      const d = l.divisao ?? (l.parte && divisao !== 'estudos' && divisao !== 'trabalho' ? (l.foco === 'formacao' ? 'estudos' : 'trabalho') : undefined);
      if (d) setDivisao(d);
      const alvo = d ?? divisao;
      if (l.parte && (alvo === 'estudos' || alvo === 'trabalho')) setPartes(p => ({ ...p, [alvo]: l.parte! }));
    }
    // REWORK 10.6: o "explorar" (a faculdade, as bolsas, as vagas) vale para o destino que o pediu; trocar de parte o limpa.
    if (l.area === 'caminhos' || l.explorar) setExplorar(l.explorar);
    if (l.voce) setParteVoce(l.voce);
    if (l.pessoas) { setPartePessoas(l.pessoas); sairDoInicio('pessoas'); }
    // VIDA 64: o destino que pede uma categoria da Aparência (Tatuagens) ou um app do celular abre nele.
    if (l.aparencia) abrirCategoriaDaAparencia(l.aparencia);
    if (l.celular) setCelular(l.celular as App15);
    if (l.historia) setParteHistoria(l.historia);
    // HOTFIX 11.5.1: o destino que pede um segmento de Compras (Veículos, Serviços) abre nele.
    if (l.segmento) guardarCompras({ segmento: l.segmento, texto: '', deFora: true });
    // VIDA 53: o destino que pede uma parte do Patrimônio (Empresas, e a aba de lá) abre nela.
    if (l.patrimonio) pedirPartePatrimonio(l.patrimonio);
    if (l.empresas) pedirAbaEmpresas(l.empresas);
    foco.current = l.foco;
    setLugar(l);
  };
  const ir = (d: Aba) => irLugar(resolverDestino(d));
  // VIDA 14: a loja de piercings leva ao painel (Você · Aparência · Piercings) — `v14/aparencia/irAosPiercings`.
  useEffect(() => { const f = () => irLugar({ area: 'voce', voce: 'aparencia' }); window.addEventListener(EVENTO_IR_PIERCINGS, f); return () => window.removeEventListener(EVENTO_IR_PIERCINGS, f); });
  // Tocar em Carreira estando em Carreira volta à página inicial dele; vindo de outra área, abre onde estava.
  const irArea = (a: Area) => {
    if (a === 'caminhos' && area === 'caminhos') irLugar({ area: 'caminhos', divisao: 'inicio' });
    else if ((a === 'vida' || a === 'pessoas' || a === 'voce' || a === 'tempo') && areaDaBarra(area) === a) { voltarAoInicio(a); if (a === 'pessoas') focar(null); ir(a); }
    else { if (a === 'linha' && area !== 'linha') setParteHistoria('agora'); ir(a); } // VIDA 59: voltar ao Hoje abre o Agora, não a última subaba
  };
  const focar = (id: string | null) => { setPessoaAberta(id); c.focarPessoa(id); };
  const abrirPessoa = (id: string | null) => { focar(id); if (id) ir('pessoas'); };

  useEffect(() => {
    if (voltando67.current) {
      voltando67.current = false;
      const y = lembraOPonto69() ? alturas67.current.get(chaveDaAltura67.current) ?? 0 : 0;
      window.scrollTo?.({ top: y });
      // O que carrega sob demanda pode chegar depois: tenta de novo quando a página já tem altura.
      const t = y > 0 ? setTimeout(() => { if (window.scrollY < y - 4) window.scrollTo?.({ top: y }); }, 160) : undefined;
      return () => clearTimeout(t);
    }
    conteudo.current?.scrollTo?.({ top: 0 });
    // Em Caminhos, um destino que pede um lado (a formação, o trabalho) leva a ele; o resto começa no alto.
    const lado = foco.current && area === 'caminhos' ? document.querySelector(`.caminhos__painel--ativo [data-lado="${foco.current}"]`) : null;
    if (lado && lado.previousElementSibling) lado.scrollIntoView?.({ block: 'start' }); else window.scrollTo?.({ top: 0 });
    return undefined;
  // VIDA 58: abrir uma pessoa e voltar ao início de uma área também começam no alto.
  }, [area, secao, abaTempo, parte, divisao, parteHistoria, parteVoce, partePessoas, pessoaAberta, inicio.vida, inicio.pessoas, inicio.voce, inicio.tempo, partes67]);
  // REWORK 6: depois de viver um ano, a tela vai para a Linha da Vida e mostra O ANO QUE PASSOU — sem jogar o jogador
  // no começo da página nem obrigá-lo a reler a biografia. Se o alto da página já cabe na janela junto com o ano, fica
  // no alto (vê-se também como você está); se não cabe (celular), desce direto até o ano.
  // VIDA 68: abrir uma vida guardada começa no alto; só um ano vivido agora desce até ele.
  const rolouAte = useRef(vida.t);
  useEffect(() => { if (c.marcaAno > 0) { setLugar({ area: 'linha' }); setParteHistoria('agora'); } }, [c.marcaAno]);
  // A rolagem espera as decisões e o resultado do ano fecharem (com a folha aberta, a página está travada).
  const livre = !vida.momento && !c.resultado && !vida.desfecho13;
  useEffect(() => {
    if (c.marcaAno <= 0 || !livre || rolouAte.current === vida.t) return;
    const id = requestAnimationFrame?.(() => {
      rolouAte.current = vida.t;
      const alvo = document.getElementById('ano-que-passou') ?? document.querySelector('.ano--novo');
      const r = alvo?.getBoundingClientRect?.();
      const suave = !menosMovimento77();
      if (alvo && r && r.top + window.scrollY > window.innerHeight * 0.45) alvo.scrollIntoView?.({ block: 'start', behavior: suave ? 'smooth' : 'auto' });
      else window.scrollTo?.({ top: 0 });
    });
    return () => { if (id) cancelAnimationFrame?.(id); };
  }, [c.marcaAno, livre, vida.t]);

  // VIDA 58 · fase 14: cada lugar do jogo é uma entrada do histórico, com endereço; o voltar do navegador anda aqui
  // dentro, e o que está aberto por cima (o menu, o celular, o convite) fecha no primeiro voltar.
  const retrato58 = { lugar, secao, abaTempo, divisao, partes, explorar, inicio, pessoaAberta, parteHistoria, parteVoce, partePessoas, partes67 };
  const endereco58 = [area, area === 'vida' && !inicio.vida ? secao : area === 'tempo' ? (inicio.tempo ? '' : `${abaTempo}${partes67[abaTempo] ? `/${partes67[abaTempo]}` : ''}`) : area === 'caminhos' ? (divisao === 'inicio' ? '' : `${divisao}${divisao === 'estudos' || divisao === 'trabalho' ? `/${parte}` : ''}`) : area === 'voce' && !inicio.voce ? parteVoce : area === 'linha' ? parteHistoria : area === 'pessoas' ? (pessoaAberta ? 'pessoa' : inicio.pessoas ? '' : partePessoas) : ''].filter(Boolean).join('/');
  chaveDaAltura67.current = `${endereco58}|${pessoaAberta ?? ''}`;
  useEffect(() => { const f = () => { alturas67.current.set(chaveDaAltura67.current, window.scrollY); }; window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  const voltar67 = (f: () => void) => () => { voltando67.current = true; f(); };
  // VIDA 59: depois de recarregar a página, o lugar em que se estava reabre (uma vez, na montagem).
  useEffect(() => {
    const r = lugarNaCarga59<typeof retrato58>();
    if (!r || r.lugar === undefined || r.secao === undefined || r.partes === undefined || r.inicio === undefined) return;
    setLugar(r.lugar); setSecao(r.secao); setAbaTempo(r.abaTempo); setDivisao(r.divisao); setPartes(r.partes); setExplorar(r.explorar); setInicio(r.inicio);
    setParteHistoria(r.parteHistoria); setParteVoce(r.parteVoce); setPartePessoas(r.partePessoas); setPartes67(r.partes67 ?? {});
    if (r.pessoaAberta && c.vida?.pessoas[r.pessoaAberta]) { setPessoaAberta(r.pessoaAberta); c.focarPessoa(r.pessoaAberta); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useLugares58(retrato58, endereco58, r => {
    voltando67.current = true;
    setLugar(r.lugar); setSecao(r.secao); setAbaTempo(r.abaTempo); setDivisao(r.divisao); setPartes(r.partes); setExplorar(r.explorar); setInicio(r.inicio);
    setParteHistoria(r.parteHistoria); setParteVoce(r.parteVoce); setPartePessoas(r.partePessoas); setPartes67(r.partes67 ?? {});
    setPessoaAberta(r.pessoaAberta); c.focarPessoa(r.pessoaAberta);
  }, menu ? 'menu' : celular ? 'celular' : convite ? 'convite' : '', () => { setMenu(false); setCelular(null); setConvite(null); });

  // VIDA 57 · fase 19: o modo rápido (o estado mora aqui: enquanto anda, as folhas de decisão e de resultado não abrem).
  const rapido57 = useRapido57(c);
  // VIDA 68: a decisão tomada num cartão mostra o resultado nele; a folha só abre para o resto.
  const [capturando, setCapturando] = useState(false);
  const avisoAntes68 = useRef<unknown>(null);
  const noLugar68: NoLugar68 = {
    capturar: () => { avisoAntes68.current = c.aviso; setCapturando(true); },
    soltar: () => { setCapturando(false); if (capturando) c.fecharResultado(); },
    largar: () => setCapturando(false),
    saida: capturando ? c.resultado ?? (vida.desfecho13 || c.aviso === avisoAntes68.current ? null : c.aviso) : null
  };
  if (vida.morte) return <Fim vida={vida} c={c} />;
  const i = idade(vida);
  // VIDA 67: a Semana também abre numa página inicial (o bebê continua com a frase dele).
  const semanaNoInicio = i >= 3 && inicio.tempo;
  // VIDA 68: a volta e o "Início" da área, para o alto de cada seção; uma volta só por tela.
  const areaComInicio = area === 'vida' || area === 'pessoas' || area === 'voce' || (area === 'tempo' && i >= 3) ? area : undefined;
  const irInicio68 = areaComInicio ? voltar67(() => { if (areaComInicio === 'pessoas') focar(null); voltarAoInicio(areaComInicio); }) : area === 'caminhos' ? voltar67(() => setDivisao('inicio')) : null;
  const volta68 = areaComInicio && (!inicio[areaComInicio] || (areaComInicio === 'pessoas' && pessoaAberta)) ? <Voltar31 rotulo={{ vida: 'Dinheiro e lugares', pessoas: 'Pessoas', voce: 'Eu', tempo: 'Semana' }[areaComInicio]} ir={irInicio68!} /> : null;
  // A tela fala na moeda do país onde a vida está (o motor faz o mesmo ao processar a vida).
  entrarNaVida(vida);
  const m = municipio(municipioAgora74(vida)); // VIDA 74: no intercâmbio, a cidade é a de lá

  // ERAS v2: a roupa de todo dia das pessoas desenhadas é a da década da vida na tela (`ui/eras/modaDaDecada`).
  definirDecadaDaFigura(decadaVisual(vida) ?? null);
  return (
    <div className="jogo" data-clima={climaDe(vida)} {...(decadaVisual(vida) ? { 'data-era': decadaVisual(vida) } : {})}>
      <PrimeiraEntrada vida={vida} />
      <header className="cabecalho">
        {/* VIDA 59: o Menu é o mapa do jogo e ficava atrás do logotipo, sem nome à vista. */}
        <button type="button" className="marca marca--menu59" onClick={() => setMenu(true)} aria-label="Menu"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg><span>Menu</span></button>
        <nav className="abas" aria-label="Áreas">
          {AREAS_DA_BARRA.map(a => (
            <button key={a.id} type="button" className={`aba aba--${a.id}${areaDaBarra(area) === a.id ? ' aba--ativa' : ''}`} aria-label={a.rotulo} aria-current={areaDaBarra(area) === a.id ? 'page' : undefined} onClick={() => irArea(a.id)}>
              <Icone d={a.icone} /><span>{a.rotulo}</span>{a.id === 'linha' && area !== 'linha' && pedeAtencao(vida) ? <span className="aba__ponto" aria-label="algo pede atenção" /> : null}{a.id === 'caminhos' && mesaDaCarreira64(vida).n > 0 ? <span className="aba__selo64" aria-label={`${mesaDaCarreira64(vida).n} esperando você`}>{mesaDaCarreira64(vida).n}</span> : null}
            </button>
          ))}
        </nav>
        {temCelular15(vida) && (() => { const n = selosDoCelular64(vida).total; return (
          <button type="button" className="cabecalho__celular" onClick={() => setCelular('inicio')} aria-label={`${NOME_DO_APARELHO[meioDaVida(vida)]}${n ? `: ${n} ${n === 1 ? 'novidade' : 'novidades'}` : ''}`}>
            <Icone d={vida.era ? ICONE_DO_APARELHO[meioDaVida(vida)] : ICONE_CELULAR} />{n ? <span className="cabecalho__celular-badge">{n > 9 ? '9+' : n}</span> : null}
          </button>
        ); })()}
        <button type="button" className="cabecalho__eu" onClick={() => ir('voce')} aria-label={`${vida.eu.nome}, ${i} anos: ver como você está`}>
          <RetratoDoJogador17 vida={vida} visual={vida.eu.visual} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? "eu"} tamanho={36} rotulo={vida.eu.nome} expressao={expressaoDe(vida)} />
          <span className="cabecalho__eu-texto">
            <strong>{vida.eu.nome}, {i} {i === 1 ? 'ano' : 'anos'}</strong>
            <span>{anoDe(vida.t)}{simboloDaEpoca(vida) ? <> <span className="selo-era" title="A moeda do país neste mês">{simboloDaEpoca(vida)}</span></> : null} · {nomeLugar(m.id)}{nomeDoPaisNaEpoca(vida) ? <> · <span className="selo-era" title="O país dividido">{nomeDoPaisNaEpoca(vida)}</span></> : null}</span>
          </span>
        </button>
      </header>

      <div className={`palco palco--${area}`}>
        <main className={`conteudo pagina pagina--${area}${area === 'vida' ? ` pagina--vida-${secao}` : ''}`} ref={conteudo}>
          <Partes67Contexto.Provider value={contexto67}>
          <ResultadoNoLugar68.Provider value={noLugar68}>
          <InicioDaArea68.Provider value={irInicio68}>
          <Volta68.Provider value={volta68}>
          <LimiteDeErro chave={`${area}:${secao}:${divisao}:${parteVoce}:${partePessoas}:${pessoaAberta ?? ''}:${vida.t}`}>
          {area === 'linha' && <Historia vida={vida} agir={c.agir} marca={c.marcaAno} parte={parteHistoria} irParte={setParteHistoria} irPara={ir} abrirPessoa={abrirPessoa}
            anoQuePassou={c.marcaAno > 0 ? <AnoQuePassou vida={vida} desde={c.marcaAno} abrirPessoa={abrirPessoa} /> : undefined}
            fila={<FilaAgora64 vida={vida} agir={c.agir} irPara={d => ir(d as Aba)} abrirPessoa={abrirPessoa} abrirConvite={setConvite} abrirCelular={() => setCelular('inicio')} />}
            />}
          {area === 'voce' && inicio.voce && <EuInicio31 vida={vida} irParte={p => { setParteVoce(p); sairDoInicio('voce'); }} irPara={ir} />}
          {area === 'voce' && !inicio.voce && <Voce vida={vida} agir={c.agir} irPara={ir} abrirPessoa={abrirPessoa} parte={parteVoce} irParte={setParteVoce} />}
          {area === 'pessoas' && inicio.pessoas && !pessoaAberta && <PessoasInicio31 vida={vida} abrir={focar} irParte={p => { setPartePessoas(p); sairDoInicio('pessoas'); }} irPara={ir} />}
          {area === 'pessoas' && (!inicio.pessoas || pessoaAberta) && <Pessoas vida={vida} agir={c.agir} aberta={pessoaAberta} abrir={focar} parte={partePessoas} irParte={p => { setPartePessoas(p); sairDoInicio('pessoas'); }} />}
          {area === 'caminhos' && <PaginaCaminhos vida={vida} agir={c.agir} irPara={ir} abrirPessoa={abrirPessoa} divisao={divisao} irDivisao={(d, p) => irLugar({ area: 'caminhos', divisao: d, parte: p })} parte={parte} irParte={p => irLugar({ area: 'caminhos', divisao, parte: p })} explorar={explorar} aoExplorar={setExplorar} abrirConvite={setConvite} aoVoltar={voltar67(() => setDivisao('inicio'))} />}
          {area === 'tempo' && semanaNoInicio && <SemanaInicio31 vida={vida} irPara={ir} />}
          {area === 'tempo' && !semanaNoInicio && <Tempo vida={vida} agir={c.agir} irPara={ir} aba={abaTempo} irAba={a => ir(a)} abrirPessoa={abrirPessoa} />}
          {area === 'vida' && inicio.vida && <VidaInicio31 vida={vida} agir={c.agir} irSecao={s => ir(s)} />}
          {area === 'vida' && !inicio.vida && <VidaConcreta vida={vida} agir={c.agir} secao={secao} irSecao={s => ir(s)} irPara={ir} abrirPessoa={abrirPessoa} />}
          </LimiteDeErro>
          </Volta68.Provider>
          </InicioDaArea68.Provider>
          </ResultadoNoLugar68.Provider>
          </Partes67Contexto.Provider>
        </main>
        <Lado68 vida={vida} area={area} secao={secao} irPara={ir} abrirPessoa={abrirPessoa}
          hoje={<>
            <Agora vida={vida} area={area} irPara={ir} abrirPessoa={abrirPessoa} abrirConvite={setConvite} agir={c.agir} />
            <Horizonte64 vida={vida} agir={c.agir} irPara={d => ir(d as Aba)} />
          </>}>
          {/* FIX pós-playtest humano: "Viver mais um ano" é "terminei o que queria fazer neste ano" — fica na coluna
              do lado (VIDA 68); no celular, preso embaixo, depois de tudo o que dá para ver e fazer na página. */}
          <div className="avancar avancar--rapido57">
            {/* VIDA 57 · fase 19: o modo rápido (anda sozinho até a decisão que pesa), junto do botão que fica sempre à vista. */}
            <BarraRapida57 r={rapido57} ocupado={!!vida.momento || !!vida.desfecho13 || !!c.resultado} idade={i} />
            <button type="button" className="avancar__botao" onClick={c.avancar} disabled={!!vida.momento || !!vida.desfecho13 || rapido57.fase === 'andando'}>
              <span className="avancar__rotulo">Viver mais um ano</span>
              <span className="avancar__idade">{i} → {i + 1}</span>
            </button>
          </div>
        </Lado68>
      </div>

      <nav className={`barra barra--${AREAS_DA_BARRA.length}`} aria-label="Áreas">
        {AREAS_DA_BARRA.map(a => (
          <button key={a.id} type="button" className={`barra__item barra__item--${a.id}${areaDaBarra(area) === a.id ? ' barra__item--ativo' : ''}`} aria-current={areaDaBarra(area) === a.id ? 'page' : undefined} onClick={() => irArea(a.id)}>
            <Icone d={a.icone} /><span>{a.curto}</span>{a.id === 'linha' && area !== 'linha' && pedeAtencao(vida) ? <span className="aba__ponto" aria-hidden /> : null}{a.id === 'caminhos' && mesaDaCarreira64(vida).n > 0 ? <span className="aba__selo64" aria-hidden>{mesaDaCarreira64(vida).n}</span> : null}
          </button>
        ))}
      </nav>

      {/* VIDA 13 · Ações: o resultado da escolha vem antes da próxima decisão (uma de cada vez; está salvo na vida). */}
      {rapido57.fase !== 'andando' && vida.desfecho13 && <Resultado titulo={vida.desfecho13.titulo} texto={vida.desfecho13.texto} vida={vida} pessoaId={vida.desfecho13.pessoaId} mudancas={vida.desfecho13.mudancas} desfecho={vida.desfecho13} aoFechar={() => c.agir({ tipo: 'desfecho13', oque: 'seguir' })} aoEncerrar={() => c.agir({ tipo: 'desfecho13', oque: 'encerrar' })} />}
      {rapido57.fase !== 'andando' && vida.momento && !vida.desfecho13 && <Momento vida={vida} agir={c.agir} antes={rapido57.fase === 'parado' && rapido57.parada ? <ResumoDoTrecho57 parada={rapido57.parada} /> : undefined} />}
      {rapido57.fase !== 'andando' && !vida.momento && !vida.desfecho13 && !capturando && c.resultado && <Resultado titulo={c.resultado.titulo} texto={c.resultado.texto} aoFechar={c.fecharResultado} vida={vida} pessoaId={c.resultado.pessoaId} mudancas={c.resultado.mudancas} desfecho={c.resultado.desfecho} />}
      {celular && temCelular15(vida) && <Suspense fallback={null}><Celular vida={vida} agir={c.agir} aoFechar={fecharCelular} irPara={ir} irLugar={irLugar} abrirPessoa={id => abrirPessoa(id)} appInicial={celular} /></Suspense>}
      <CopiarMemoria70 vida={c.vida} agir={c.agir} />
      {menu && <Menu c={c} aoFechar={fecharMenu} ir={l => { irLugar(l); setMenu(false); }} abrirPessoa={id => { abrirPessoa(id); setMenu(false); }} />}
      {convite && !vida.momento && <DetalheDaOportunidade vida={vida} id={convite} agir={c.agir} aoFechar={() => setConvite(null)} abrirPessoa={abrirPessoa} />}
    </div>
  );
}

const ROTULO_NOTICIA: Record<Noticia['categoria'], string> = { pessoas: 'Pessoas', familia: 'Família', trabalho: 'Trabalho', cidade: 'A cidade', portas: 'Uma porta', vida: 'Pessoas' };

/**
 * REWORK 5 — "Enquanto isso": o que o MUNDO fez no ano que passou, sem o jogador escolher (`mundoVivo.noticiasDoAno`,
 * lido da Linha da Vida — uma fonte só). Ano tranquilo não inventa notícia: a seção some.
 */
function EnquantoIsso({ vida, desde, abrirPessoa }: { vida: Vida; desde: number; abrirPessoa: (id: string) => void }) {
  const ns = noticiasDoAno(vida, desde);
  if (!ns.length) return null;
  return (
    <section className="enquanto" aria-label="Enquanto isso">
      <h2 className="enquanto__titulo">Enquanto isso</h2>
      <ul className="enquanto__lista">
        {ns.map((n, k) => {
          const p = n.pessoas.map(id => vida.pessoas[id]).find(x => x && vida.vinculos[x.id]);
          return (
            <li key={k} className={`enquanto__item enquanto__item--${n.categoria}${n.tom ? ` enquanto__item--${n.tom}` : ''}`}>
              <span className="enquanto__tipo">{ROTULO_NOTICIA[n.categoria]}</span>
              <span className="enquanto__texto">{n.texto}</span>
              {p && <button type="button" className="enquanto__pessoa" onClick={() => abrirPessoa(p.id)}>Ver {p.nome}</button>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/**
 * REWORK 6 — o ano que passou, junto: o fechamento das carreiras especiais e o que o mundo fez (`EnquantoIsso`). Ano
 * tranquilo, sem nada disso, não ganha caixa vazia — a biografia logo abaixo já marca "este ano".
 */
export function AnoQuePassou({ vida, desde, abrirPessoa }: { vida: Vida; desde: number; abrirPessoa: (id: string) => void }) {
  const temFechamento = fechamentoDoAno(vida).length > 0;
  const temNoticias = noticiasDoAno(vida, desde).length > 0;
  const conquistasTodas = conquistasDoAno(vida);
  // REWORK 9.5: a rotina que o ano teve (a fotografia do ano) — só quando há o que dizer.
  const rotina = rotinaDoAno(vida);
  // VIDA 12.5: o momento marcante do ano (o casamento, o filho, o título, a casa própria…) abre o ano que passou, com uma
  // entrada curta — só o que a Retrospectiva também chama de marcante, e só deste ano.
  // 12.7: `desde` é uma posição na biografia, não um mês — a conta antiga (m.t >= desde) deixava passar a vida inteira, e
  // o título de dois anos atrás continuava abrindo o ano. Agora: só o que aconteceu nos últimos 12 meses, sem repetir.
  const vistos = new Set<string>();
  const marcantes = memoriasDaVida(vida).filter(m => m.destaque === 2 && m.t > vida.t - 12 && m.tipo !== 'nascimento')
    .filter(m => (vistos.has(m.titulo) ? false : (vistos.add(m.titulo), true))).slice(-3).reverse();
  // 12.7: o que já abre o ano num cartão não se repete na lista das conquistas (o mesmo título, duas vezes).
  const nosCartoes = marcantes.map(m => (m.titulo.split(': ')[1] ?? m.titulo).toLowerCase());
  const conquistas = conquistasTodas.filter(l => !nosCartoes.some(t => t.length > 3 && l.toLowerCase().includes(t)));
  if (!temFechamento && !temNoticias && !rotina && !conquistas.length && !marcantes.length) return null;
  return (
    <div className="ano-que-passou" id="ano-que-passou">
      {marcantes.length > 0 && (
        <section className="celebracao" aria-label="O que marcou o ano">
          {marcantes.map((m, k) => (
            <div key={m.id} className={`celebracao__cartao retro--${m.categoria}${k === 0 && marcantes.length > 1 ? ' celebracao__cartao--destaque' : ''}`}>
              <span className="celebracao__icone" aria-hidden="true"><IconeDaMemoria categoria={m.categoria} tamanho={k === 0 && marcantes.length > 1 ? 32 : 26} /></span>
              <div>{k === 0 && marcantes.length > 1 && <p className="celebracao__kicker">O destaque do ano</p>}<p className="celebracao__titulo">{m.titulo}</p><p className="celebracao__texto">{m.texto}</p></div>
            </div>
          ))}
        </section>
      )}
      {/* REWORK 10.5 · EVT-06: a conquista do ano vem primeiro (antes, só na Linha da Vida, para quem procurasse). */}
      {conquistas.length > 0 && (
        <section className="fechamento fechamento--conquistas" aria-label="As conquistas do ano">
          <div className="temporada"><p className="temporada__titulo">{conquistas.length === 1 ? 'A conquista do ano' : 'As conquistas do ano'}</p>{conquistas.map((l, k) => <p key={k} className="temporada__linha conquista-do-ano">{l}</p>)}</div>
        </section>
      )}
      {temFechamento && <FechamentoDoAno vida={vida} />}
      {rotina && (
        <section className="fechamento fechamento--rotina" aria-label="A rotina do ano">
          <div className="temporada"><p className="temporada__titulo">{rotina.titulo}</p>{rotina.linhas.map((l, k) => <p key={k} className={k === 0 ? 'temporada__linha' : 'nota'}>{l}</p>)}</div>
        </section>
      )}
      {temNoticias && <EnquantoIsso vida={vida} desde={desde} abrirPessoa={abrirPessoa} />}
    </div>
  );
}

/** O fechamento do ano das carreiras especiais (temporada, obra, mandato, negócio): só quando há o que contar. */
export function FechamentoDoAno({ vida }: { vida: Vida }) {
  const f = fechamentoDoAno(vida);
  if (!f.length) return null;
  return (
    <section className="fechamento" aria-label="O ano que passou">
      {f.map(x => (
        <div key={x.titulo} className="temporada">
          <p className="temporada__titulo">{x.titulo}</p>
          {x.linhas.map((l, k) => <p key={k} className={k === 0 ? 'temporada__linha' : 'nota'}>{l}</p>)}
        </div>
      ))}
    </section>
  );
}

/**
 * O painel "Agora": o que pede atenção — sem repetir as áreas. Quem mora
 * com você, quem precisa de você, as portas abertas (levando para a área
 * certa), o que está em andamento; o dinheiro só quando aperta.
 */
function Agora({ vida, area, irPara, abrirPessoa, agir }: { vida: Vida; area: Area; irPara: (a: Aba) => void; abrirPessoa: (id: string) => void; abrirConvite?: (id: string) => void; agir?: (a: Acao) => boolean }) {
  // VIDA 64: o que pede o jogador (a espera, a porta, o dinheiro, a mesa, o conflito, a gente) mora na fila única "Agora"
  // (`v64/fila64`); este painel guarda o resto: os atalhos, quem mora com você, o que está em andamento.
  const casa = emCasa(vida);
  const pessoal = sinalPessoal(vida);
  const i = idade(vida);
  const processos = vida.processos.filter(p => p.tipo !== 'gestacao');
  const andamento: string[] = processos.map(p => (p.tipo === 'cnh' ? `Tirando ${habilitacaoDaVida(vida).a}` : p.tipo === 'adocao' ? 'Processo de adoção' : p.tipo === 'tratamento' ? `Na fila de tratamento ${redeDeSaude(vida).do}` : 'Mudança marcada'));
  if (vida.trabalho.candidaturas.length) andamento.push('Esperando o resultado do concurso');
  if (vida.trabalho.atual?.formacaoAte) andamento.push(`Curso de formação até ${anoDe(vida.trabalho.atual.formacaoAte)}`);
  if (vida.caminhos.esporte?.fase === 'base') andamento.push(`Na base ${doClube(vida.caminhos.esporte.clube)}`);
  if (vida.caminhos.politica?.campanha) andamento.push(`Em campanha até ${MESES[mesDe(vida.caminhos.politica.campanha.tEleicao)]} de ${anoDe(vida.caminhos.politica.campanha.tEleicao)}`);
  return (
    <div className="painel-agora painel-agora--casa64">
      {/* VIDA 25: a carteira de motorista, lembrada quando há motivo (idade, veículo sem carteira) — uma vez por motivo. */}
      {agir && <LembreteCnh25 vida={vida} agir={agir} />}
      {pessoal && area !== 'voce' && (
        <button type="button" className="agora-voce" onClick={() => irPara(sinalDeSaude(vida) ? 'prontuario' : 'voce')}>
          <RetratoDoJogador17 vida={vida} visual={vida.eu.visual} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? "eu"} tamanho={34} rotulo="Você" expressao={expressaoDe(vida)} />
          <span>{pessoal}</span>
        </button>
      )}
      <h2 className="painel-agora__titulo">{foraAgora74(vida) ? `Na casa, em ${foraAgora74(vida)!.cidade}` : 'Em casa'}</h2>
      {casa.pessoas.length ? (
        <ul className="agora-pessoas">
          {casa.pessoas.map(p => (
            <li key={p.id}>
              <button type="button" className="agora-pessoa" onClick={() => abrirPessoa(p.id)}>
                <Retrato visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.pet?.semente ?? p.id} tamanho={34} rotulo={p.nome} especie={p.especie} porte={p.pet?.porte} />
                <span className="agora-pessoa__nome">{p.nome}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : <p className="agora-nota">{casa.texto}</p>}
      {andamento.length > 0 && (
        <>
          <h2 className="painel-agora__titulo">Em andamento</h2>
          <ul className="agora-processos">
            {andamento.map((p, k) => <li key={k}>{p}</li>)}
          </ul>
        </>
      )}
    </div>
  );
}

function Menu({ c, aoFechar, ir, abrirPessoa }: { c: ControleVida; aoFechar: () => void; ir: (l: Lugar) => void; abrirPessoa: (id: string) => void }) {
  const [notas, setNotas] = useState(false);
  const [avisos, setAvisos] = useState(false);
  const [glossario, setGlossario] = useState(false);
  if (glossario) return <Glossario aoFechar={() => setGlossario(false)} />;
  if (notas) return <Novidades aoFechar={() => setNotas(false)} historico />;
  if (avisos && c.vida) return <UltimosAvisos vida={c.vida} aoFechar={() => setAvisos(false)} ir={ir} abrirPessoa={abrirPessoa} />;
  return (
    // REWORK 6.5: a folha comum (prende o foco, fecha com Esc, devolve o foco a quem abriu) — antes, uma cópia sem teclado.
    // VIDA 26.1: a central "Onde fica cada coisa" vem primeiro (é o que mais se procura no Menu), numa folha ampla.
    <Folha titulo="VIDA" rotulo="Menu" aoFechar={aoFechar} largura="ampla">
        <Central26 vida={c.vida ?? undefined} ir={ir} />
        {/* VIDA 64: os atalhos guardados com a estrela moram no Menu (antes, um quarto sistema de navegação no Hoje). */}
        {c.vida && <SeusAtalhos vida={c.vida} agir={c.agir} />}
        <div className="menu menu--jogo">
          <h2 className="subtitulo">O jogo</h2>
          <SeletorTema />
          <SeletorMovimento77 />
          <VoltarAoPonto69 />
          <MenuMemoria70 vida={c.vida} agir={c.agir} />
          <PreferenciasDeAcesso />
          <button type="button" className="botao botao--secundario" onClick={() => setNotas(true)}>Novidades da atualização</button>
          {c.vida && <button type="button" className="botao botao--secundario" onClick={() => setAvisos(true)}>Últimos avisos</button>}
          <button type="button" className="botao botao--secundario" onClick={() => setGlossario(true)}>Glossário: o que cada nome quer dizer</button>
          <p className="nota">Sua vida é salva a cada passo, neste aparelho. Para continuar em outro, guarde uma cópia de tudo e traga lá.</p>
          <button type="button" className="botao botao--secundario" onClick={() => { aoFechar(); c.setTela('conquistas'); }}>Conquistas</button>
          <button type="button" className="botao botao--secundario" onClick={() => { aoFechar(); c.setTela('copia'); }}>Cópia de tudo: guardar ou trazer</button>
          <button type="button" className="botao botao--secundario" onClick={() => c.exportar()}>Exportar esta vida (arquivo)</button>
          <BaixarApp compacto />
          <button type="button" className="botao botao--secundario" onClick={() => { c.setSom(!c.som); }}>{c.som ? 'Desligar o som' : 'Ligar o som'}</button>
          <button type="button" className="botao botao--secundario" onClick={() => { aoFechar(); c.setTela('inicio'); }}>Voltar ao início</button>
          <button type="button" className="botao botao--perigo" onClick={() => { if (window.confirm('Apagar esta vida e começar outra? Não dá para desfazer.')) { aoFechar(); c.recomecar(); } }}>Abandonar esta vida</button>
        </div>
    </Folha>
  );
}

import { Novidades } from '../janelaDeNovidades';
import { lembraOPonto69 } from '../v69/voltar69';
import { VoltarAoPonto69 } from '../v69/VoltarAoPonto69';
import { CopiarMemoria70, MenuMemoria70 } from '../v70/MenuMemoria70';
import { Tempo } from '../jogo/Tempo';
import { Central26 } from '../v26/central/Central26';
import { EuInicio31, PessoasInicio31, SemanaInicio31, VidaInicio31 } from '../v31/InicioDasAreas31';
import { Voltar31 } from '../v31/Inicio31';
import { pedirAbaEmpresas, pedirPartePatrimonio } from '../v31/destinoPatrimonio';
import { DetalheDaOportunidade } from '../jogo/Alcance';
import { guardarCompras } from '../jogo/memoriaDeCompras';
import { EVENTO_IR_PIERCINGS } from '../v14/aparencia/irAosPiercings';

/** Há algo no Hoje pedindo você (uma porta com prazo, um conflito na semana, alguém precisando)? O ponto na barra. */
function pedeAtencao(v: Vida): boolean {
  return quantosPedem64(v) > 0;
}
