/**
 * VIDA 73 — PARA ONDE IR: todos os destinos numa lista só, na forma das lojas (as regiões com desenho, a lista, a página
 * do lugar). O motivo filtra desde a entrada; na página, escolhe-se o motivo, com quem, como ir e quantos dias.
 */
import { useMemo, useState } from 'react';
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { companhiasDeViagem, custoDaExperiencia, porqueSemViagens55, previsaoDaViagem } from '../../motor/sistemas/experiencias';
import { custoDaViagem14, destinos14 } from '../../motor/v14/viagens/viagens14';
import { NOME_REGIAO57, REGIOES57 } from '../../motor/dados57/destinos57';
import { NOME_MOTIVO73, lugaresParaIr73, portaDasViagens73, type Lugar73, type Motivo73, type Programa73 } from '../../motor/v73/viagens73';
import { BotaoAcao } from '../comum';
import { dinheiroCurto } from '../leituraMaterial';
import { Destino57NaPagina } from '../v57/Viagens57';
import { Loja69, type Item69 } from '../v69/loja/Loja69';
import { Postal73 } from './Postal73';
import './viagens73.css';

type Agir = (a: Acao) => boolean;
const MOTIVOS = Object.keys(NOME_MOTIVO73) as Motivo73[];

export function ParaOndeIr73({ vida, agir }: { vida: Vida; agir: Agir }) {
  const lugares = useMemo(() => lugaresParaIr73(vida), [vida]);
  if (!lugares.length) return <p className="nota" data-sem-viagens55 data-viagens73="porta">{portaDasViagens73(vida) ?? porqueSemViagens55(vida)}</p>;
  const motivos = MOTIVOS.filter(m => lugares.some(l => l.programas.some(p => p.motivo === m)));
  const paises = [...new Map(lugares.filter(l => l.regiao !== 'familia').map(l => [l.onde, l.onde])).keys()].sort((a, b) => a.localeCompare(b));
  const fechados = lugares.filter(l => l.fechado).length;
  const itens: Item69[] = lugares.map(l => ({
    id: l.id, nome: l.nome, secoes: [l.regiao], sub: l.onde, busca: `${l.onde} ${l.descricao} ${l.programas.map(p => `${p.nome} ${NOME_MOTIVO73[p.motivo]}`).join(' ')}`,
    ofertas: l.programas.length ? [...l.programas].sort((a, b) => a.preco - b.preco).map(p => ({ preco: p.preco, atr: { motivo: p.motivo } })) : [{ preco: 0 }],
    atr: { pais: l.onde }, img: w => <Postal73 lugar={l} largura={w} />,
    selo: l.fechado ? `Fechado: ${l.fechado.motivo}` : l.voltar ? 'Ficou a vontade de voltar' : l.conhecido ? 'Você já conhece' : undefined,
    preco: l.fechado ? (l.fechado.reabre ? `Reabre em ${l.fechado.reabre}` : 'Fechado agora') : undefined, dados: { destino73: l.id, fechado73: l.fechado ? 1 : 0 }
  }));
  return (
    <Loja69 vida={vida} agir={agir} loja="viagens" itens={itens} um="lugar" varios="lugares" classe="viagens73" cartao="grade69--larga"
      secoes={REGIOES57.map(r => ({ id: r, nome: NOME_REGIAO57[r] })).filter(s => lugares.some(l => l.regiao === s.id))}
      inicial={{ motivo: '' }} filtros={[
        { id: 'motivo', rotulo: 'Motivo', todos: 'Qualquer motivo', opcoes: motivos.map(m => ({ id: m, rotulo: NOME_MOTIVO73[m] })) },
        { id: 'pais', rotulo: 'País', opcoes: paises.map(p => ({ id: p, rotulo: p })) }
      ]}
      intro={fechados > 0 ? <p className="nota">{fechados} {fechados === 1 ? 'lugar está fechado' : 'lugares estão fechados'} agora; cada um diz o motivo.</p> : undefined}
      pagina={(x, ofertas) => <PaginaDoLugar key={x.id} vida={vida} agir={agir} lugar={lugares.find(l => l.id === x.id)!} motivo={ofertas.length === 1 ? ofertas[0].atr?.motivo as Motivo73 : undefined} />} />
  );
}

