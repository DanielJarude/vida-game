/** VIDA 74 · A empresa por dentro: o que pede resposta neste ano, os lugares (com o que há para fazer em cada um) e a equipe. */
import { useMemo, useState, type ReactNode } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { visualAleatorio } from '../../motor/pessoas';
import { rngDe } from '../../motor/rng';
import { comum74 } from '../../motor/v74/empresa/registro74';
import { ctx74, custo74, custoTreino74, dizer74, gente74, obrasDe74, quantos74, situacoes74, temConversa74, textoCom74, textoVida74, treinos74, type Ctx74, type Quem74 } from '../../motor/v74/empresa/eco74';
import { dinheiroCurto } from '../apresentar';
import { corDoCabelo, Retrato, tomDaPele74 } from '../avatar/Retrato';
import { BotaoAcao } from '../comum';
import { P42, type Agir } from '../v42/Comum42';
import { Decisoes68 } from '../v68/Decisoes68';
import { useNoLugar71 } from '../v71/pecas71';
import { Mesa43 } from '../v43/Comum43';
import { Cena74, cores74, type Figura74 } from './desenho74';
import './empresa74.css';

export type Parte74 = 'hoje' | 'dentro' | 'gente';
const op = (c: Ctx74, x: Record<string, unknown>): Acao => P42({ o: 'eco74', chave: c.a.chave, ...x });
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const animo = (n: number) => (n >= 78 ? 'Feliz aqui' : n >= 55 ? 'Está bem' : n >= 35 ? 'Anda sem vontade' : 'Pensa em sair');
const visualDe = (vida: Vida, q: Quem74) => vida.pessoas[q.g.id]?.visual ?? visualAleatorio(rngDe(q.g.id, 'visual74'), q.gen ?? 'masculino');

/** Quantas coisas pedem resposta (para o número na aba). */
export const pedem74 = (c: Ctx74): number => situacoes74(c).length + (c.s.prep?.vida.filter(x => !x.r).length ?? 0);

function useAqui(agir: Agir) {
  const { texto, agirAqui } = useNoLugar71(agir as (a: Acao) => boolean), [onde, setOnde] = useState('');
  return { em: (k: string) => ((a: Acao) => { const deu = agirAqui(a); if (deu) setOnde(k); return deu; }) as Agir, res: (k: string) => (onde === k && texto ? <p className="res74" role="status">{texto}</p> : null) };
}

export function Hoje74({ vida, agir, c }: { vida: Vida; agir: Agir; c: Ctx74 }) {
  const sit = situacoes74(c), vidas = (c.s.prep?.vida ?? []).map((_, i) => ({ i, x: textoVida74(c, i) })).filter(y => y.x && !y.x.r);
  const daqui = c.s.livro.filter(y => y.ano === c.ano).slice(-4).reverse(), mesa = (vida.c43?.mesa ?? []).some(s => s.area === 'dono' && s.dados?.chave === c.a.chave);
  return (
    <div className="hoje74">
      {sit.length > 0 && <Decisoes68 vida={vida} agir={agir} titulo={null} classeItem="mesa42__assunto" itens={sit.map(s => ({ id: s.id, titulo: s.tit, corpo: <p>{s.txt}</p>, opcoes: s.ops.map((o, k) => ({ id: String(k), rotulo: o.r, efeito: dizer74(c, o.ef), acao: op(c, { acao: 'sit', id: s.id, k }) })) }))} />}
      {vidas.length > 0 && <><h4 className="tit74">Com quem trabalha aqui</h4><Decisoes68 vida={vida} agir={agir} titulo={null} classeItem="mesa42__assunto" itens={vidas.map(({ i, x }) => ({ id: `v${c.ano}_${i}`, titulo: x!.q.nome, corpo: <p>{x!.txt}</p>, opcoes: x!.ops.map((o, k) => ({ id: String(k), rotulo: o.r, efeito: dizer74(c, o.ef, x!.q), acao: op(c, { acao: 'vida', i, k }) })) }))} /></>}
      {mesa && <Mesa43 vida={vida} agir={agir} area="dono" chave={c.a.chave} />}
      {!sit.length && !vidas.length && !mesa && <p className="nota">Nada pede resposta agora. Nos lugares e com a equipe, ainda há o que fazer neste ano.</p>}
      {daqui.length > 0 && <><h4 className="tit74">O que já houve neste ano</h4><ul className="feito74">{daqui.map((x, k) => <li key={k}><b>{x.tit}</b> {x.res}</li>)}</ul></>}
    </div>
  );
}

