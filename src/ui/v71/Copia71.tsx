/**
 * VIDA 71 · CÓPIA DE TUDO: guardar as três vidas, as peças, a estante e as preferências num arquivo; trazer de outro
 * aparelho; e, no app, saber se há versão nova. Abrir um arquivo só mostra. Nada muda antes de a pessoa mandar, e o que
 * sai fica guardado até o próximo ano vivido.
 */
import { useCallback, useEffect, useId, useState, type ReactNode } from 'react';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { peca70 } from '../../motor/dados/desafios70';
import { nomeLugar } from '../../motor/dados/lugares';
import type { ControleVida } from '../useVida';
import { Retrato } from '../avatar/Retrato';
import { VERSAO_ATUAL } from '../novidadesVersao';
import { compararVida71, dizerPref71, lerCopia71, LIMITE_COPIA71, novidades71, planoInicial71, type Conteudo71, type Copia71 as Copia, type Lugar71, type Plano71 } from '../persistencia/copia71';
import { haNova71, noApp71, procurarVersao71, SITE71, ultimaProcura71 } from '../pwa/versaoNova71';
import { BaixarApp, podeBaixarApp } from '../telas/BaixarApp';
import { Partes67, Partes67Contexto } from '../v67/Partes67';
import './copia71.css';

const anos = (n: number) => `${n} ${n === 1 ? 'ano' : 'anos'}`;
const quem = (v: Vida) => (v.morte ? `${v.eu.nome} (legado)` : `${v.eu.nome}, ${idade(v)}`);
const porExtenso = (v: Vida) => (v.morte ? `${v.eu.nome} ${v.eu.sobrenome}, legado` : `${v.eu.nome} ${v.eu.sobrenome}, ${anos(idade(v))}`);
const lista = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);
const dia = (iso: string) => new Date(iso).toLocaleDateString('pt-BR');
const dizConquistas = (n: number) => (n === 1 ? 'Uma conquista' : `${n} conquistas`);
const nomeDaPeca = (id: string) => peca70(id)?.nome ?? id;
const Rosto = ({ v, t }: { v: Vida; t: number }) => <Retrato especie={undefined} genero={v.eu.genero} idade={idade(v)} visual={v.eu.visual} semente="eu" tamanho={t} rotulo={porExtenso(v)} />;

