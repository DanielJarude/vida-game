/**
 * VIDA 57 · fase 10: o nome e os contratos na tela. O MAPA DO NOME (o bairro, a cidade, o país, o mundo: acesos até a
 * camada de hoje), o que falta em número para a próxima; OS CONTRATOS (a marca na camisa enquanto o contrato valer; o
 * aviso no contrato até cumprir ou romper); as ofertas com tudo o que pedem antes de assinar; A MANCHETE NA BANCA no
 * ano da polêmica; e o caso da fama à espera.
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { anoDe } from '../../motor/tempo';
import { dinheiro } from '../../motor/texto';
import { NOME_CATEGORIA57, temRedeSocial57 } from '../../motor/dados57/marcas57';
import { CAMADAS57, NOME_CAMADA57, faltaDoNomeEmPalavras57, nome57, nomeEmPalavras57, type Camada57 } from '../../motor/v57/fama/nome57';
import { naEstrada70 } from '../../motor/sistemas/estrada70';
import { ativos57, casoAberto57, contratos57De, custoDoCaso57, faltaEntregar57, multaDeRomper57, nomeDaMarca57, rendaDosContratos57, type Contrato57, type Oferta57 } from '../../motor/v57/fama/contratos57';
import './nome57.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'contratos57', ...op } } as unknown as Acao);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const prazo = (meses: number) => (meses <= 12 ? 'um ano' : `${Math.round(meses / 12)} anos`);
const pedeEmPalavras = (p: { publicacoes: number; aparicoes: number }) => [p.publicacoes ? `${p.publicacoes} ${p.publicacoes === 1 ? 'publicação' : 'publicações'}` : '', p.aparicoes ? `${p.aparicoes} ${p.aparicoes === 1 ? 'aparição' : 'aparições'}` : ''].filter(Boolean).join(' e ');

/** O que o desenho mostra, em dados (o teste confere isto). */
export function cenaDoNome57(vida: Vida): { camada: Camada57; acesas: Camada57[]; marcas: string[]; avisos: string[]; manchete?: string } {
  const n = nome57(vida), x = contratos57De(vida);
  const vivos = ativos57(vida);
  return {
    camada: n.camada,
    acesas: CAMADAS57.slice(1, n.indice + 1),
    marcas: vivos.map(c => nomeDaMarca57(c.marca)),
    avisos: vivos.filter(c => c.avisos > 0).map(c => c.id),
    ...(x?.manchete && x.manchete.ano === anoDe(vida.t) ? { manchete: x.manchete.texto } : {})
  };
}

function Mapa({ acesas }: { acesas: Camada57[] }) {
  const aneis: [Camada57, number][] = [['mundo', 46], ['pais', 35], ['cidade', 24], ['bairro', 13]];
  return (
    <svg className="nome57__mapa" viewBox="0 0 100 100" role="img" aria-label={`O mapa do nome: ${acesas.length ? acesas.map(c => NOME_CAMADA57[c].replace('conhecido n', 'n')).join(', ') : 'nenhuma camada acesa'}`}>
      {aneis.map(([c, r]) => <circle key={c} cx="50" cy="50" r={r} data-anel57={c} data-aceso57={acesas.includes(c) ? '1' : '0'} className={`nome57__anel ${acesas.includes(c) ? 'nome57__anel--aceso' : ''}`} />)}
      <circle cx="50" cy="50" r="4" className="nome57__voce" />
    </svg>
  );
}

function Camisa({ marcas }: { marcas: string[] }) {
  return (
    <svg className="nome57__camisa" viewBox="0 0 120 96" role="img" aria-label={`As marcas na camisa: ${marcas.join(', ')}`}>
      <path d="M36 6 L12 22 L24 44 L34 38 L34 90 L86 90 L86 38 L96 44 L108 22 L84 6 Q60 22 36 6 Z" className="nome57__pano" />
      {marcas.slice(0, 4).map((m, k) => <text key={m} x="60" y={40 + k * 13} textAnchor="middle" className="nome57__marca" data-marca57={m}>{m}</text>)}
    </svg>
  );
}

function CartaoDoContrato({ vida, agir, c }: { vida: Vida; agir: Agir; c: Contrato57 }) {
  const f = faltaEntregar57(c);
  const fim = c.tInicio + c.meses;
  return (
    <li className="nome57__contrato" data-contrato57={c.id} data-aviso57={c.avisos > 0 ? '1' : '0'}>
      <p><b>{nomeDaMarca57(c.marca)}</b> · {NOME_CATEGORIA57[c.cat]} · {dinheiro(c.valorAno)} por ano · até {anoDe(fim)}</p>
      <p className="nota">Pede por ano: {pedeEmPalavras(c.pede) || 'nada além do nome'}. Falta neste ano: {pedeEmPalavras(f) || 'nada, está tudo entregue'}. Bônus por título, Copa ou medalha: {dinheiro(c.bonus)}. Exclusividade em {NOME_CATEGORIA57[c.cat]}.</p>
      {c.avisos > 0 && <p className="nome57__aviso" role="status">Aviso no contrato: um ano sem entregar. No segundo, o contrato acaba com multa de {dinheiro(Math.round(c.valorAno * 0.25 / 100) * 100)}.</p>}
      <div className="nome57__botoes">
        {f.publicacoes > 0 && temRedeSocial57(anoDe(vida.t)) && <BotaoAcao vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'publicar', id: c.id })}>Publicar<small className="mesa42__efeito">Estresse +1</small></BotaoAcao>}
        {f.aparicoes > 0 && !naEstrada70(vida) && <BotaoAcao vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'aparecer', id: c.id })}>Fazer uma aparição<small className="mesa42__efeito">Um dia de agenda; estresse +2</small></BotaoAcao>}
        <BotaoAcao vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'romper', id: c.id })}>Romper<small className="mesa42__efeito">Multa de {dinheiro(multaDeRomper57(vida, c))}</small></BotaoAcao>
      </div>
    </li>
  );
}