export function Dentro74({ vida, agir, c }: { vida: Vida; agir: Agir; c: Ctx74 }) {
  const [lugar, setLugar] = useState(c.E.lugares[0][0]), [tudo, setTudo] = useState(false), aqui = useAqui(agir);
  const equipe = gente74(c), roupas = cores74(c.E.tipo), figuras: Figura74[] = equipe.slice(0, 5).map((q, i) => { const v = visualDe(vida, q); return { id: q.g.id, pele: tomDaPele74(v.pele), cabelo: corDoCabelo(v.corCabelo), roupa: [roupas[2], roupas[3], '#5b6470'][i % 3] }; });
  const feitasEm = (k: string) => c.E.obras.filter(o => o.lugar === k && c.s.o.includes(o.id));
  const eu = c.E.lugares.find(x => x[0] === lugar)!, obras = obrasDe74(c, lugar), feitas = feitasEm(lugar), of = c.s.prep?.of[lugar] ?? [], ideias = c.E.ano[lugar], usou = c.s.f[`ano_${lugar}`] === c.ano;
  const quem = (i: number) => figuras.filter((_, k) => k % c.E.lugares.length === i);
  return (
    <div>
      <div className="lugares74" role="group" aria-label="Os lugares">
        {c.E.lugares.map(([k, nome, cena], i) => (
          <button key={k} type="button" aria-pressed={k === lugar} data-lugar={k} onClick={() => { setLugar(k); setTudo(false); }}>
            <Cena74 tipo={c.E.tipo} cena={cena} obras={feitasEm(k).length} equipe={quem(i)} />
            <span>{nome}</span>
          </button>))}
      </div>
      <h4 className="tit74">{eu[1]}</h4>
      {aqui.res(`l_${lugar}`)}
      {of.length > 0 && !usou && <section><h5>{ideias.nome}</h5><p className="nota">Uma por ano. As outras podem voltar em outro ano.</p>
        <div className="lista74">{of.map(i => <BotaoAcao key={i} vida={vida} agir={aqui.em(`l_${lugar}`)} acao={op(c, { acao: 'ano', lugar, i })}>{ideias.l[i].r}<small>{dizer74(c, ideias.l[i].ef)}</small></BotaoAcao>)}</div></section>}
      {obras.length > 0 && <section><h5>Obras</h5>
        {c.s.f[`obra_${lugar}`] === c.ano ? <p className="nota">A obra deste ano aqui já foi feita. No ano que vem, cabe outra.</p> : <>
          <div className="lista74">{(tudo ? obras : obras.slice(0, 4)).map(o => <BotaoAcao key={o.id} vida={vida} agir={aqui.em(`l_${lugar}`)} acao={op(c, { acao: 'obra', id: o.id })}>{o.r}<small>{o.obj} · {o.c ? dinheiroCurto(custo74(c.a, o.c)) : 'sem custo'} · {dizer74(c, o.ef)}</small></BotaoAcao>)}</div>
          {obras.length > 4 && !tudo && <button type="button" className="botao botao--discreto" onClick={() => setTudo(true)}>Ver mais {obras.length - 4}</button>}</>}</section>}
      {!of.length && !obras.length && <p className="nota">Aqui, neste ano, está tudo em dia.</p>}
      {feitas.length > 0 && <details className="mais70"><summary>O que você já fez aqui ({feitas.length})</summary><ul className="feito74">{feitas.map(o => <li key={o.id}><b>{o.r}.</b> {o.res}</li>)}</ul></details>}
    </div>
  );
}

