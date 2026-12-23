/**
 * VIDA 66 · dinheiro e bens na tela: o acordo da dívida (três caminhos, com o total), o seguro de cada veículo, o aluguel
 * por temporada e o inquilino (os interessados e a renovação). Cada escolha diz antes o preço, o prazo e o risco.
 */
import type { ReactNode } from 'react';
import type { Acao } from '../../../motor/acoes';
import type { Imovel, Veiculo, Vida } from '../../../motor/tipos';
import { BotaoAcao } from '../../comum';
import { dinheiro } from '../../../motor/texto';
import { anoDe } from '../../../motor/tempo';
import { descontoAVista66, opcoesDoAcordo66 } from '../../../motor/v66/dinheiro/acordo66';
import { leituraDoSeguro66 } from '../../../motor/v66/dinheiro/seguro66';
import { aceitaTemporada66, contaDaTemporada66, dispTemporada66, PLANOS_TEMPORADA66 } from '../../../motor/v66/dinheiro/temporada66';
import { candidatos66, nomeDoReajuste66, opcoesDeRenovar66, riscoReal66 } from '../../../motor/v66/dinheiro/inquilino66';
import { contrato66, multaDaRetomada66 } from '../../../motor/v66/dinheiro/regras66';
import './dinheiro66.css';

export type Agir66 = (a: Acao) => boolean;
export const D66 = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'dinheiro66', ...op } } as unknown as Acao);
/** "4 em cada 100": a chance em palavras de gente. */
export const emCem66 = (x: number) => `${Math.max(1, Math.round(x * 100))} em cada 100`;
export function Linha66({ r, children, soma }: { r: string; children: ReactNode; soma?: boolean }) {
  return <div className={soma ? 'din66__soma' : undefined}><dt>{r}</dt><dd>{children}</dd></div>;
}

/* ------------------------------------------------------------------ o acordo */

