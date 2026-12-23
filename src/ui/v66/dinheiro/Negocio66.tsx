/**
 * VIDA 66 · o que o painel do negócio ganhou: A FROTA (o caminhão e o ônibus trabalhando para a empresa), A REDE de
 * franquias (cada unidade com dono, padrão e contas) e O CONCORRENTE com nome, que responde ao que você faz.
 */
import type { Vida } from '../../../motor/tipos';
import { BotaoAcao } from '../../comum';
import { dinheiro } from '../../../motor/texto';
import { anoDe } from '../../../motor/tempo';
import { modeloPesado57 } from '../../../motor/dados57/pesados57';
import { valorDoPesado57 } from '../../../motor/v57/estrada/estrada57';
import { negocioAberto } from '../../../motor/sistemas/negocio';
import { chanceNaFrota66, contaDoVeiculo66, custoDoMotorista66, foraDaFrota66, frotaDe66, motoristaDe66, motoristaLivre66, usoDaFrota66 } from '../../../motor/v66/dinheiro/frota66';
import { custoDaVisita66, custoDoManual66, custoDoSocorro66, dispFranquia66, entradaDaUnidade66, palavraDaSaude66, palavraDoPadrao66, royaltyDe66, TAXAS66 } from '../../../motor/v66/dinheiro/franquia66';
import { custoDaResposta66, lanceAberto66, lembranca66, palavraDaForca66, palavraDoHumor66, rivalDe66 } from '../../../motor/v66/dinheiro/rival66';
import type { Taxa66 } from '../../../motor/v66/dinheiro/regras66';
import { DesenhoPesado66 } from '../DesenhoPesado66';
import { D66, emCem66, Linha66, type Agir66 } from './Bens66';

type Props = { vida: Vida; agir: Agir66 };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const Barra = ({ valor }: { valor: number }) => <span className="din66__barra" aria-hidden><span className={`din66__nivel--${valor >= 60 ? 'bom' : valor >= 35 ? 'medio' : 'ruim'}`} style={{ width: `${Math.round(valor)}%` }} /></span>;