function PaginaDoLugar({ vida, agir, lugar, motivo }: { vida: Vida; agir: Agir; lugar: Lugar73; motivo?: Motivo73 }) {
  const [k, setK] = useState(() => Math.max(0, lugar.programas.findIndex(p => p.motivo === motivo)));
  const p = lugar.programas[k] ?? lugar.programas[0];
  return (
    <div className="produto69__corpo">
      <div className="produto69__img"><Postal73 lugar={lugar} largura={280} /></div>
      <div className="produto69__texto viagens73__pagina">
        {!p && <p>{lugar.descricao}</p>}
        {lugar.fechado && <p className="aviso73" data-fechado73={lugar.id}>Fechado: {lugar.fechado.motivo}. {lugar.fechado.reabre ? `Reabre em ${lugar.fechado.reabre}.` : 'Sem data para reabrir.'}</p>}
        {lugar.programas.length > 1 && (
          <fieldset className="produto69__escolha"><legend>O motivo da viagem</legend>
            <span className="fichas69" role="radiogroup" aria-label="O motivo da viagem">{lugar.programas.map((q, j) => <button key={j} type="button" role="radio" aria-checked={j === k} className="ficha69" onClick={() => setK(j)}>{q.nome}</button>)}</span>
          </fieldset>
        )}
        {p && (p.via === 'v57' ? <Destino57NaPagina key={k} vida={vida} agir={agir} d={lugar.d57!} motivo={p.motivo as never} /> : <Programa key={k} vida={vida} agir={agir} p={p} descricao={lugar.descricao} />)}
      </div>
    </div>
  );
}

/** As viagens dos outros dois motores: com quem e quantos dias, com a conta de cada opção. */
function Programa({ vida, agir, p, descricao }: { vida: Vida; agir: Agir; p: Exclude<Programa73, { via: 'v57' }>; descricao: string }) {
  const companhias = p.via === 'v14' && p.sozinho ? [] : companhiasDeViagem(vida);
  const [com, setCom] = useState('so');
  const quem = companhias.some(c => c.id === com) ? com : 'so';
  const opcoes: { chave: string; dias: number; rotulo: string; custo: number; acao: Acao }[] = p.via === 'v14'
    ? p.dias.map(n => ({ chave: String(n), dias: n, rotulo: `${n} dias`, custo: custoDaViagem14(vida, destinos14(vida).find(x => x.id === p.destino)!, n, quem), acao: { tipo: 'viagem14', destino: p.destino, dias: n, com: quem } }))
    : p.duracoes.map(d => ({ chave: d.escolha, dias: d.dias, rotulo: `${d.dias} dias`, custo: custoDaExperiencia(vida, p.exp, `${d.escolha}:${quem}`), acao: { tipo: 'experiencia', id: p.exp, escolha: `${d.escolha}:${quem}` } }));
  return (
    <>
      <p>{p.via === 'v14' ? `${p.descricao}${p.epoca ? ` Época: ${p.epoca}.` : ''}` : descricao}</p>
      {p.via === 'v14' && p.sozinho && <p className="nota">A trabalho, vai só você.</p>}
      {companhias.length > 1 && (
        <fieldset className="produto69__escolha"><legend>Com quem</legend>
          <span className="fichas69" role="radiogroup" aria-label="Com quem">{companhias.map(c => <button key={c.id} type="button" role="radio" aria-checked={quem === c.id} className="ficha69" onClick={() => setCom(c.id)}>{c.rotulo}</button>)}</span>
        </fieldset>
      )}
      <div className="grupo-acoes viagens73__dias">
        {opcoes.map(o => <BotaoAcao key={o.chave} vida={vida} agir={agir} acao={o.acao} variante="secundario">{`${o.rotulo} · ${dinheiroCurto(o.custo)}`}{p.via === 'experiencia' && <small className="mesa42__efeito">{previsaoDaViagem(vida, o.dias, quem)[0]}</small>}</BotaoAcao>)}
      </div>
      <p className="nota">O preço já inclui a ida e a volta, a hospedagem e todo mundo que vai.</p>
    </>
  );
}