function Gavetas({ aqui, entra }: { aqui: Lugar71[]; entra?: (k: number) => Vida | null }) {
  return <ul className="gavetas71" aria-label={entra ? 'Como os espaços vão ficar' : 'Os três espaços'}>{aqui.map((x, k) => {
    const e = entra?.(k) ?? null, daqui = x && 'vida' in x ? x.vida : null, v = e ?? daqui;
    return <li key={k} className={e ? (x ? 'gavetas71--sai' : 'gavetas71--chega') : undefined}>
      <small>Vida {k + 1}</small>
      {v ? <Rosto v={v} t={48} /> : <i aria-hidden="true">{x ? '?' : '+'}</i>}
      <b>{v ? quem(v) : x ? 'Não abre' : 'Vazia'}</b>
      {v && <small>{e ? (daqui ? `sai ${quem(daqui)}` : x ? 'sai a que não abre' : 'chega') : entra ? 'fica' : nomeLugar(v.moradia.municipioId)}</small>}
    </li>;
  })}</ul>;
}
function Linha({ t, s, lado }: { t: string; s?: ReactNode; lado?: ReactNode }) {
  return <div className="copia71__linha"><div><b>{t}</b>{s && <small>{s}</small>}</div>{lado}</div>;
}
const Ficha = ({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) => <button type="button" className="ficha71" aria-pressed={on} onClick={onClick}>{children}</button>;
const SimNao = ({ rotulo, on, mudar }: { rotulo: string; on: boolean; mudar: (x: boolean) => void }) => <div className="copia71__fichas" role="group" aria-label={rotulo}><Ficha on={on} onClick={() => mudar(true)}>Sim</Ficha><Ficha on={!on} onClick={() => mudar(false)}>Não</Ficha></div>;

type Arquivo = { nome: string; copia: Copia; plano: Plano71 } | { nome: string; motivo: string; nova?: boolean };

export function Copia71({ c }: { c: ControleVida }) {
  const [partes, setPartes] = useState<Record<string, string>>({});
  const mudar = useCallback((k: string, p: string) => setPartes(x => ({ ...x, [k]: p })), []);
  const [aqui, setAqui] = useState<Conteudo71 | null>(null);
  const [semLer, setSemLer] = useState(false);
  const [volta, setVolta] = useState(false);
  const [arq, setArq] = useState<Arquivo | null>(null);
  const [conferindo, setConferindo] = useState(false);
  const [fim, setFim] = useState<string[] | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [recado, setRecado] = useState<{ t: string; ruim?: boolean } | null>(null);
  const [ultima, setUltima] = useState<string | null>(() => { try { return localStorage.getItem('VIDA_COPIA_EM'); } catch { return null; } });
  const { lerTudo71, haVolta71, pronto } = c;
  const reler = useCallback(async () => {
    try { const x = await lerTudo71(); setAqui(x); setSemLer(false); } catch { setSemLer(true); }
    setVolta(await haVolta71());
  }, [lerTudo71, haVolta71]);
  useEffect(() => { if (pronto) void reler(); }, [pronto, reler]);

  const guardar = async () => {
    setOcupado(true); setRecado(null);
    const ok = await c.guardarTudo71();
    setOcupado(false);
    if (ok) setUltima(new Date().toISOString());
    setRecado(ok ? { t: 'Cópia guardada nos downloads deste aparelho.' } : { t: 'Não deu para fazer a cópia agora. Nada mudou.', ruim: true });
  };
  const abrir = async (f: File | undefined) => {
    if (!f || !aqui || !c.motor71) return;
    setRecado(null); setFim(null); setConferindo(false); setOcupado(true);
    try {
      if (f.size > LIMITE_COPIA71) setArq({ nome: f.name, motivo: 'O arquivo é grande demais para ser uma cópia do VIDA.' });
      else {
        const r = lerCopia71(await f.text(), c.motor71, VERSAO_ATUAL);
        setArq(r.tipo === 'ok' ? { nome: f.name, copia: r.copia, plano: planoInicial71(aqui, r.copia) } : { nome: f.name, motivo: r.motivo, ...(r.nova ? { nova: true } : {}) });
      }
    } catch { setArq({ nome: f.name, motivo: 'Não deu para ler este arquivo.' }); }
    setOcupado(false);
  };
  const trazer = async (x: { copia: Copia; plano: Plano71 }) => {
    if (!aqui) return;
    setOcupado(true); setRecado(null);
    const n = novidades71(aqui, x.copia), feito: string[] = [];
    x.plano.vai.forEach((k, j) => { const l = x.copia.vidas[j], sai = aqui.vidas[k]; if (k >= 0 && l && 'vida' in l) feito.push(`${porExtenso(l.vida)}, na Vida ${k + 1}${sai ? `, no lugar de ${'vida' in sai ? quem(sai.vida) : 'uma vida que não abria'}` : ''}`); });
    if (x.plano.pecas && n.pecas.length) feito.push(`${n.pecas.length === 1 ? 'Uma peça' : `${n.pecas.length} peças`}: ${lista(n.pecas.map(nomeDaPeca))}`);
    if (x.plano.pecas && n.conquistas) feito.push(dizConquistas(n.conquistas));
    if (x.plano.livros && n.livros.length) feito.push(`${n.livros.length === 1 ? 'Um livro' : `${n.livros.length} livros`} na estante`);
    if (x.plano.livros && n.passadas) feito.push(`${n.passadas === 1 ? 'Uma vida passada' : `${n.passadas} vidas passadas`} na lista`);
    if (x.plano.pref && n.pref) feito.push('As preferências da cópia');
    const ok = await c.trazerTudo71(aqui, x.copia, x.plano);
    setOcupado(false); setConferindo(false);
    if (ok) { setArq(null); setFim(feito); } else setRecado({ t: 'Não deu para trazer: pode ter faltado espaço neste aparelho. Tudo continua como estava.', ruim: true });
    if (ok) await reler();
    window.scrollTo?.({ top: 0 });
  };
  const desfazer = async () => {
    setOcupado(true);
    const ok = await c.desfazerTudo71();
    setOcupado(false);
    if (ok) { setFim(null); setArq(null); await reler(); }
    setRecado(ok ? { t: 'Tudo voltou a ser como era antes. Se foi engano, desfaça de novo.' } : { t: 'Não deu para desfazer agora. Nada mudou.', ruim: true });
  };

  const p = { c, aqui, arq, ocupado, volta };
  return (
    <main className="copia71">
      <button type="button" className="botao botao--discreto" disabled={ocupado} onClick={() => c.setTela(c.vida ? 'jogo' : 'inicio')}>← {c.vida ? 'Voltar ao jogo' : 'Início'}</button>
      <h1>Cópia de tudo</h1>
      {recado && <p className={`copia71__recado${recado.ruim ? ' copia71__recado--ruim' : ''}`} role={recado.ruim ? 'alert' : 'status'}>{recado.t}</p>}
      {semLer ? <p role="alert">Não deu para ler as vidas deste aparelho agora. Feche outras abas do jogo e abra de novo.</p> : !aqui ? <p className="nota" role="status">Abrindo…</p> : (
        <Partes67Contexto.Provider value={{ partes, mudar }}>
          <Partes67 chave="copia71" rotulo="Partes da cópia de tudo" padrao="guardar" partes={[
            { id: 'guardar' as const, rotulo: 'Guardar', ver: () => <Guardar aqui={aqui} ultima={ultima} ocupado={ocupado} guardar={guardar} /> },
            { id: 'trazer' as const, rotulo: 'Trazer', ver: () => fim
              ? <section><h2>Pronto</h2><ul>{fim.map(x => <li key={x}>{x}</li>)}</ul><Gavetas aqui={aqui.vidas} /><p>Se não era isso, dá para voltar atrás até você viver o próximo ano.</p><div className="copia71__botoes"><button type="button" className="botao botao--secundario" disabled={ocupado} onClick={() => void desfazer()}>Desfazer</button><button type="button" className="botao botao--principal" onClick={() => c.setTela('inicio')}>Está certo</button></div></section>
              : !arq || !('copia' in arq) ? <Escolher {...p} fechar={() => setArq(null)} abrir={abrir} desfazer={desfazer} verApp={() => mudar('copia71', 'app')} />
              : conferindo ? <Conferir aqui={aqui} x={arq} ocupado={ocupado} voltar={() => setConferindo(false)} trazer={() => void trazer(arq)} />
              : <Dentro aqui={aqui} x={arq} ocupado={ocupado} mudar={plano => setArq({ ...arq, plano })} fechar={() => setArq(null)} seguir={sai => { if (sai) { setConferindo(true); window.scrollTo?.({ top: 0 }); } else void trazer(arq); }} /> },
            ...(noApp71() || podeBaixarApp() ? [{ id: 'app' as const, rotulo: 'O app', ver: () => <App semCopia={!ultima} guardar={guardar} /> }] : [])
          ]} />
        </Partes67Contexto.Provider>
      )}
    </main>
  );
}

function Guardar({ aqui, ultima, ocupado, guardar }: { aqui: Conteudo71; ultima: string | null; ocupado: boolean; guardar: () => Promise<void> }) {
  const feitas = Object.keys(aqui.estatisticas.conquistas76 ?? {}).length, pecas = aqui.estatisticas.desbloqueios ?? [], nada = !aqui.vidas.some(Boolean) && !pecas.length && !feitas && !aqui.livros.length && !aqui.estatisticas.historico.length;
  return <>
    <section><h2>O que vai no arquivo</h2><Gavetas aqui={aqui.vidas} />
      <Linha t="Peças exclusivas" s={pecas.length ? lista(pecas.map(nomeDaPeca)) : 'Nenhuma ainda'} lado={<span>{pecas.length}</span>} />
      <Linha t="Conquistas" lado={<span>{feitas}</span>} />
      <Linha t="Estante" s={aqui.livros.length ? `${aqui.livros.slice(0, 4).map(l => l.nome).join(', ')}${aqui.livros.length > 4 ? ` e mais ${aqui.livros.length - 4}` : ''}` : 'Nenhum livro ainda'} lado={<span>{aqui.livros.length}</span>} />
      <Linha t="Vidas passadas" lado={<span>{aqui.estatisticas.historico.length}</span>} />
      <Linha t="Preferências" s={dizerPref71(aqui.pref)} />
    </section>
    <div className="copia71__botoes"><button type="button" className="botao botao--principal" disabled={ocupado || nada} onClick={() => void guardar()}>{nada ? 'Ainda não há o que guardar' : 'Guardar cópia de tudo'}</button><small>{ultima ? `Última cópia: ${dia(ultima)}` : 'Você ainda não guardou nenhuma cópia'}</small></div>
    <section><h2>Para levar a outro aparelho</h2><ol><li>Guarde a cópia aqui.</li><li>Mande o arquivo para você, por mensagem ou e-mail.</li><li>No outro aparelho, abra o VIDA, toque em Cópia de tudo e depois em Trazer.</li></ol><p className="nota">Quem tiver o arquivo pode ler as suas vidas. Os momentos do "E se?" ficam só neste aparelho.</p></section>
  </>;
}

function Escolher({ arq, volta, ocupado, abrir, fechar, desfazer, verApp }: { arq: Arquivo | null; volta: boolean; ocupado: boolean; abrir: (f: File | undefined) => Promise<void>; fechar: () => void; desfazer: () => Promise<void>; verApp: () => void }) {
  const id = useId();
  const ruim = arq && 'motivo' in arq ? arq : null;
  return <>
    {ruim ? <section role="alert"><h2>Este arquivo não abriu</h2><p>{ruim.motivo}</p><p>As suas vidas continuam como estavam.</p></section>
      : <p>Abrir um arquivo não muda nada. Primeiro você vê o que tem dentro. Vale a cópia de tudo e também o arquivo de uma vida só.</p>}
    <div className="copia71__botoes">
      <label className="botao botao--principal importar__botao" htmlFor={id}>{ocupado ? 'Lendo o arquivo…' : ruim ? 'Escolher outro arquivo' : 'Escolher o arquivo'}</label>
      {/* Um arquivo que passou por aplicativo de mensagem pode perder o tipo: por isso a lista larga. */}
      <input id={id} className="sr-only" type="file" disabled={ocupado} accept=".json,application/json,text/plain,application/octet-stream" onChange={e => { const f = e.target.files?.[0]; void abrir(f); e.target.value = ''; }} />
      {ruim?.nova && (noApp71() || podeBaixarApp()) && <button type="button" className="botao botao--secundario" onClick={() => { fechar(); verApp(); }}>Ver a versão do app</button>}
      {volta && <button type="button" className="botao botao--secundario" disabled={ocupado} onClick={() => void desfazer()}>Desfazer a última troca</button>}
    </div>
  </>;
}

type Aberto = { nome: string; copia: Copia; plano: Plano71 };
const chegaEm = (x: Aberto, k: number): Vida | null => { const j = x.plano.vai.indexOf(k), l = j >= 0 ? x.copia.vidas[j] : null; return l && 'vida' in l ? l.vida : null; };

function Dentro({ aqui, x, ocupado, mudar, fechar, seguir }: { aqui: Conteudo71; x: Aberto; ocupado: boolean; mudar: (p: Plano71) => void; fechar: () => void; seguir: (sai: boolean) => void }) {
  const { copia, plano } = x, n = novidades71(aqui, copia);
  const saem = aqui.vidas.flatMap((l, k) => (l && chegaEm(x, k) ? ['vida' in l ? quem(l.vida) : `a Vida ${k + 1}, que não abre`] : []));
  const nada = !plano.vai.some(k => k >= 0) && !(plano.pecas && (n.pecas.length || n.conquistas)) && !(plano.livros && (n.livros.length || n.passadas)) && !(plano.pref && n.pref);
  const para = (j: number, k: number) => mudar({ ...plano, vai: plano.vai.map((z, m) => (m === j ? k : k >= 0 && z === k ? -1 : z)) });
  const temLivros = copia.livros.length > 0 || copia.estatisticas.historico.length > 0;
  const chegam = [...(n.livros.length ? [`${n.livros.length === 1 ? 'o livro' : 'os livros'} de ${lista(n.livros.slice(0, 5).map(l => l.nome))}${n.livros.length > 5 ? ` e mais ${n.livros.length - 5}` : ''}`] : []), ...(n.passadas ? [n.passadas === 1 ? 'uma vida passada' : `${n.passadas} vidas passadas`] : [])];
  return <>
    <div className="copia71__linha"><div><b>{copia.umaVida ? 'Arquivo de uma vida' : 'Cópia de tudo'}</b><small>{[copia.em && `de ${dia(copia.em)}`, copia.jogo && `VIDA ${copia.jogo}`, x.nome].filter(Boolean).join(' · ')}</small></div><button type="button" className="botao botao--secundario" onClick={fechar}>Fechar</button></div>
    <section><h2>{copia.umaVida ? 'A vida do arquivo' : 'As vidas da cópia'}</h2>
      {!copia.vidas.some(Boolean) && <p>Nenhuma vida nesta cópia.</p>}
      {copia.vidas.map((l, j) => {
        if (!l) return null;
        if (!('vida' in l)) return <div className="copia71__vida" key={j}><i aria-hidden="true">?</i><div><b>Uma vida que não abriu</b><small>{l.motivo} As outras seguem valendo.</small></div></div>;
        const v = l.vida, cp = compararVida71(v, aqui.vidas);
        return <div className="copia71__vida" key={j}>
          <Rosto v={v} t={56} /><div><b>{porExtenso(v)}</b><small>{nomeLugar(v.moradia.municipioId)}, {anoDe(v.t)}</small></div>
          <small className={cp.atras ? 'copia71__ruim' : undefined}>{cp.texto}</small>
          <div className="copia71__fichas" role="group" aria-label={`Para onde vai ${v.eu.nome}`}>
            <Ficha on={plano.vai[j] < 0} onClick={() => para(j, -1)}>Não trazer</Ficha>
            {aqui.vidas.map((y, k) => <Ficha key={k} on={plano.vai[j] === k} onClick={() => para(j, k)}>{!y ? `Vida ${k + 1}, vazia` : `Vida ${k + 1}, no lugar de ${'vida' in y ? y.vida.eu.nome : 'uma que não abre'}`}</Ficha>)}
          </div>
        </div>;
      })}
    </section>
    <section><h2>Como vai ficar</h2><Gavetas aqui={aqui.vidas} entra={k => chegaEm(x, k)} />
      {saem.length > 0 && <p className="copia71__ruim">{saem.length > 1 ? 'Saem' : 'Sai'} deste aparelho: {lista(saem)}.</p>}
      {((copia.estatisticas.desbloqueios?.length ?? 0) > 0 || !!copia.estatisticas.conquistas76) && <Linha t="Juntar as peças e as conquistas" s={n.pecas.length + n.conquistas ? `Chega: ${lista([...n.pecas.map(nomeDaPeca), ...(n.conquistas ? [dizConquistas(n.conquistas).toLowerCase()] : [])])}. Nada sai.` : 'Você já tem todas.'} lado={n.pecas.length + n.conquistas > 0 && <SimNao rotulo="Juntar as peças e as conquistas" on={plano.pecas} mudar={y => mudar({ ...plano, pecas: y })} />} />}
      {temLivros && <Linha t="Juntar a estante e as vidas passadas" s={<>{chegam.length ? `Chega: ${lista(chegam)}. Nada sai.` : n.sobram ? '' : 'Você já tem tudo.'}{n.sobram > 0 && ` A estante guarda 24 livros: ${n.sobram === 1 ? 'um fica' : `${n.sobram} ficam`} de fora.`}</>} lado={chegam.length > 0 && <SimNao rotulo="Juntar a estante e as vidas passadas" on={plano.livros} mudar={y => mudar({ ...plano, livros: y })} />} />}
      {Object.keys(copia.pref).length > 0 && <Linha t="Usar as preferências da cópia" s={n.pref ? `Da cópia: ${dizerPref71(copia.pref)}. Daqui: ${dizerPref71(aqui.pref)}.` : 'São as mesmas daqui.'} lado={n.pref && <SimNao rotulo="Usar as preferências da cópia" on={plano.pref} mudar={y => mudar({ ...plano, pref: y })} />} />}
      <div className="copia71__botoes copia71__botoes--fim"><button type="button" className="botao botao--principal" disabled={nada || ocupado} onClick={() => seguir(saem.length > 0)}>{ocupado ? 'Trazendo…' : nada ? 'Nada escolhido' : saem.length ? 'Conferir o que sai' : 'Trazer'}</button></div>
    </section>
  </>;
}

function Conferir({ aqui, x, ocupado, voltar, trazer }: { aqui: Conteudo71; x: Aberto; ocupado: boolean; voltar: () => void; trazer: () => void }) {
  const saem = aqui.vidas.flatMap((l, k) => { const por = chegaEm(x, k); return l && por ? [{ l, k, por }] : []; });
  const dizer = (l: NonNullable<Lugar71>, por: Vida) => {
    if (!('vida' in l)) return `Dá lugar a ${quem(por)}`;
    const v = l.vida;
    if (v.id !== por.id || v.eu.tNasc !== por.eu.tNasc) return `Dá lugar a ${quem(por)}, que é outra vida`;
    if (por.t < v.t) return `Volta a ${anoDe(por.t)}: o que aconteceu de lá até ${anoDe(v.t)} se perde`;
    return por.t > v.t ? `Segue em ${anoDe(por.t)}, a mesma vida mais adiante` : 'É a mesma vida, no mesmo ano, com o que está na cópia';
  };
  return <section><h2>{saem.length === 1 ? 'Uma vida daqui vai sair' : `${saem.length} vidas daqui vão sair`}</h2>
    {saem.map(({ l, k, por }) => <div className="copia71__vida" key={k}>{'vida' in l ? <Rosto v={l.vida} t={56} /> : <i aria-hidden="true">?</i>}<div><b>{'vida' in l ? porExtenso(l.vida) : 'A vida que não abre'}, da Vida {k + 1}</b><small>{dizer(l, por)}</small></div></div>)}
    <p>Antes de trocar, o jogo guarda sozinho como está agora. Você pode desfazer até viver o próximo ano.</p>
    <div className="copia71__botoes"><button type="button" className="botao botao--principal" disabled={ocupado} onClick={voltar}>Voltar e rever</button><button type="button" className="botao botao--secundario" disabled={ocupado} onClick={trazer}>{ocupado ? 'Trocando…' : 'Trocar mesmo assim'}</button></div>
  </section>;
}

function App({ semCopia, guardar }: { semCopia: boolean; guardar: () => Promise<void> }) {
  const [p, setP] = useState(ultimaProcura71), [diz, setDiz] = useState('');
  if (!noApp71()) return <section><h2>O VIDA no celular</h2><BaixarApp /></section>;
  const nova = haNova71(p) ? p.apk : null;
  const procurar = async () => {
    setDiz('Procurando…');
    const r = await procurarVersao71();
    setP(r.procura);
    setDiz(!r.respondeu ? 'O site não respondeu. Confira a internet e tente de novo.' : haNova71(r.procura) ? `Há uma versão nova: VIDA ${r.procura.apk}.` : 'O seu app está em dia.');
  };
  return <>
    <section><h2>O app neste aparelho</h2>
      <Linha t="Versão instalada" lado={<span>VIDA {VERSAO_ATUAL}</span>} /><Linha t="Versão no site" lado={<span>{p?.apk ? `VIDA ${p.apk}` : 'Ainda não se sabe'}</span>} /><Linha t="Última procura" lado={<span>{p ? new Date(p.em).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : 'Nenhuma'}</span>} />
      <div className="copia71__botoes">{nova && <a className="botao botao--principal" href={SITE71} target="_blank" rel="noopener noreferrer">Baixar no site</a>}<button type="button" className="botao botao--secundario" onClick={() => void procurar()}>Procurar agora</button><span role="status">{diz}</span></div>
    </section>
    {nova && <section><h2>Como atualizar</h2><ol><li>Toque em "Baixar no site". O site abre no navegador do celular.</li><li>Lá, toque em "Baixar o app para Android".</li><li>Abra o arquivo baixado e confirme. O app novo entra por cima do antigo, e as suas vidas ficam.</li></ol>
      {semCopia && <div className="copia71__recado"><p>Você ainda não tem cópia de nada. Leva um toque.</p><button type="button" className="botao botao--secundario" onClick={() => void guardar()}>Guardar cópia de tudo</button></div>}</section>}
    <p className="nota">O app procura uma vez por dia, quando há internet. Não desinstale para atualizar: desinstalar apaga as vidas.</p>
  </>;
}
