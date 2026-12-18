/**
 * VIDA 57 · fase 12: a relação longa na tela. A TRILHA (as fases com nome e ano: a linha fica tracejada enquanto durar
 * a crise e volta a ser inteira no recomeço), O COMBINADO (quem paga as contas, quem cuida da casa: a escolha de hoje
 * marcada, o efeito de cada uma dito antes, e o aviso enquanto o combinado pesar de um lado só), A CRISE com as quatro
 * saídas, e o caso por decidir (ou a guarda, depois da separação).
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { parceiro } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { dinheiro } from '../../motor/texto';
import { NOME_CASA57, NOME_CONTAS57, casaDeHoje57, casal57De, casoDoCasal57, contasDeHoje57, efeitoDaCasa57, efeitoDasContas57, faseDoCasal57, pesoDoCombinado57, saidasDaCrise57, type Casa57 as TCasa, type Contas57 as TContas, type Fase57 } from '../../motor/v57/casal/casal57';
import './casal57.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'casal57', ...op } } as unknown as Acao);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** O que o desenho mostra, em dados (o teste confere isto). */
export function cenaDoCasal57(vida: Vida): { fase?: Fase57; trilha: Fase57[]; emCrise: boolean; contas?: TContas; casa?: TCasa; pesa: 'par' | 'voce' | 'ninguem'; caso?: string } {
  const f = faseDoCasal57(vida);
  const peso = pesoDoCombinado57(vida);
  const caso = casoDoCasal57(vida);
  return { ...(f ? { fase: f.fase } : {}), trilha: f?.trilha.map(t => t.fase) ?? [], emCrise: !!casal57De(vida)?.crise, ...(contasDeHoje57(vida) ? { contas: contasDeHoje57(vida), casa: casaDeHoje57(vida) } : {}), pesa: peso.noPar.length ? 'par' : peso.emVoce.length ? 'voce' : 'ninguem', ...(caso ? { caso: caso.id } : {}) };
}

/** Só o que espera resposta (a crise, o caso, a guarda): para o alto da tela Pessoas. */
export function PendenciasDoCasal57({ vida, agir }: { vida: Vida; agir: Agir }) {
  const caso = casoDoCasal57(vida);
  const x = casal57De(vida);
  const par = parceiro(vida);
  if (!caso && !x?.crise) return null;
  return (
    <section className="casal57 casal57--pendencias" aria-label="A dois: o que espera resposta">
      {x?.crise && par && <Crise vida={vida} agir={agir} />}
      {caso && <Caso vida={vida} agir={agir} />}
    </section>
  );
}

function Crise({ vida, agir }: { vida: Vida; agir: Agir }) {
  const x = casal57De(vida)!;
  const par = parceiro(vida)!;
  const resta = Math.max(0, 12 - (vida.t - x.crise!.t));
  return (
    <div className="casal57__caso casal57__caso--crise" data-crise57="1">
      <h5>A crise com {par.p.nome}</h5>
      <p>O motivo: {x.crise!.causa}. {resta > 0 ? `Há ${resta} ${resta === 1 ? 'mês' : 'meses'} para mudar isso; depois, ${par.p.nome} decide.` : `O ano passou: ${par.p.nome} decide na virada.`}</p>
      <div className="casal57__botoes">
        {saidasDaCrise57(vida).map(s => <BotaoAcao key={s.id} vida={vida} agir={agir} variante={s.id === 'fim' ? 'discreto' : undefined} acao={P({ acao: 'crise', saida: s.id })}>{s.texto}<small className="mesa42__efeito">{s.efeito}</small></BotaoAcao>)}
      </div>
    </div>
  );
}

function Caso({ vida, agir }: { vida: Vida; agir: Agir }) {
  const caso = casoDoCasal57(vida)!;
  return (
    <div className="casal57__caso" data-caso57={caso.id}>
      <h5>{caso.titulo}</h5>
      <p>{caso.texto}</p>
      <div className="casal57__botoes">
        {caso.saidas.map(s => <BotaoAcao key={s.id} vida={vida} agir={agir} acao={P({ acao: 'caso', saida: s.id })}>{s.texto}<small className="mesa42__efeito">{s.efeito}{s.custo ? ` Custo: ${dinheiro(s.custo)}.` : ''}</small></BotaoAcao>)}
      </div>
    </div>
  );
}