function Pessoa74({ vida, agir, c, q, todos }: { vida: Vida; agir: Agir; c: Ctx74; q: Quem74; todos: Quem74[] }) {
  const aqui = useAqui(agir), k = q.g.id, ag = aqui.em(k), p = c.s.prep!, C = comum74(), de = (x: Record<string, unknown>) => op(c, { quem: k, ...x });
  const outros = todos.filter(x => x.g.id !== k), quer = q.g.conv >= 2 && !q.g.realizou, feito = (n: string) => c.s.f[n] === c.ano;
  const grupo = (tit: string, corpo: ReactNode) => <details className="mais70"><summary>{tit}</summary><div className="lista74">{corpo}</div></details>;
  return (
    <div className="ficha74">
      {q.g.conv > 0 && !aqui.res(k) && <p className="nota">{textoCom74(q.persona.fala[Math.min(q.g.conv, 3) - 1], q)}</p>}
      {aqui.res(k)}
      <div className="lista74">
        {temConversa74(c, q) && <BotaoAcao vida={vida} agir={ag} acao={de({ acao: 'conversar' })}>Conversar com {q.curto}<small>{q.g.conv < 2 ? 'Depois de duas conversas, conta o que quer' : 'Se anima'}</small></BotaoAcao>}
        {quer && <BotaoAcao vida={vida} agir={ag} acao={de({ acao: 'vontade' })}>{textoCom74(q.persona.botao, q)}<small>{textoCom74(q.persona.pede, q)} {q.persona.custo ? `${dinheiroCurto(custo74(c.a, q.persona.custo))}. ` : ''}{dizer74(c, q.persona.ef, q)}</small></BotaoAcao>}
        {!feito(`folga_${k}`) && <BotaoAcao vida={vida} agir={ag} acao={de({ acao: 'folga' })}>Dar três semanas de folga<small>Volta com outra cara</small></BotaoAcao>}
      </div>
      {!feito('tarefa') && p.tar.length > 0 && grupo(`Pedir algo a ${q.curto}`, p.tar.map(i => <BotaoAcao key={i} vida={vida} agir={ag} acao={de({ acao: 'tarefa', i })}>{textoCom74(c.E.tarefas[i].r, q)}<small>{dizer74(c, c.E.tarefas[i].ef, q)}</small></BotaoAcao>))}
      {!feito('gesto') && p.ges.length > 0 && grupo(`Fazer algo por ${q.curto}`, p.ges.map(i => <BotaoAcao key={i} vida={vida} agir={ag} acao={de({ acao: 'gesto', i })}>{textoCom74(C.gestos[i].r, q)}<small>{dizer74(c, C.gestos[i].ef, q)}</small></BotaoAcao>))}
      {!feito(`treino_${k}`) && treinos74(c, q).length > 0 && grupo(`Ensinar (${q.g.sabe.length} de ${c.E.treino.length})`, <><p className="nota">{dinheiroCurto(custoTreino74(c, q))} cada. A qualidade sobe.</p><div className="pilulas74">{treinos74(c, q).map(i => <BotaoAcao key={i} vida={vida} agir={ag} semMotivo acao={de({ acao: 'treino', i })}>{c.E.treino[i]}</BotaoAcao>)}</div></>)}
      {!feito('dupla') && outros.length > 0 && grupo('Pôr para trabalhar com', <div className="pilulas74">{outros.map(o => <BotaoAcao key={o.g.id} vida={vida} agir={ag} acao={de({ acao: 'dupla', com: o.g.id })}>{o.curto}</BotaoAcao>)}</div>)}
    </div>
  );
}

export function Gente74({ vida, agir, c }: { vida: Vida; agir: Agir; c: Ctx74 }) {
  const l = gente74(c), [aberta, setAberta] = useState<string | undefined>(l[0]?.g.id), aqui = useAqui(agir), rostos = useMemo(() => new Map(l.map(q => [q.g.id, visualDe(vida, q)])), [vida, l.length]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div>
      {!l.length && <p className="nota">{c.a.n ? 'Por enquanto, é só você. Quem você contratar aparece aqui, com nome, jeito e vontades.' : 'Ainda não há equipe para conhecer.'}</p>}
      <ul className="gente74">
        {l.map(q => (
          <li key={q.g.id}>
            <button type="button" className="gente74__quem" aria-expanded={aberta === q.g.id} onClick={() => setAberta(aberta === q.g.id ? undefined : q.g.id)}>
              <Retrato visual={rostos.get(q.g.id)} genero={q.gen ?? 'masculino'} idade={q.idade} semente={q.g.id} tamanho={48} expressao={q.g.an >= 60 ? 'bem' : 'neutro'} />
              <span><b>{q.nome}</b><small>{cap(q.papel)}, {q.idade} anos. {q.persona.jeito}.</small><small className={q.g.an < 35 ? 'mal74' : undefined}>{animo(q.g.an)}</small></span>
            </button>
            {aberta === q.g.id && <Pessoa74 vida={vida} agir={agir} c={c} q={q} todos={l} />}
          </li>))}
      </ul>
      {aqui.res('chamar')}
      {c.a.e && l.length < 6 && quantos74(c.a) > l.length && <BotaoAcao vida={vida} agir={aqui.em('chamar')} variante="discreto" acao={op(c, { acao: 'chamar' })}>Conhecer mais alguém da equipe<small className="mais74">Uma pessoa por ano.{c.a.e.corp ? '' : ` São ${c.a.e.equipe} ao todo.`}</small></BotaoAcao>}
    </div>
  );
}
export { ctx74 };