function CartaoDaOferta({ vida, agir, o }: { vida: Vida; agir: Agir; o: Oferta57 }) {
  return (
    <li className="nome57__oferta" data-oferta57={o.id}>
      <p><b>{nomeDaMarca57(o.marca)}</b> · {NOME_CATEGORIA57[o.cat]}{o.renovacao ? ' · renovação' : ''}</p>
      <p className="nota">{dinheiro(o.valorAno)} por ano, por {prazo(o.meses)}. Pede por ano: {pedeEmPalavras(o.pede)}. Exclusividade em {NOME_CATEGORIA57[o.cat]}. Cláusula de imagem: polêmica dá multa de 10% do ano; condenação ou doping rompem, com multa de 20%. Bônus por título, Copa ou medalha: {dinheiro(o.bonus)}. Dois anos sem entregar: fim do contrato e multa de 25%.</p>
      <div className="nome57__botoes">
        <BotaoAcao vida={vida} agir={agir} acao={P({ acao: 'assinar', id: o.id })}>Assinar</BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'recusar', id: o.id })}>Recusar</BotaoAcao>
      </div>
    </li>
  );
}

export function Nome57({ vida, agir }: { vida: Vida; agir: Agir }) {
  const n = nome57(vida), x = contratos57De(vida);
  const cena = cenaDoNome57(vida);
  const vivos = ativos57(vida);
  const ofertas = (x?.ofertas ?? []).filter(o => vida.t <= o.ate);
  const caso = casoAberto57(vida);
  return (
    <section className="nome57" data-nome57={n.camada} aria-label="O seu nome">
      <h4>O seu nome</h4>
      <div className="nome57__topo">
        <Mapa acesas={cena.acesas} />
        <div>
          <p className="nome57__camada" data-camada57={n.camada}><b>{nomeEmPalavras57(vida)}</b>{n.imagem ? ` · imagem ${n.imagem}` : ''}</p>
          <p className="nota">Reconhecimento: {n.valor} de 100.</p>
          {n.proxima && (
            <div data-proxima57={n.proxima.camada}>
              <p className="nota">Para ser {NOME_CAMADA57[n.proxima.camada]}:</p>
              <ul className="nome57__faltas">{n.proxima.faltas.map((f, k) => <li key={k}>{faltaDoNomeEmPalavras57(f)}{f.como ? <small> ({f.como})</small> : null}</li>)}</ul>
            </div>
          )}
        </div>
      </div>
      {n.indice >= 2 && <BotaoAcao vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'entrevista' })}>Dar uma entrevista<small className="mesa42__efeito">O nome sobe 2; conta como uma aparição em cada contrato; estresse +2. Uma por ano.</small></BotaoAcao>}
      {cena.manchete && <p className="nome57__banca" data-manchete57="1"><span aria-hidden="true">Na banca</span> {cena.manchete}</p>}
      {(x?.avisos ?? []).length > 0 && <ul className="nome57__viradas" aria-label="O que mudou nos contratos neste ano">{x!.avisos.map((a, k) => <li key={k}>{a}</li>)}</ul>}
      {vivos.length > 0 && (
        <div className="nome57__contratos">
          <h5>Contratos em vigor · {dinheiro(rendaDosContratos57(vida))} por mês</h5>
          <Camisa marcas={cena.marcas} />
          <ul>{vivos.map(c => <CartaoDoContrato key={c.id} vida={vida} agir={agir} c={c} />)}</ul>
        </div>
      )}
      {ofertas.length > 0 && <div className="nome57__ofertas"><h5>Marcas que procuraram você</h5><ul>{ofertas.map(o => <CartaoDaOferta key={o.id} vida={vida} agir={agir} o={o} />)}</ul></div>}
      {vivos.length === 0 && ofertas.length === 0 && <p className="nota" data-sem57="1">{n.indice >= 2 ? 'Nenhuma marca na mesa agora. As ofertas chegam na virada do ano, para quem tem nome pelo esporte ou pela arte.' : `Marca nenhuma procura quem ainda não é conhecido na cidade (reconhecimento: ${n.valor} de 28).`}</p>}
      {caso && (
        <div className="nome57__caso" data-caso57={caso.id}>
          <h5>{caso.titulo}</h5>
          <p>{caso.texto}</p>
          <div className="nome57__botoes">
            {caso.saidas.map(s => { const custo = custoDoCaso57(vida, caso.id, s.id); return <BotaoAcao key={s.id} vida={vida} agir={agir} acao={P({ acao: 'caso', saida: s.id })}>{s.r}<small className="mesa42__efeito">{s.e}{custo ? ` Custo: ${dinheiro(custo)}.` : ''}</small></BotaoAcao>; })}
          </div>
        </div>
      )}
      <p className="nota">{cap('a renda de patrocínio é a soma dos contratos em vigor: sem contrato, não há renda de imagem.')}</p>
    </section>
  );
}
