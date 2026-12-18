/**
 * VIDA 57 · fase 16: a comunidade de fé, na tela. O SALÃO desenhado (quatro fileiras; o seu lugar anda do fundo para a
 * frente com os anos e com o serviço), a gente com nome, a promessa com o prazo, a cobrança por responder e o que a
 * comunidade já fez por você.
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { anoDe } from '../../motor/tempo';
import { dinheiro } from '../../motor/texto';
import { NOME_DO_LUGAR57, apertoDeAgora57, cobrancaAberta57, comunidade57, custoDaPaga57, pagaEmPalavras57, promessaAberta57, promessasVencidas57, terreiroPerseguido57, type Lugar57, type Paga57 } from '../../motor/v57/fe/fe57';
import './fe57.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'fe57', ...op } } as unknown as Acao);
/** A fileira de cada lugar (0 = a da frente). */
const FILEIRA: Record<Lugar57, number> = { referencia: 0, serve: 1, da_casa: 2, chegando: 3 };

/** O que o salão desenhado mostra, em dados (o teste confere isto). */
export function cenaDaFe57(vida: Vida): { tem: boolean; lugar?: Lugar57; fileira?: number; frequenta?: boolean; gente: string[]; promessa?: 'aberta' | 'vencida'; cobranca?: string; ajudas: number } {
  const c = comunidade57(vida);
  const aberta = promessaAberta57(vida), vencida = promessasVencidas57(vida).find(p => p.cumprida === undefined);
  const promessa = aberta ? { promessa: 'aberta' as const } : vencida ? { promessa: 'vencida' as const } : {};
  if (!c) return { tem: false, gente: [], ...promessa, ajudas: 0 };
  const cob = cobrancaAberta57(vida);
  return { tem: true, lugar: c.lugar, fileira: FILEIRA[c.lugar], frequenta: c.frequenta, gente: c.gente.map(g => g.nome), ...promessa, ...(cob ? { cobranca: cob.tipo } : {}), ajudas: vida.fe57?.ajudas?.length ?? 0 };
}