export function Acordo66({ vida, agir }: { vida: Vida; agir: Agir66 }) {
  const opcoes = opcoesDoAcordo66(vida);
  if (!opcoes.length) return null;
  const nome = { vista: 'À vista', curto: 'Curto', longo: 'Longo' } as const;
  return (
    <section className="din66" aria-labelledby="acordo66-titulo" data-acordo66>
      <h4 id="acordo66-titulo">Acertar a dívida cara: {dinheiro(opcoes[0].devido)}</h4>
      <p className="din66__nota">{vida.financas.negativado ? `O nome sai do cadastro ao fechar qualquer um dos três. O desconto à vista cresce com o tempo de cobrança: hoje, ${Math.round(descontoAVista66(vida) * 100)}%.` : 'Com o nome ainda limpo, o desconto é pequeno; o ganho é trocar o juro do rotativo por uma parcela fixa.'}</p>
      <ul className="din66__cartoes">
        {opcoes.map(o => (
          <li key={o.modo} className="din66__cartao" data-modo66={o.modo}>
            <h5>{nome[o.modo]}</h5>
            <dl className="din66__conta">
              <Linha66 r="Desconto">{o.desconto ? `${Math.round(o.desconto * 100)}% (${dinheiro(o.devido - o.paga)})` : 'nenhum'}</Linha66>
              {o.meses > 0 && <Linha66 r="Parcelas">{o.meses} de {dinheiro(o.parcela)}</Linha66>}
              <Linha66 r="Total" soma>{dinheiro(o.total)}</Linha66>
            </dl>
            <BotaoAcao vida={vida} agir={agir} acao={D66({ acao: 'acordo', modo: o.modo })}>
              {o.modo === 'vista' ? 'Pagar à vista' : `Fechar em ${o.meses} vezes`}<small className="mesa42__efeito">{o.modo === 'vista' ? 'Sai da conta agora e acaba.' : `Três parcelas sem pagar quebram o acordo: ${o.desconto ? 'o desconto cai e ' : ''}o nome suja de novo.`}</small>
            </BotaoAcao>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ o seguro */

export function Seguro66({ vida, agir, b }: { vida: Vida; agir: Agir66; b: Veiculo }) {
  const l = leituraDoSeguro66(vida, b);
  if (!l) return null;
  return (
    <details className="din66" data-seguro66={b.seguro66 ?? 'comum'}>
      <summary>Seguro: {l.opcoes.find(o => o.atual)?.nome.toLowerCase() ?? 'escolher'}</summary>
      <p className="din66__nota">{l.hoje} Quebra mecânica não entra em seguro nenhum: isso é com a garantia e a revisão.</p>
      <ul className="din66__cartoes">
        {l.opcoes.map(o => (
          <li key={o.id} className={`din66__cartao${o.atual ? ' din66__cartao--atual' : ''}`}>
            <h5>{o.nome}{o.atual ? ' (o seu)' : ''}</h5>
            <p><b>{o.mensal ? `${dinheiro(o.mensal)} por mês` : 'Sem mensalidade'}</b></p>
            <p className="din66__nota">{o.cobre}</p>
            {!o.atual && <BotaoAcao vida={vida} agir={agir} acao={D66({ acao: 'seguro', bemId: b.id, seguro: o.id })}>{o.id === 'nenhum' ? 'Ficar sem seguro' : 'Contratar este'}</BotaoAcao>}
          </li>
        ))}
      </ul>
    </details>
  );
}

/* ------------------------------------------------------------------ a temporada */

export function Temporada66({ vida, agir, b }: { vida: Vida; agir: Agir66; b: Veiculo }) {
  if (!aceitaTemporada66(b)) return null;
  if (b.temporada66) {
    const k = contaDaTemporada66(b, b.temporada66.plano, b.temporada66.via);
    return <p className="din66 din66__nota" data-temporada66="anunciado">Alugado por temporada {k.plano === 'ferias' ? 'nas férias' : 'o ano inteiro'}, {k.via === 'site' ? 'pelo site' : 'direto com quem procura'}: o acerto (uns {dinheiro(k.liquido)}) vem na virada do ano.</p>;
  }
  const d = dispTemporada66(vida, b);
  if (d.grau === 'impossivel') return null;
  return (
    <details className="din66" data-temporada66="livre">
      <summary>Alugar por temporada</summary>
      <p className="din66__nota">Outra pessoa usa, você recebe. Desgasta, e às vezes volta com estrago. No plano do ano inteiro, você não o usa até a virada.</p>
      <ul className="din66__cartoes">
        {PLANOS_TEMPORADA66.map(([plano, via]) => {
          const k = contaDaTemporada66(b, plano, via);
          return (
            <li key={plano + via} className="din66__cartao">
              <h5>{plano === 'ferias' ? 'Só nas férias' : 'O ano inteiro'}, {via === 'site' ? 'pelo site' : 'direto'}</h5>
              <dl className="din66__conta">
                <Linha66 r={`Umas ${k.semanas} semanas`}>{dinheiro(k.bruto)}</Linha66>
                {k.taxa > 0 && <Linha66 r="Taxa do site">− {dinheiro(k.taxa)}</Linha66>}
                <Linha66 r="Limpeza e entrega">− {dinheiro(k.limpeza)}</Linha66>
                <Linha66 r="Sobra, mais ou menos" soma>{dinheiro(k.liquido)}</Linha66>
              </dl>
              <BotaoAcao vida={vida} agir={agir} acao={D66({ acao: 'temporada', bemId: b.id, plano, via })}>Anunciar<small className="mesa42__efeito">Gasta {k.desgaste} pontos do estado. Volta com estrago: {emCem66(k.chance)}; a sua parte do conserto seria de {dinheiro(k.dano)}.</small></BotaoAcao>
            </li>
          );
        })}
      </ul>
    </details>
  );
}

/* ------------------------------------------------------------------ o inquilino */

const meses = (n: number) => n % 12 === 0 ? `${n / 12} ${n === 12 ? 'ano' : 'anos'}` : `${n} meses`;
export function Inquilino66({ vida, agir, b }: { vida: Vida; agir: Agir66; b: Imovel }) {
  if (b.rural || b.id === vida.moradia.imovelId) return null;
  const c = contrato66(b);
  if (c) {
    const o = opcoesDeRenovar66(vida, b), multa = multaDaRetomada66(vida, b);
    return (
      <section className={`din66${o.length ? ' din66__alerta' : ''}`} data-inquilino66={o.length ? 'renovar' : 'contrato'} aria-label="O inquilino">
        <h4>{o.length ? `O contrato de ${c.nome} venceu` : `Quem mora: ${c.nome}`}</h4>
        <p className="din66__nota">{c.quem.charAt(0).toUpperCase() + c.quem.slice(1)}. Paga {dinheiro(c.bruto)} por mês; o contrato {nomeDoReajuste66(c.reajuste)} e {o.length ? 'espera a sua resposta (sem ela, segue mais um ano como está)' : `vai até ${anoDe(c.ate)}`}.</p>
        {b.calote && <p className="nota nota--ruim"><span aria-hidden>! </span>O aluguel está atrasado.</p>}
        {o.length > 0 && !b.calote && (
          <div className="din66__escolhas">
            {o.map(x => (
              <BotaoAcao key={x.como} vida={vida} agir={agir} variante={x.como === 'encerrar' ? 'discreto' : undefined} acao={D66({ acao: 'renovar', bemId: b.id, como: x.como })}>
                {x.como === 'manter' ? `Renovar por ${dinheiro(x.bruto)}` : x.como === 'mercado' ? `Pedir o preço do bairro: ${dinheiro(x.bruto)}` : x.como === 'aumentar' ? `Pedir mais: ${dinheiro(x.bruto)}` : 'Não renovar'}
                <small className="mesa42__efeito">{x.como === 'manter' ? `Fica, por mais ${meses(c.prazo)}.` : x.como === 'encerrar' ? 'As chaves voltam, sem custo. O imóvel fica vazio até você escolher outra pessoa.' : `Aceita: ${emCem66(x.aceita)}. Se não aceitar, sai, e o imóvel fica vazio.`}</small>
              </BotaoAcao>
            ))}
          </div>
        )}
        {multa > 0 && <p className="din66__nota">Pedir o imóvel de volta antes do fim custa {dinheiro(multa)} (dois aluguéis).</p>}
      </section>
    );
  }
  const lista = candidatos66(vida, b);
  if (!lista.length) return null;
  return (
    <details className="din66" data-inquilino66="vago" open={b.vago66 !== undefined}>
      <summary>Escolher um inquilino ({lista.length} interessados)</summary>
      <ul className="din66__cartoes">
        {lista.map(x => (
          <li key={x.id} className="din66__cartao" data-candidato66={x.id}>
            <h5>{x.nome}</h5>
            <p className="din66__nota">{x.quem.charAt(0).toUpperCase() + x.quem.slice(1)}.</p>
            <dl className="din66__conta">
              <Linha66 r="Oferece por mês">{dinheiro(x.bruto)}</Linha66>
              <Linha66 r="Entra para você">{dinheiro(x.liquido)}</Linha66>
              <Linha66 r="Renda de quem aluga">{dinheiro(x.renda)}</Linha66>
              <Linha66 r="Contrato">{meses(x.prazo)}</Linha66>
              <Linha66 r="Parar de pagar, por ano">{emCem66(riscoReal66(b, x.risco))}</Linha66>
            </dl>
            <p className="din66__nota">O aluguel {nomeDoReajuste66(x.reajuste)}.</p>
            <BotaoAcao vida={vida} agir={agir} acao={D66({ acao: 'inquilino', bemId: b.id, qual: x.id })}>Alugar para {x.nome}</BotaoAcao>
          </li>
        ))}
      </ul>
      <p className="din66__nota">{(b.administracao ?? 'imobiliaria') === 'imobiliaria' ? 'A imobiliária fica com 10% e segura a maior parte dos atrasos.' : 'Sem imobiliária, o aluguel vem inteiro, e o risco de atraso é todo seu.'}</p>
    </details>
  );
}