export function Casal57({ vida, agir }: { vida: Vida; agir: Agir }) {
  const par = parceiro(vida);
  const f = faseDoCasal57(vida);
  if (!par || !f) return null;
  const x = casal57De(vida);
  const cena = cenaDoCasal57(vida);
  const contas = contasDeHoje57(vida), casa = casaDeHoje57(vida);
  const peso = pesoDoCombinado57(vida);
  const caso = casoDoCasal57(vida);
  const n = f.trilha.length;
  const passo = n > 1 ? 280 / (n - 1) : 0;
  const tempo = vida.t - f.desde;
  return (
    <section className="casal57" aria-label={`A relação com ${par.p.nome}`} data-fase57={f.fase}>
      <h4>{f.nome}</h4>
      <p className="nota">{tempo < 12 ? 'Desde este ano' : `Há ${Math.floor(tempo / 12)} ${Math.floor(tempo / 12) === 1 ? 'ano' : 'anos'}`} nesta fase{contas ? ` · ${f.anosJuntos} ${f.anosJuntos === 1 ? 'ano' : 'anos'} de casa comum` : ''}.</p>
      <svg className="casal57__trilha" viewBox="0 0 320 56" role="img" aria-label={`O caminho até aqui: ${f.trilha.map(t => `${t.nome} (${t.ano})`).join(', ')}`}>
        {n > 1 && <line className="casal57__linha" data-quebrada57={cena.emCrise ? '1' : '0'} x1="20" y1="18" x2="300" y2="18" />}
        {f.trilha.map((t, k) => (
          <g key={`${t.fase}-${k}`} data-passo57={t.fase} data-hoje57={k === n - 1 ? '1' : '0'}>
            <circle className="casal57__ponto" cx={20 + k * passo} cy="18" r={k === n - 1 ? 7 : 4.5} />
            <text className="casal57__ano" x={20 + k * passo} y="42" textAnchor={k === 0 ? 'start' : k === n - 1 && n > 1 ? 'end' : 'middle'}>{t.ano}</text>
          </g>
        ))}
      </svg>
      <ol className="casal57__fases">{f.trilha.map((t, k) => <li key={`${t.fase}-${k}`}>{t.nome} <small>{t.ano}</small></li>)}</ol>

      {x?.crise && <Crise vida={vida} agir={agir} />}
      {x?.recomeco !== undefined && !x.crise && vida.t - x.recomeco < 36 && <p className="casal57__bom">Vocês atravessaram a crise em {anoDe(x.recomeco)}.</p>}
      {caso && caso.tipo === 'caso' && <Caso vida={vida} agir={agir} />}

      {contas && casa && (
        <div className="casal57__combinado" data-pesa57={cena.pesa}>
          <h5>O combinado da casa</h5>
          {peso.noPar.map((t, k) => <p key={`p${k}`} className="casal57__aviso">Pesa em {par.p.nome}: {t}. A tensão sobe 6 por ano enquanto for assim.</p>)}
          {peso.emVoce.map((t, k) => <p key={`v${k}`} className="casal57__aviso">Pesa em você: {t}. O seu estresse sobe 3 por ano enquanto for assim.</p>)}
          <p className="casal57__rotulo">Quem paga as contas: <strong>{NOME_CONTAS57[contas]}</strong></p>
          <div className="casal57__botoes">
            {(Object.keys(NOME_CONTAS57) as TContas[]).filter(c => c !== contas).map(c => <BotaoAcao key={c} vida={vida} agir={agir} variante="discreto" ocultarImpossivel acao={P({ acao: 'contas', valor: c })}>{c === 'par' ? `${par.p.nome} paga tudo` : NOME_CONTAS57[c]}<small className="mesa42__efeito">{efeitoDasContas57(vida, c)}</small></BotaoAcao>)}
          </div>
          <p className="casal57__rotulo">A casa e os filhos: <strong>{casa === 'par' ? `Fica com ${par.p.nome}` : NOME_CASA57[casa]}</strong></p>
          <div className="casal57__botoes">
            {(Object.keys(NOME_CASA57) as TCasa[]).filter(c => c !== casa).map(c => <BotaoAcao key={c} vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'casa', valor: c })}>{c === 'par' ? `Fica com ${par.p.nome}` : NOME_CASA57[c]}<small className="mesa42__efeito">{efeitoDaCasa57(vida, c)}</small></BotaoAcao>)}
          </div>
        </div>
      )}
      {!contas && <p className="nota">{cap('o combinado da casa (quem paga as contas, quem cuida) passa a existir quando vocês forem morar juntos.')}</p>}
    </section>
  );
}