export function Fe57({ vida, agir }: { vida: Vida; agir: Agir }) {
  const c = comunidade57(vida);
  const cena = cenaDaFe57(vida);
  const aberta = promessaAberta57(vida);
  const vencidas = promessasVencidas57(vida).filter(p => p.cumprida === undefined);
  const aperto = apertoDeAgora57(vida);
  if (!c && !aberta && !vencidas.length && !aperto) return null;
  const cob = cobrancaAberta57(vida);
  const x = vida.fe57;
  const w = c?.palavras;
  const pagas: Paga57[] = ['jornada', 'doacao', ...(c ? ['servico' as const] : [])];
  return (
    <section className="fe57" aria-label="A comunidade" data-lugar57={cena.lugar ?? 'sem'} data-frequenta57={cena.frequenta ? '1' : '0'}>
      {c && w && (
        <>
          <h4>{c.lugarDeEncontro.charAt(0).toUpperCase() + c.lugarDeEncontro.slice(1)}: {NOME_DO_LUGAR57[c.lugar].toLowerCase()}</h4>
          <svg className="fe57__salao" viewBox="0 0 240 112" role="img" aria-label={`O salão: o seu lugar é na ${['primeira', 'segunda', 'terceira', 'última'][FILEIRA[c.lugar]]} fileira (${NOME_DO_LUGAR57[c.lugar].toLowerCase()})`}>
            <rect x="90" y="4" width="60" height="10" rx="2" className="fe57__frente" />
            {[0, 1, 2, 3].map(f => (
              <g key={f} data-fileira57={f}>
                {[0, 1, 2, 3, 4, 5].map(k => {
                  const meu = c.frequenta && f === FILEIRA[c.lugar] && k === 2;
                  return <rect key={k} x={30 + k * 31 + (k >= 3 ? 8 : 0)} y={26 + f * 21} width={24} height={13} rx={3} className={`fe57__banco${meu ? ' fe57__banco--meu' : ''}`} {...(meu ? { 'data-meu57': '1' } : {})} />;
                })}
              </g>
            ))}
            {!c.frequenta && <rect x="200" y="96" width="24" height="13" rx={3} className="fe57__banco fe57__banco--fora" data-fora57="1" />}
          </svg>
          <p className="nota">{c.frequenta ? `Você frequenta há ${c.anos} ${c.anos === 1 ? 'ano' : 'anos'}. O lugar anda para a frente com três anos de casa (gente da casa), com o serviço (quem serve) e com quinze anos de casa e oito de serviço (uma referência).` : c.anos > 0 ? `Você tem ${c.anos} anos de casa, e hoje não frequenta toda semana: o seu banco ficou vazio.` : 'Você não frequenta toda semana. A comunidade só conhece (e só ajuda) quem aparece: a prática regular fica em "A sua crença".'}</p>
          {terreiroPerseguido57(vida, c.crenca) && <p className="nota">Nesta época a polícia persegue os terreiros: quem frequenta pode passar por uma batida.</p>}
          {c.gente.length > 0 && <ul className="fe57__gente" aria-label="A gente de lá">{c.gente.map(g => <li key={g.nome}><strong>{g.nome}</strong><span>{g.papel}</span></li>)}</ul>}
          {c.frequenta && <div className="fe57__botoes"><BotaoAcao vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'servir', liga: !x?.serve })}>{x?.serve ? `Deixar ${w.servico}` : `Entrar para ${w.servico}`}<small className="mesa42__efeito">{x?.serve ? 'O seu lugar deixa de andar pelo serviço.' : 'Uma manhã por semana. Cada ano conta para o seu lugar; o estresse sobe 1 por ano.'}</small></BotaoAcao></div>}
        </>
      )}
      {cob && (
        <div className="fe57__caso" data-cobranca57={cob.tipo}>
          <h5>{cob.titulo}</h5>
          <p>{cob.texto}</p>
          <div className="fe57__botoes">{cob.saidas.map(s => <BotaoAcao key={s.id} vida={vida} agir={agir} variante={s.id === 'calar' || s.id === 'cortar' || s.id === 'recusar' ? 'discreto' : undefined} acao={P({ acao: 'cobranca', saida: s.id })}>{s.texto}<small className="mesa42__efeito">{s.efeito}</small></BotaoAcao>)}</div>
        </div>
      )}
      {(aberta || vencidas.length > 0) && (
        <div className="fe57__promessa" data-promessa57={aberta ? 'aberta' : 'vencida'}>
          <h5>{aberta ? `A promessa de ${anoDe(aberta.t)}` : `A promessa de ${anoDe(vencidas[0].t)}, sem pagar`}</h5>
          {(() => { const p = aberta ?? vencidas[0]; const custo = custoDaPaga57(vida, p.paga, p.crenca); return (
            <>
              <p>{pagaEmPalavras57(vida, p.paga, p.crenca).replace(/^./, m => m.toUpperCase())}. {aberta ? `O prazo vai até ${anoDe(p.prazo)}.` : `Venceu em ${p.vencida}. Ela continua na sua história até ser paga.`}</p>
              <div className="fe57__botoes"><BotaoAcao vida={vida} agir={agir} acao={P({ acao: 'pagar' })}>Pagar a promessa<small className="mesa42__efeito">{custo ? `${dinheiro(custo)} saem da conta. ` : ''}Humor +{aberta ? 5 : 3}.{p.paga === 'servico' ? ' Conta um ano de serviço.' : ''}</small></BotaoAcao></div>
            </>
          ); })()}
        </div>
      )}
      {!aberta && aperto && (
        <div className="fe57__promessa" data-promessa57="pode">
          <h5>Fazer uma promessa</h5>
          <p className="nota">No aperto, dá para prometer. Estresse −6 na hora; três anos para pagar. Promessa vencida fica na história e pesa no humor por três anos (−2 por ano).</p>
          <div className="fe57__botoes">{pagas.map(pg => <BotaoAcao key={pg} vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'prometer', paga: pg })}>Prometer: {pagaEmPalavras57(vida, pg)}<small className="mesa42__efeito">{custoDaPaga57(vida, pg) ? `Pagar custa ${dinheiro(custoDaPaga57(vida, pg))}.` : 'Pagar não custa dinheiro: custa um ano de manhãs.'}</small></BotaoAcao>)}</div>
        </div>
      )}
      {(x?.ajudas?.length ?? 0) > 0 && <ul className="fe57__ajudas" aria-label="O que a comunidade fez por você">{x!.ajudas!.map((a, k) => <li key={k}>{a.ano}: {{ doenca: 'na doença', desemprego: 'no desemprego', luto: 'no luto', prisao: 'na saída da prisão', divida: 'na dívida' }[a.motivo]}{a.valor ? `, com ${dinheiro(a.valor)}` : ', com presença'}.</li>)}</ul>}
    </section>
  );
}
