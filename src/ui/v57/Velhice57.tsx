/**
 * VIDA 57 · fase 14: a velhice jogável, na tela. A SEMANA DO APOSENTADO desenhada (sete dias; cada ocupação pinta os
 * dias que toma, e os dias sem nada ficam vazios), as ocupações com o efeito antes, o neto com nome, de onde vem o
 * dinheiro, e os sinais.
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { idadePessoa, vinculosVivos } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { dinheiro } from '../../motor/texto';
import { ROTINAS57, dinheiroDaVelhice57, netoDaVez57, rotinaDe57, rotinaPedeResposta57, sinaisDoFim57, temRotina57, vagasDaRotina57, type Ocupacao57 } from '../../motor/v57/velhice/velhice57';
import './velhice57.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'velhice57', ...op } } as unknown as Acao);
const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
/** Os dias da semana que cada ocupação toma (0 = segunda). */
const DIAS_DE: Record<Ocupacao57, number[]> = { neto: [0, 2, 4], bico: [1, 2, 3], viagem: [5, 6], igreja: [6, 2], clube: [1, 3, 5], horta: [0, 3, 5], estudo: [1, 3], voluntariado: [0, 4] };

/** O que a semana desenhada mostra, em dados (o teste confere isto). */
export function cenaDaVelhice57(vida: Vida): { rotina: Ocupacao57[]; dias: (Ocupacao57 | null)[]; vazios: number; pede: boolean; neto?: string; fontes: number; sinais: number } {
  const rotina = vida.velhice57?.rotina ?? [];
  const dias: (Ocupacao57 | null)[] = DIAS.map(() => null);
  for (const id of rotina) for (const d of DIAS_DE[id]) if (dias[d] === null) dias[d] = id;
  const neto = netoDaVez57(vida);
  return { rotina: [...rotina], dias, vazios: dias.filter(d => d === null).length, pede: rotinaPedeResposta57(vida), ...(neto ? { neto: neto.nome } : {}), fontes: dinheiroDaVelhice57(vida).fontes.length, sinais: sinaisDoFim57(vida).length };
}

export function Velhice57({ vida, agir }: { vida: Vida; agir: Agir }) {
  if (!temRotina57(vida)) return null;
  const cena = cenaDaVelhice57(vida);
  const d = dinheiroDaVelhice57(vida);
  const neto = netoDaVez57(vida);
  const netos = vinculosVivos(vida).filter(x => x.vin.parentesco === 'neto').map(x => x.p);
  const sinais = sinaisDoFim57(vida);
  const vagas = vagasDaRotina57(vida);
  return (
    <section className="vel57" aria-label="Os dias de agora" data-rotina57={cena.rotina.join(',') || 'vazia'} data-pede57={cena.pede ? '1' : '0'}>
      <h4>Os dias de agora</h4>
      <svg className="vel57__semana" viewBox="0 0 280 64" role="img" aria-label={`A sua semana: ${cena.rotina.length ? cena.rotina.map(id => rotinaDe57(id).nome.toLowerCase()).join(' e ') : 'nada marcado'}; ${cena.vazios} dias livres`}>
        {DIAS.map((nome, k) => (
          <g key={nome} data-dia57={k} data-ocupa57={cena.dias[k] ?? 'livre'}>
            <rect x={4 + k * 39.5} y={4} width={35} height={40} rx={4} className={`vel57__dia vel57__dia--${cena.dias[k] ?? 'livre'}`} />
            <text x={21.5 + k * 39.5} y={28} textAnchor="middle" className="vel57__marca">{cena.dias[k] ? rotinaDe57(cena.dias[k]!).nome.replace(/^(O|A|Um|Ficar com o|Voltar a) /, '').slice(0, 5) : ''}</text>
            <text x={21.5 + k * 39.5} y={58} textAnchor="middle" className="vel57__nome">{nome}</text>
          </g>
        ))}
      </svg>
      {cena.pede && <p className="vel57__pede">{cena.rotina.length ? `Faz ${anoDe(vida.t) - (vida.velhice57?.desde ?? anoDe(vida.t))} anos que a rotina é a mesma. Manter ou trocar?` : 'Os dias estão vazios. Com o que eles se enchem?'}</p>}
      <p className="nota">{vagas === 1 ? `Com a saúde em ${Math.round(vida.corpo.saude)}, cabe uma ocupação só.` : 'Cabem duas ocupações por vez.'}</p>
      <div className="vel57__botoes">
        {cena.pede && cena.rotina.length > 0 && <BotaoAcao vida={vida} agir={agir} acao={P({ acao: 'manter' })}>Manter a rotina<small className="mesa42__efeito">Segue como está por mais quatro anos.</small></BotaoAcao>}
        {ROTINAS57.map(r => {
          const tem = cena.rotina.includes(r.id);
          return <BotaoAcao key={r.id} vida={vida} agir={agir} variante={tem ? undefined : 'discreto'} acao={P({ acao: 'rotina', id: r.id, liga: !tem })}>{tem ? `Tirar: ${r.nome.toLowerCase()}` : r.nome}<small className="mesa42__efeito">{tem ? `Hoje: ${r.efeito}` : `${r.oQue} ${r.efeito}`}</small></BotaoAcao>;
        })}
      </div>
      {neto && (
        <div className="vel57__neto" data-neto57={neto.id}>
          <h5>{neto.nome}, {idadePessoa(vida, neto)} anos</h5>
          <p className="nota">É quem você mais acompanha. Os marcos da vida de {neto.nome} (a escola, os quinze anos, a formatura) chegam à sua história enquanto vocês forem próximos (proximidade de 55 ou mais, hoje em {Math.round(vida.vinculos[neto.id]?.proximidade ?? 0)}) ou enquanto ficar com você.</p>
          {netos.length > 1 && <div className="vel57__botoes">{netos.filter(n => n.id !== neto.id).slice(0, 4).map(n => <BotaoAcao key={n.id} vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'neto', pessoaId: n.id })}>Acompanhar {n.nome} ({idadePessoa(vida, n)})</BotaoAcao>)}</div>}
        </div>
      )}
      <div className="vel57__dinheiro" data-fontes57={d.fontes.length}>
        <h5>De onde vem o dinheiro</h5>
        {d.fontes.length > 0 && <ul>{d.fontes.map(f => <li key={f.nome}><span>{f.nome}</span><strong>{dinheiro(f.mes)} por mês</strong></li>)}</ul>}
        <p className="nota">{d.frase}</p>
      </div>
      {sinais.length > 0 && <ul className="vel57__sinais" aria-label="Os sinais">{sinais.map(s => <li key={s.ano}><span>{s.ano}</span>{s.texto}</li>)}</ul>}
    </section>
  );
}