export function Frota66({ vida, agir }: Props) {
  const n = negocioAberto(vida), uso = usoDaFrota66(n);
  if (!n || !uso) return null;
  const frota = frotaDe66(vida), fora = foraDaFrota66(vida), salario = custoDoMotorista66(vida, n);
  const livre = motoristaLivre66(vida, n);
  return (
    <section className="din66" aria-labelledby="frota66-titulo" data-frota66={frota.length}>
      <h4 id="frota66-titulo">A frota ({frota.length})</h4>
      <p className="din66__nota">O veículo continua seu e conta no patrimônio como veículo: não entra de novo no valor do negócio. O que ele rende vai para a conta do negócio{n.socioId ? ', e o sócio tem a parte dele' : ''}.</p>
      {!frota.length && !fora.length && <p>Nenhum veículo {uso === 'carga' ? 'de carga' : 'de passageiros'} seu. Compra-se em A estrada, nesta mesma área.</p>}
      <ul className="din66__cartoes">
        {frota.map(p => {
          const m = modeloPesado57(p.modelo), k = contaDoVeiculo66(vida, n, p), quem = motoristaDe66(vida, n, p);
          return (
            <li key={p.id} className={`din66__cartao${p.quebrado ? ' din66__cartao--alerta' : ''}`} data-veiculo66={p.id}>
              <DesenhoPesado66 modelo={p.modelo} semente={p.id} anoFab={p.anoFab} largura={150} />
              <h5>{cap(m.nome)}, {p.anoFab}</h5>
              <p>{p.quebrado ? <strong>Quebrado: parado até o conserto.</strong> : quem ? `Rodando. Ao volante: ${quem}.` : <strong>Parado: falta motorista.</strong>}</p>
              <dl className="din66__conta">
                <Linha66 r="Leva">{m.capacidade} {uso === 'carga' ? 'toneladas' : 'lugares'}</Linha66>
                <Linha66 r="Roda cheio">{Math.round(k.ocupacao * 100)}% do ano</Linha66>
                <Linha66 r={uso === 'carga' ? 'Fretes no ano' : 'Viagens no ano'}>{dinheiro(k.bruto)}</Linha66>
                <Linha66 r="Diesel">− {dinheiro(k.diesel)}</Linha66>
                <Linha66 r="Pedágio, comida e pernoite">− {dinheiro(k.estrada)}</Linha66>
                <Linha66 r="Revisão e pneus">− {dinheiro(k.manutencao)}</Linha66>
                <Linha66 r="Deixa, antes do motorista" soma>{dinheiro(k.sobra)}</Linha66>
                <Linha66 r="Quebrar neste ano">{emCem66(chanceNaFrota66(vida, p))}</Linha66>
              </dl>
              {p.frota66?.ultimo && <p className="din66__nota">Em {p.frota66.ultimo.ano}, deixou {dinheiro(p.frota66.ultimo.deixou)}{p.frota66.ultimo.quebrou ? ', com uma quebra no caminho' : ''}.</p>}
              {p.quebrado && <BotaoAcao vida={vida} agir={agir} acao={D66({ acao: 'frota', id: p.id, como: 'consertar' })}>Consertar<small className="mesa42__efeito">{dinheiro(p.quebrado.custo)}, do caixa do negócio.</small></BotaoAcao>}
              {!quem && <BotaoAcao vida={vida} agir={agir} acao={D66({ acao: 'frota', id: p.id, como: 'motorista' })}>{livre ? 'Chamar quem já é da equipe' : 'Contratar motorista'}<small className="mesa42__efeito">{livre ? 'O salário já está na folha.' : `Uns ${dinheiro(Math.round(salario * 1.35 / 100) * 100)} por ano, com encargos, na folha do negócio. Hoje sobrariam ${dinheiro(k.sobra - Math.round(salario * 1.35 / 100) * 100)} deste veículo.`}</small></BotaoAcao>}
              {!quem && <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={D66({ acao: 'frota', id: p.id, como: 'dirigir' })}>Dirigir você<small className="mesa42__efeito">Sem salário a pagar. O estresse sobe 4.</small></BotaoAcao>}
              <BotaoAcao vida={vida} agir={agir} variante="discreto" acao={D66({ acao: 'frota', id: p.id, como: 'tirar' })}>Tirar da frota</BotaoAcao>
            </li>
          );
        })}
        {fora.map(p => {
          const m = modeloPesado57(p.modelo), k = contaDoVeiculo66(vida, n, p);
          return (
            <li key={p.id} className="din66__cartao" data-fora66={p.id}>
              <DesenhoPesado66 modelo={p.modelo} semente={p.id} anoFab={p.anoFab} largura={150} />
              <h5>{cap(m.nome)}, {p.anoFab} (no seu pátio)</h5>
              <p className="din66__nota">Vale {dinheiro(valorDoPesado57(vida, p))}. Na empresa, com o movimento de hoje, deixaria uns {dinheiro(k.sobra)} por ano, antes do motorista.</p>
              <BotaoAcao vida={vida} agir={agir} acao={D66({ acao: 'frota', id: p.id, como: 'por' })}>Pôr na frota<small className="mesa42__efeito">Deixa de pegar frete por fora. Sai quando você quiser.</small></BotaoAcao>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Franquia66({ vida, agir }: Props) {
  const n = negocioAberto(vida);
  if (!n) return null;
  const f = n.franquia66;
  if (!f) {
    if (dispFranquia66(vida, 'montar').grau !== 'permitido') return null;
    return (
      <section className="din66" aria-labelledby="franquia66-titulo" data-franquia66="montar">
        <h4 id="franquia66-titulo">Virar franquia</h4>
        <p className="din66__nota">O negócio tem nome para isso: outras pessoas abrem unidades com a sua marca, pagam a entrada ({dinheiro(entradaDaUnidade66(vida))}) e os royalties do ano.</p>
        <BotaoAcao vida={vida} agir={agir} acao={D66({ acao: 'franquia', como: 'montar' })}>Montar a franquia<small className="mesa42__efeito">O manual e o contrato custam {dinheiro(custoDoManual66(vida))}, do caixa. A primeira pessoa interessada já aparece.</small></BotaoAcao>
      </section>
    );
  }
  return (
    <section className="din66" aria-labelledby="franquia66-titulo" data-franquia66={f.unidades.length}>
      <h4 id="franquia66-titulo">A rede {n.nome}: {f.unidades.length === 1 ? 'uma unidade' : `${f.unidades.length} unidades`} de outros donos</h4>
      <p className="din66__nota">Já entraram {dinheiro(f.total)} de royalties{f.fecharam ? `; ${f.fecharam === 1 ? 'uma unidade saiu' : `${f.fecharam} unidades saíram`} da rede` : ''}. As contas de cada unidade são de quem é dono dela.</p>
      {f.pedido && (
        <div className="din66__alerta" data-pedido66>
          <h5>{f.pedido.dono} quer abrir uma unidade em {f.pedido.cidade}</h5>
          <BotaoAcao vida={vida} agir={agir} acao={D66({ acao: 'franquia', como: 'aceitar' })}>Aceitar<small className="mesa42__efeito">{dinheiro(entradaDaUnidade66(vida))} de entrada no caixa agora; royalties a partir do ano que vem. O estresse sobe 3.</small></BotaoAcao>
          <BotaoAcao vida={vida} agir={agir} variante="discreto" acao={D66({ acao: 'franquia', como: 'recusar' })}>Recusar<small className="mesa42__efeito">Nada muda.</small></BotaoAcao>
        </div>
      )}
      <ul className="din66__cartoes">
        {f.unidades.map(u => (
          <li key={u.id} className={`din66__cartao${u.mal !== undefined ? ' din66__cartao--alerta' : ''}`} data-unidade66={u.id}>
            <h5>{u.cidade}</h5>
            <p className="din66__nota">De {u.dono}, desde {anoDe(u.t)}.</p>
            <div><p>Padrão: {palavraDoPadrao66(u.padrao)}</p><Barra valor={u.padrao} /></div>
            <div><p>Contas: {palavraDaSaude66(u.saude)}</p><Barra valor={u.saude} /></div>
            <p className="din66__nota">{u.ultimo !== undefined ? `Mandou ${dinheiro(u.ultimo)} no último ano; ` : 'Ainda no primeiro ano; '}no ritmo de hoje, uns {dinheiro(royaltyDe66(vida, f, u))}.</p>
            {u.mal !== undefined && (
              <>
                <p><strong>Vai mal, e espera você.</strong> Sem resposta, fecha em um ano e a fama do negócio cai 3.</p>
                <BotaoAcao vida={vida} agir={agir} acao={D66({ acao: 'unidade', id: u.id, como: 'socorrer' })}>Socorrer<small className="mesa42__efeito">{dinheiro(custoDoSocorro66(vida))}, do caixa. As contas da unidade se recuperam.</small></BotaoAcao>
                <BotaoAcao vida={vida} agir={agir} acao={D66({ acao: 'unidade', id: u.id, como: 'cobrar' })}>Cobrar o contrato<small className="mesa42__efeito">Não custa nada. Funciona em 55 de cada 100 vezes; nas outras, a relação azeda.</small></BotaoAcao>
              </>
            )}
            <BotaoAcao vida={vida} agir={agir} variante="discreto" acao={D66({ acao: 'unidade', id: u.id, como: 'visitar' })}>Visitar<small className="mesa42__efeito">{dinheiro(custoDaVisita66(vida))}. O padrão sobe 18 pontos; sem visita, cai uns 8 por ano.</small></BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} variante="discreto" acao={D66({ acao: 'unidade', id: u.id, como: 'tirar' })}>Tirar a marca<small className="mesa42__efeito">A unidade sai da rede de vez, e os royalties dela acabam.</small></BotaoAcao>
          </li>
        ))}
      </ul>
      <details>
        <summary>A taxa da rede: {TAXAS66[f.taxa].nome.toLowerCase()}</summary>
        <div className="din66__escolhas">
          {(Object.keys(TAXAS66) as Taxa66[]).filter(t => t !== f.taxa).map(t => <BotaoAcao key={t} vida={vida} agir={agir} acao={D66({ acao: 'taxa', taxa: t })}>{TAXAS66[t].nome}<small className="mesa42__efeito">{TAXAS66[t].diz} Muda uma vez por ano.</small></BotaoAcao>)}
        </div>
      </details>
    </section>
  );
}

export function Concorrente66({ vida, agir }: Props) {
  const x = rivalDe66(vida), n = negocioAberto(vida);
  if (!x || !n) return null;
  const a = lanceAberto66(vida), lembra = a && lembranca66(x);
  return (
    <section className={`din66${a ? ' din66__alerta' : ''}`} aria-labelledby="rival66-titulo" data-rival66={a?.l.id ?? 'quieto'}>
      <h4 id="rival66-titulo">{a ? `${x.nome} ${a.l.titulo}` : `O concorrente: ${x.nome}`}</h4>
      <p className="din66__nota">De {x.dono}, desde {anoDe(x.t)}. Hoje: {palavraDaForca66(x.forca)}, {palavraDoHumor66(x.humor)}.</p>
      {a && (
        <>
          {lembra && <p className="din66__nota">{lembra}</p>}
          <p>{a.l.texto(vida, n, x)}</p>
          <div className="din66__escolhas">
            {a.l.respostas.map(o => { const custo = custoDaResposta66(vida, o); return <BotaoAcao key={o.id} vida={vida} agir={agir} acao={D66({ acao: 'rival', resposta: o.id })}>{o.texto}<small className="mesa42__efeito">{custo ? `Custa ${dinheiro(custo)}, do caixa. ` : ''}{o.efeito}</small></BotaoAcao>; })}
          </div>
          <p className="din66__nota">Sem resposta até a virada do ano que vem, vale a que não custa nada.</p>
        </>
      )}
      {x.historia.length > 1 && (
        <details>
          <summary>O que já houve entre vocês</summary>
          <ul className="din66__historia">{x.historia.slice().reverse().map((h, k) => <li key={k}>{anoDe(h.t)}: {h.texto}</li>)}</ul>
        </details>
      )}
    </section>
  );
}

/** No painel do negócio: primeiro o que espera resposta, depois a frota e a rede. */
export function Negocio66(p: Props) {
  return <><Concorrente66 {...p} /><Frota66 {...p} /><Franquia66 {...p} /></>;
}
