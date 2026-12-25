/** VIDA 70 · a tela: a turma, as figurinhas e o amigo imaginário. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idade, idadePessoa } from '../../motor/nucleo';
import {
  BRINCAR_NO_ANO70, brincadeiras70, CARTAS70, casoDoAmigo70, frase70, LIMITE_NOME70, marcasDaInfancia70, nomeDaFigurinha70, ofertas70, quemCuida70, situacao70, tema70, turmaDe70
} from '../../motor/v70/infancia70';
import { FORMAS_AMIGO70, LUGARES_CLUBE70, REGRAS_CLUBE70, SEGREDOS_CLUBE70 } from '../../motor/v70/dadosInfancia70';
import { Retrato } from '../avatar/Retrato';
import { BotaoAcao, Secao } from '../comum';
import { Partes67, type Parte67 } from '../v67/Partes67';
import { Decisoes68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import './fases70.css';

type P = { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void };
const op = (x: object): Acao => ({ tipo: 'personalizar', op: { o: 'infancia70', ...x } } as Acao);
type Escolha = [id: string, nome: string, ef?: string];

function Turma({ vida, agir, abrirPessoa }: P) {
  const e = vida.infancia70, turma = turmaDe70(vida);
  if (!e || !turma.length) return (
    <Secao titulo="A turma" extra={<small className="nota">Quem mora perto e tem a sua idade.</small>}>
      <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'descer' })} variante="principal">Descer para brincar</BotaoAcao>
    </Secao>
  );
  const casos = e.hoje?.t === vida.t ? e.hoje.casos : [], marcas = marcasDaInfancia70(vida), feitas = e.brincou?.t === vida.t ? e.brincou : undefined;
  return (
    <>
      {casos.length > 0 && <Decisoes68 vida={vida} agir={agir} titulo="Hoje na rua" itens={casos.flatMap(c => {
        const s = situacao70(c.id);
        return s ? [{ id: `${vida.t}-${c.id}`, titulo: frase70(vida, s.t, c.a, c.b), sobre: frase70(vida, s.sobre, c.a, c.b), feito: c.feito?.texto, opcoes: s.ops.map((o, k) => ({ id: String(k), rotulo: frase70(vida, o[0], c.a, c.b), efeito: frase70(vida, o[1], c.a, c.b), acao: op({ acao: 'caso', id: c.id, op: k }) })) }] : [];
      })} />}
      <Secao titulo="A turma">
        <ul className="rostos70">
          {turma.map(({ p, jeito }) => {
            const dentro = <><Retrato especie={p.especie} visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.id} tamanho={56} /><b>{p.nome}</b><small>{jeito}</small></>;
            return <li key={p.id}>{abrirPessoa ? <button type="button" className="rostos70__um" onClick={() => abrirPessoa(p.id)}>{dentro}</button> : <span className="rostos70__um">{dentro}</span>}</li>;
          })}
        </ul>
        {turma.length < 3 && <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'descer' })} variante="secundario">Chamar mais gente</BotaoAcao>}
      </Secao>
      <Secao titulo="Brincar" extra={<small className="nota">{`${feitas?.ids.length ?? 0} de ${BRINCAR_NO_ANO70} este ano`}</small>}>
        {feitas?.texto && <p className="dito70" role="status">{feitas.texto}</p>}
        <ListaDeAcoes68 vida={vida} agir={agir} itens={brincadeiras70(vida).map(b => ({ id: b.id, rotulo: b.nome, sobre: b.sobre, acao: op({ acao: 'brincar', id: b.id }) }))} />
      </Secao>
      {marcas.length > 0 && <Secao titulo="O que fica para o adulto"><ul className="selos70">{marcas.map(m => <li key={m.id}>{m.nome}</li>)}</ul></Secao>}
    </>
  );
}

function Grupo({ titulo, ops, atual, mudar }: { titulo: string; ops: Escolha[]; atual: string; mudar: (x: string) => void }) {
  return (
    <fieldset className="grupo70"><legend>{titulo}</legend>
      {ops.map(([id, nome, ef]) => <label key={id} className={atual === id ? 'grupo70__on' : undefined}><input type="radio" name={titulo} checked={atual === id} onChange={() => mudar(id)} /><span>{nome}{ef && <small>{ef}</small>}</span></label>)}
    </fieldset>
  );
}

function Clube({ vida, agir }: P) {
  const [lugar, setLugar] = useState(LUGARES_CLUBE70[0][0]), [regra, setRegra] = useState<'todos' | 'senha' | 'prova'>('senha'), [segredo, setSegredo] = useState(SEGREDOS_CLUBE70[0].id);
  const c = vida.infancia70?.clube, turma = turmaDe70(vida);
  if (c) return (
    <Secao titulo="O clubinho" extra={<small className="nota">{LUGARES_CLUBE70.find(l => l[0] === c.lugar)?.[1]}</small>}>
      <dl className="fatos70">
        <div><dt>Sócios</dt><dd>{['Você', ...turma.map(x => x.p.nome)].join(', ')}</dd></div>
        <div><dt>Regra</dt><dd>{REGRAS_CLUBE70.find(x => x.id === c.regra)?.nome}</dd></div>
        <div><dt>Segredo</dt><dd>{SEGREDOS_CLUBE70.find(x => x.id === c.segredo)?.nome}</dd></div>
      </dl>
      {c.reuniu && <p className="dito70" role="status">{c.reuniu.texto}</p>}
      {c.fim === undefined ? <ListaDeAcoes68 vida={vida} agir={agir} itens={[{ id: 'reunir', rotulo: 'Fazer a reunião', sobre: 'Uma por ano; a turma fica mais unida', acao: op({ acao: 'reunir' }) }]} /> : <p className="nota">O clubinho acabou. O segredo, não.</p>}
    </Secao>
  );
  return (
    <Secao titulo="Fundar um clubinho">
      <Grupo titulo="Onde" ops={LUGARES_CLUBE70.map(l => [l[0], l[1]])} atual={lugar} mudar={setLugar} />
      <Grupo titulo="A regra" ops={REGRAS_CLUBE70.map(x => [x.id, x.nome, x.ef])} atual={regra} mudar={x => setRegra(x as 'senha')} />
      <Grupo titulo="O segredo" ops={SEGREDOS_CLUBE70.map(x => [x.id, x.nome])} atual={segredo} mudar={setSegredo} />
      <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'clube', lugar, regra, segredo })} variante="principal">Fundar</BotaoAcao>
    </Secao>
  );
}

function Album({ vida, agir }: P) {
  const e = vida.infancia70, a = e?.album, t = tema70(a?.tema);
  const feitos = (e?.albuns ?? []).map(x => ({ ...x, nome: tema70(x.tema)?.nome }));
  return (
    <>
      {a && t ? (
        <Secao titulo={`${nomeDaFigurinha70(vida) === 'estampas' ? 'Estampas' : 'Figurinhas'}: ${t.nome}`}>
          <p className="quanto70"><b>{a.tem.length} de {CARTAS70}</b> coladas{a.rep.length > 0 && <span>{a.rep.length} {a.rep.length === 1 ? 'repetida' : 'repetidas'}</span>}</p>
          <ol className="figs70">{t.f.map((f, k) => <li key={f} className={a.tem.includes(k) ? 'figs70__tem' : undefined}><b>{k + 1}</b><span>{a.tem.includes(k) ? f : 'Falta'}</span></li>)}</ol>
          {a.completo !== undefined ? <p className="dito70">Álbum completo. O prêmio foi {t.premio}. No ano que vem sai outro.</p> : (
            <ListaDeAcoes68 vida={vida} agir={agir} itens={[
              { id: 'pacote', rotulo: `Abrir pacotinho (${a.pacotes})`, sobre: 'Três por pacote, sem escolher', acao: op({ acao: 'pacote' }) },
              { id: 'ajudar', rotulo: 'Ajudar em casa', sobre: `Mais dois pacotinhos; ${quemCuida70(vida).nome} gosta`, acao: op({ acao: 'ajudar' }) },
              ...ofertas70(vida).map(o => ({ id: `t${o.p.id}`, rotulo: `Trocar com ${o.p.nome}`, sobre: `${t.f[o.carta]} por uma repetida sua`, acao: op({ acao: 'trocar', com: o.p.id, quer: o.carta }) }))]} />
          )}
        </Secao>
      ) : <p className="vazio">{e ? 'Este ano não saiu álbum novo.' : 'Desça para brincar primeiro: o álbum vem com a turma.'}</p>}
      {feitos.length > 0 && <Secao titulo="Álbuns completos"><ul className="lista70">{feitos.map(x => <li key={x.tema}><b>{x.nome}</b><small>{x.ano}{x.premio ? ` · prêmio: ${x.premio}` : ''}</small></li>)}</ul></Secao>}
    </>
  );
}

function Desenho({ forma }: { forma: number }) {
  const tipo = FORMAS_AMIGO70[forma] ?? 'lencol';
  return (
    <svg viewBox="0 0 120 120" width="112" height="112" className="amigo70__desenho" aria-hidden="true">
      {tipo === 'lencol' && <path d="M24 104V56a36 36 0 0 1 72 0v48l-12-10-12 10-12-10-12 10-12-10z" />}
      {tipo === 'bicho' && <path d="M28 40 34 14l18 16h16l18-16 6 26c10 22 4 62-32 62S18 62 28 40z" />}
      {tipo === 'nuvem' && <path d="M34 94a22 22 0 0 1-4-43 30 30 0 0 1 58-6 24 24 0 0 1 0 49z" />}
      <circle cx="48" cy="60" r="4" /><circle cx="72" cy="60" r="4" /><path className="amigo70__boca" d="M50 74q10 9 20 0" />
    </svg>
  );
}
function Amigo({ vida, agir }: P) {
  const [nome, setNome] = useState('');
  const a = vida.infancia70?.amigo, c = casoDoAmigo70(vida);
  if (!a) return idade(vida) > 7 ? <p className="vazio">Um amigo assim aparece até os 7 anos.</p> : (
    <Secao titulo="Um amigo que só você vê">
      <label className="campo"><span className="campo__rotulo">O nome dele</span><input type="text" maxLength={LIMITE_NOME70} value={nome} onChange={x => setNome(x.target.value)} autoComplete="off" /></label>
      <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'amigo', nome })} variante="principal">Chamar pelo nome</BotaoAcao>
    </Secao>
  );
  return (
    <>
      <div className={`amigo70${a.foi ? ' amigo70--foi' : ''}`}><Desenho forma={a.forma} /><div><h3>{a.nome}</h3><p>{a.foi ? a.foi.texto : `${a.mora.charAt(0).toUpperCase()}${a.mora.slice(1)} e ${a.mania}.`}</p></div></div>
      {c && <Decisoes68 vida={vida} agir={agir} titulo="Entre vocês dois" itens={[{ id: `${vida.t}-${c.caso.id}`, titulo: frase70(vida, c.caso.t, undefined, undefined, a.nome), feito: c.feito, opcoes: c.caso.ops.map((o, k) => ({ id: String(k), rotulo: frase70(vida, o[0], undefined, undefined, a.nome), efeito: frase70(vida, o[1], undefined, undefined, a.nome), acao: op({ acao: 'amigoCaso', op: k }) })) }]} />}
    </>
  );
}

export function Infancia70(p: P) {
  const i = idade(p.vida), e = p.vida.infancia70;
  if (i < 3 || i > 12) return null;
  const partes: Parte67<string>[] = [
    { id: 'turma', rotulo: 'A turma', ver: () => <Turma {...p} /> },
    ...(i >= 6 && e?.turma.length ? [{ id: 'clube', rotulo: 'Clubinho', ver: () => <Clube {...p} /> }, { id: 'album', rotulo: nomeDaFigurinha70(p.vida) === 'estampas' ? 'Estampas' : 'Figurinhas', ver: () => <Album {...p} /> }] : []),
    ...(i <= 7 || e?.amigo ? [{ id: 'amigo', rotulo: 'Amigo imaginário', ver: () => <Amigo {...p} /> }] : [])
  ];
  return <div className="fases70"><Partes67 chave="infancia70" rotulo="Brincar" partes={partes} padrao="turma" nivel={3} /></div>;
}
