/** VIDA 70 · a tela: a memória que falha. `pessoa`: a de alguém da família (na ficha); sem ela, a sua (em Saúde). */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idade, idadePessoa } from '../../motor/nucleo';
import { flex, rotuloParentesco } from '../../motor/texto';
import {
  abertas70, AJUDAS_NO_ANO70, ajudas70, ajudasFeitas70, casoDe70, decididas70, diaDe70, FASES70, frase70M, nevoa70, quemDecide70, rostos70, type CasoMemoria70
} from '../../motor/v70/memoria70';
import { Retrato } from '../avatar/Retrato';
import { Secao } from '../comum';
import { Decisoes68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import './fases70.css';

type P = { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void; pessoa?: string };
const op = (x: object): Acao => ({ tipo: 'personalizar', op: { o: 'memoria70', ...x } } as Acao);

function Rostos({ vida, c, abrirPessoa }: { vida: Vida; c: CasoMemoria70; abrirPessoa?: (id: string) => void }) {
  const gente = rostos70(vida), n = Math.min(nevoa70(vida, c), Math.max(0, gente.length - 1));
  if (!gente.length) return null;
  return (
    <Secao titulo="Quem está com você">
      <ul className="rostos70">
        {gente.map((p, k) => {
          const longe = k >= gente.length - n, vin = vida.vinculos[p.id];
          const dentro = <><Retrato especie={p.especie} visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.id} tamanho={56} rotulo={longe ? 'Um rosto querido' : p.nome} /><b>{longe ? 'Um rosto querido' : p.nome}</b><small>{longe ? 'O nome não veio' : vin.parentesco ? rotuloParentesco(p, vin.parentesco) : vin.romance ? 'amor' : 'amizade'}</small></>;
          return <li key={p.id} className={longe ? 'nevoa70' : undefined}>{abrirPessoa ? <button type="button" className="rostos70__um" onClick={() => abrirPessoa(p.id)}>{dentro}</button> : <span className="rostos70__um">{dentro}</span>}</li>;
        })}
      </ul>
      <p className="nota">A sua história nunca é apagada: só fica difícil de alcançar.</p>
    </Secao>
  );
}

export function Memoria70({ vida, agir, abrirPessoa, pessoa }: P) {
  const id = pessoa ?? 'eu', c = casoDe70(vida, id);
  if (!c) return null;
  const p = pessoa ? vida.pessoas[pessoa] : undefined, dia = diaDe70(vida, c), abertas = abertas70(vida, c), prontas = decididas70(vida, c);
  const feitas = ajudasFeitas70(vida, c), ajudas = ajudas70(vida, c), q = !p ? quemDecide70(vida) : undefined;
  const itens = [
    ...(dia ? [{ id: `dia-${c.id}-${vida.t}`, titulo: frase70M(vida, c, dia.t), sobre: frase70M(vida, c, dia.sobre), feito: c.dia?.feito, opcoes: dia.ops.map((o, k) => ({ id: String(k), rotulo: frase70M(vida, c, o[0]), efeito: o[1], acao: op({ acao: 'dia', caso: c.id, op: k }) })) }] : []),
    ...abertas.map(d => ({ id: `${c.id}-${d.chave}`, titulo: d.titulo, sobre: d.sobre, opcoes: d.ops.map(o => ({ id: o.id, rotulo: o.rotulo, efeito: o.efeito, acao: op({ acao: 'decidir', caso: c.id, chave: d.chave, op: o.id }) })) }))
  ];
  const anos = Math.floor((vida.t - c.desde) / 12);
  return (
    <section className="fases70 memoria70" aria-label={p ? `A memória de ${p.nome}` : 'A sua memória'}>
      <div className="dito70 dito70--rosto">
        {p ? <Retrato especie={p.especie} visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.id} tamanho={64} /> : <Retrato especie={undefined} visual={vida.eu.visual} genero={vida.eu.genero} idade={idade(vida)} semente={vida.eu.semente ?? 'eu'} tamanho={64} />}
        <div><h3>{FASES70[c.fase]}</h3>
          <p>{p ? [`${p.nome} esquece coisas pequenas, e às vezes percebe.`, `${p.nome} tem dias bons e dias longos.`, `Os nomes demoram. O carinho, não.`][c.fase] : ['Alguns nomes demoram para vir.', 'Há manhãs claras e tardes compridas.', 'Os rostos chegam antes dos nomes.'][c.fase]}{anos > 0 && ` Começou há ${anos} ${anos === 1 ? 'ano' : 'anos'}.`}</p></div>
      </div>
      <Decisoes68 vida={vida} agir={agir} titulo={p ? 'Em família' : 'Para decidir'} itens={itens} />
      {!p && <Rostos vida={vida} c={c} abrirPessoa={abrirPessoa} />}
      <Secao titulo="O que ajuda a lembrar" extra={<small className="nota">{`${feitas.length} de ${AJUDAS_NO_ANO70} este ano`}</small>}>
        {c.ajudou?.t === vida.t && <p className="dito70" role="status">{c.ajudou.texto}</p>}
        <ListaDeAcoes68 vida={vida} agir={agir} itens={ajudas.map(a => ({ id: a.id, rotulo: a.nome, sobre: a.sobre, acao: op({ acao: 'ajudar', caso: c.id, id: a.id }) }))} />
      </Secao>
      {(prontas.length > 0 || (!p && q)) && (
        <Secao titulo="O que ficou decidido">
          <ul className="lista70">{prontas.map(d => <li key={d.chave}><b>{d.texto}</b><small>Quem decidiu: {d.nome}.{d.porque ? ` ${d.porque}` : ''}</small></li>)}</ul>
          {!p && c.fase < 2 && q && <p className="nota">{q.p ? `Se um dia for preciso, quem decide é ${q.p.nome}. ${q.porque}` : 'Ainda não há quem decida por você, se um dia for preciso.'}</p>}
        </Secao>
      )}
      {p && <p className="nota">{flex(p.genero, 'Ele', 'Ela', 'Elu')} continua sendo quem sempre foi. As lembranças de vocês seguem guardadas aqui.</p>}
    </section>
  );
}
