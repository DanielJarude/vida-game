/**
 * VIDA 56 · o sindicato na tela (manual, seção 9). A PORTA DA EMPRESA (a assembleia do tamanho da base; as faixas com a
 * pauta enquanto a campanha durar; os portões fechados e o piquete enquanto houver greve; a sede lacrada na intervenção),
 * a SEDE com as três alas (o tamanho de cada uma e a cor do apoio a você), a escada, a campanha salarial em etapas (cada
 * passo dizendo antes o que muda), os casos e o trabalho de base. Quem não é filiado, e pode ser, vê a porta de entrada.
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { anoDe } from '../../motor/tempo';
import { paisDaVida } from '../../motor/mundo/vida';
import {
  ETAPAS56, FRENTES56, NOME_ALA56, NOME_CATEGORIA56, ORDEM_SIND56, casoVisivelSind56, categoriaDe56, dirigente56, faltaParaSind56, forcaDasChapas56, nomeSind56,
  palavraBase56, palavraCaixaSind56, palavraPatrao56, passosDaCampanha56, pressao56, regimeSindical56, sind56De, type CargoSind56, type Sind56
} from '../../motor/v56/sindicato/sindicato56';
import { Escada56 } from './Reitoria56';
import './vida56.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const corApoio = (n: number) => (n >= 58 ? '#2e7d32' : n >= 42 ? '#c9a227' : '#b03a2e');

/** A porta da empresa: a assembleia (uma cabeça para cada ~2,5 pontos de gente), a pauta, a greve, a intervenção. */
export function Porta56({ gente, pauta, greve, lacrada, ano }: { gente: number; pauta?: string; greve: boolean; lacrada: boolean; ano: number }) {
  const n = Math.max(0, Math.min(40, Math.round(gente / 2.5)));
  const som = ano >= 1975;
  const rotulo = `A porta da empresa: ${lacrada ? 'a sede do sindicato está lacrada pela intervenção' : n === 0 ? 'ninguém na assembleia' : `${n >= 28 ? 'a rua cheia' : n >= 14 ? 'bastante gente' : 'pouca gente'} na assembleia`}${pauta ? `; a faixa da pauta: ${pauta}` : ''}${greve ? '; os portões fechados e o piquete' : ''}`;
  return (
    <figure className="v56-fig v56-fig--larga">
      <svg viewBox="0 0 360 150" role="img" aria-label={rotulo} data-gente56={n} data-greve56={greve ? 1 : 0} data-pauta56={pauta ? 1 : 0} data-lacrada56={lacrada ? 1 : 0}>
        <rect width="360" height="104" fill={ano < 1970 ? '#e6dfcf' : '#dfe7ec'} />
        <rect y="104" width="360" height="46" fill="#8f8f8f" />
        {/* a fábrica */}
        <path d="M20 104 V50 L50 62 V50 L80 62 V50 L110 62 V104 Z" fill="#9a8f84" stroke="#5d544b" />
        <rect x="118" y="30" width="12" height="74" fill="#7a6f66" />
        {!greve && <path d="M124 26 q8 -10 2 -18 q10 4 6 16" fill="#cfcfcf" opacity="0.8" />}
        <rect x="140" y="58" width="200" height="46" fill="#b8ada2" stroke="#5d544b" />
        {[150, 180, 210, 290, 318].map(x => <rect key={x} x={x} y="66" width="16" height="12" fill={greve ? '#555' : '#f6e7a1'} />)}
        {/* o portão */}
        <rect x="236" y="70" width="40" height="34" fill={greve ? '#3d3d3d' : '#e9e4dc'} stroke="#333" />
        {greve && [240, 248, 256, 264, 272].map(x => <path key={x} d={`M${x} 70 V104`} stroke="#888" strokeWidth="1.4" />)}
        {greve && <g><rect x="226" y="86" width="60" height="9" fill="#c62828" /><text x="256" y="93" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#fff">EM GREVE</text></g>}
        {pauta && <g><path d="M150 44 V58 M226 44 V58" stroke="#5d4b3c" strokeWidth="1.5" /><rect x="150" y="34" width="76" height="14" fill="#fff" stroke="#c62828" /><text x="188" y="44" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#c62828">{pauta}</text></g>}
        {/* o carro de som (ou o caixote) */}
        {!lacrada && (som
          ? <g><rect x="296" y="110" width="44" height="18" rx="3" fill="#d9d2c4" stroke="#444" /><circle cx="306" cy="130" r="5" fill="#222" /><circle cx="330" cy="130" r="5" fill="#222" /><path d="M300 110 l-6 -12 h14 l-2 12 Z M324 110 l-2 -12 h14 l-6 12 Z" fill="#666" /></g>
          : <g><rect x="306" y="120" width="18" height="12" fill="#8a6d4b" /><circle cx="315" cy="106" r="5" fill="#5d4b3c" /><rect x="311" y="111" width="8" height="10" fill="#444" /></g>)}
        {/* a assembleia */}
        {!lacrada && Array.from({ length: n }, (_, i) => {
          const linha = Math.floor(i / 10); const col = i % 10;
          const x = 34 + col * 25 + (linha % 2) * 10; const y = 116 + linha * 9;
          return <g key={i}><circle cx={x} cy={y} r="3.6" fill={['#5d4b3c', '#7a5a43', '#3d3d3d', '#8a6d4b'][i % 4]} /><rect x={x - 3.5} y={y + 3} width="7" height="6" rx="2" fill={['#1565c0', '#455a64', '#6d4c41', '#2e7d32', '#ad1457'][i % 5]} /></g>;
        })}
        {lacrada && <g><rect x="60" y="108" width="120" height="34" fill="#d8d0c2" stroke="#444" /><path d="M60 108 L180 142 M180 108 L60 142" stroke="#c62828" strokeWidth="3" /><text x="120" y="104" textAnchor="middle" fontSize="8" fill="#c62828" fontWeight="bold">SEDE LACRADA</text></g>}
      </svg>
      <figcaption>{rotulo}.</figcaption>
    </figure>
  );
}

/** A sede: as três alas, cada uma do seu tamanho, com a cor do apoio a você. */
export function Alas56({ x }: { x: Sind56 }) {
  const rotulo = `As alas do sindicato: ${x.alas.map(a => `${NOME_ALA56[a.id].toLowerCase()}, de ${a.lider}, ${a.tamanho}% da casa, ${a.apoio >= 58 ? 'com você' : a.apoio >= 42 ? 'em cima do muro' : 'contra você'}`).join('; ')}`;
  let x0 = 6;
  return (
    <figure className="v56-fig">
      <svg viewBox="0 0 240 96" role="img" aria-label={rotulo}>
        <rect width="240" height="96" fill="#f4efe6" />
        {x.alas.map(a => {
          const w = 228 * a.tamanho / 100; const xi = x0; x0 += w;
          return (
            <g key={a.id} data-ala56={a.id} data-tamanho56={a.tamanho} data-apoio56={corApoio(a.apoio)}>
              <rect x={xi + 1} y="18" width={Math.max(4, w - 2)} height="52" rx="3" fill={corApoio(a.apoio)} opacity="0.85" />
              {w > 40 && <text x={xi + w / 2} y="48" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#fff">{a.tamanho}%</text>}
              {w > 44 && <text x={xi + w / 2} y="84" textAnchor="middle" fontSize="7" fill="#333">{a.id === 'situacao' ? 'situação' : a.id === 'oposicao' ? 'oposição' : 'independentes'}</text>}
            </g>
          );
        })}
        <text x="120" y="11" textAnchor="middle" fontSize="7" fill="#555">A SEDE</text>
      </svg>
      <figcaption>{cap(rotulo)}.</figcaption>
    </figure>
  );
}

export function Sindicato56({ vida, agir }: { vida: Vida; agir: Agir }) {
  const ano = anoDe(vida.t);
  const regime = regimeSindical56(paisDaVida(vida), ano);
  const x = sind56De(vida);
  if (!x) {
    const c = categoriaDe56(vida);
    if (!c.categoria || regime.proibido) return null;
    return (
      <section className="v56 sind56" aria-label="O sindicato">
        <h3>O sindicato da categoria</h3>
        <p className="v56-nota">{NOME_CATEGORIA56[c.categoria]}. {regime.texto}</p>
        <div className="v56-acoes"><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'sindicato56', acao: 'filiar' })}>Filiar-se ao sindicato</BotaoAcao></div>
        <p className="v56-nota">De filiado, o caminho é delegado de base, diretoria e presidência. Quem dirige conduz a campanha salarial do ano, e o que ela conquista entra no salário.</p>
      </section>
    );
  }
  const i = ORDEM_SIND56.indexOf(x.cargo);
  const lacrada = x.intervencaoAte !== undefined && ano <= x.intervencaoAte;
  const camp = x.campanha?.ano === ano ? x.campanha : undefined;
  const casos = x.ano === ano ? x.casos.map(id => ({ id, c: casoVisivelSind56(vida, id) })).filter(c => c.c) : [];
  const passos = dirigente56(x) && !lacrada && camp?.etapa !== 'fim' ? passosDaCampanha56(vida, x) : [];
  const etapa = camp?.etapa ?? 'pauta';
  const chapas = forcaDasChapas56(x);
  const feitas = Object.values(x.feitas).filter(a => a === ano).length;
  const alvos: CargoSind56[] = (['delegado', 'diretor', 'presidente', 'federacao'] as CargoSind56[]).filter(a => (a === 'diretor' ? i < 2 : a === 'presidente' ? i >= 2 : ORDEM_SIND56.indexOf(a) > i));
  return (
    <section className="v56 sind56" aria-label="O sindicato por dentro">
      <h3>{cap(nomeSind56(vida, x.cargo))} · {x.nome}</h3>
      <ul className="v56-medidas">
        <li><b>A base:</b> {palavraBase56(x.base)}</li>
        <li><b>Filiados:</b> {x.filiados}% da categoria</li>
        <li><b>Caixa:</b> {palavraCaixaSind56(x.caixa)} ({String(x.caixa).replace('.', ',')} {x.caixa === 1 ? 'mês' : 'meses'} de despesa)</li>
        <li><b>Com a empresa ({x.patrao.nome}):</b> {palavraPatrao56(x.patrao.relacao)}</li>
        <li><b>Eleição do sindicato:</b> {x.eleicaoEm}{x.chapa ? ` (você está na chapa da ${x.chapa.ala === 'situacao' ? 'situação' : 'oposição'}${x.chapa.cabeca ? ', na cabeça' : ''})` : ''}</li>
        {x.estavelAte !== undefined && ano <= x.estavelAte && <li><b>Estabilidade:</b> a empresa não pode te demitir até {x.estavelAte}</li>}
      </ul>
      <p className="v56-nota">{regime.texto}</p>
      <div className="v56-desenhos">
        <Porta56 gente={lacrada ? 0 : camp && camp.presenca ? camp.presenca : x.base * 0.6} pauta={camp && camp.etapa !== 'fim' ? `+${String(camp.pedido)}% JÁ` : undefined} greve={camp?.etapa === 'greve'} lacrada={lacrada} ano={ano} />
        <Alas56 x={x} />
        <Escada56 nomes={ORDEM_SIND56.map(c => (c === 'federacao' ? 'federação' : nomeSind56(vida, c)))} atual={i} />
      </div>
      <p className="v56-nota">Se a eleição fosse hoje: {Math.round(chapas.situacao)}% para a situação ({x.alas[0].lider}), {Math.round(chapas.oposicao)}% para a oposição ({x.alas[1].lider}). Quem decide são os independentes ({x.alas[2].lider}).</p>

      {dirigente56(x) && !lacrada && (
        <>
          <h4>A campanha salarial de {ano}</h4>
          <ol className="v56-etapas" aria-label="As etapas da campanha">
            {ETAPAS56.map((e, k) => <li key={e.id} aria-current={e.id === etapa ? 'step' : undefined} data-feita={k < ETAPAS56.findIndex(y => y.id === etapa) ? 1 : undefined}>{e.nome}</li>)}
          </ol>
          {camp && camp.passos.length > 0 && <ul className="v56-livro">{camp.passos.map((p, k) => <li key={k}>{p}</li>)}</ul>}
          {camp?.etapa === 'mesa' || camp?.etapa === 'greve' ? <p className="v56-nota">Na mesa: a categoria pede {String(camp.pedido).replace('.', ',')} pontos acima da inflação; a empresa oferece {String(camp.oferta).replace('.', ',')}. Pressão do sindicato: {pressao56(x)} de 100 ({camp.presenca}% de presença na assembleia).</p> : null}
          {camp?.resultado && <p className="v56-nota"><b>O desfecho:</b> {cap(camp.resultado.texto)} {camp.resultado.reajuste !== 0 ? 'O reajuste já está no seu salário.' : ''}</p>}
          {passos.length > 0 && (
            <ul className="v56-lista">
              {passos.map(p => <li key={p.id}><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'sindicato56', acao: 'campanha', id: p.id })}>{p.nome}</BotaoAcao><small>{p.sobre}</small></li>)}
            </ul>
          )}
        </>
      )}

      {casos.length > 0 && <h4>O que chegou até você em {ano}</h4>}
      {casos.map(({ id, c }) => (
        <article key={id} className="v56-caso" data-caso56={id}>
          <h5>{c!.titulo}</h5>
          <p>{c!.texto}</p>
          <ul>{c!.opcoes.map(o => <li key={o.id}><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'sindicato56', acao: 'caso', id, escolha: o.id })}>{o.nome}</BotaoAcao><small>{o.sobre}</small></li>)}</ul>
        </article>
      ))}

      {!lacrada && (
        <>
          <h4>O trabalho de base ({feitas} de 3 frentes no ano)</h4>
          <ul className="v56-lista">
            {FRENTES56.filter(f => ORDEM_SIND56.indexOf(f.de) <= i).map(f => (
              <li key={f.id}><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'sindicato56', acao: 'frente', id: f.id })}>{f.nome}{x.feitas[f.id] === ano ? ' (feito)' : ''}</BotaoAcao><small>{f.sobre}</small></li>
            ))}
          </ul>
          <h4>A escada</h4>
          <ul className="v56-lista">
            {alvos.map(a => {
              const falta = faltaParaSind56(vida, x, a);
              if (a === 'diretor' || a === 'presidente') return (['situacao', 'oposicao'] as const).map(al => (
                <li key={a + al}>
                  <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'sindicato56', acao: 'subir', id: a, escolha: al })}>{a === 'presidente' ? 'Encabeçar' : 'Entrar n'}{a === 'presidente' ? ' ' : ''}a chapa da {al === 'situacao' ? 'situação' : 'oposição'}</BotaoAcao>
                  <small>{falta.length ? `Falta: ${falta.join('; ')}.` : `Pede o apoio de ${x.alas.find(y => y.id === al)!.lider} (${a === 'presidente' ? 'firme' : 'ao menos morno'}). A eleição é no fim de ${x.eleicaoEm}.`}</small>
                </li>
              ));
              return (
                <li key={a}>
                  <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'sindicato56', acao: 'subir', id: a })}>{a === 'delegado' ? 'Ser delegado de base do setor' : 'Aceitar a cadeira na federação'}</BotaoAcao>
                  <small>{falta.length ? `Falta: ${falta.join('; ')}.` : a === 'delegado' ? 'Os colegas do setor escolhem, de mão levantada.' : 'A sua voz passa a pesar nas mesas do estado.'}</small>
                </li>
              );
            })}
            <li><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'sindicato56', acao: 'sair' })}>Deixar o sindicato</BotaoAcao><small>A filiação acaba{dirigente56(x) ? ', e o cargo e a estabilidade também' : ''}.</small></li>
          </ul>
        </>
      )}
      {x.historico.length > 0 && <p className="v56-nota">As campanhas: {x.historico.slice(-6).map(h => `${h.ano}, ${String(h.reajuste).replace('.', ',')} (${h.como === 'acordo' ? 'acordo' : h.como === 'dissidio' ? 'tribunal' : h.como === 'repressao' ? 'repressão' : h.como === 'prazo' ? 'sem campanha' : 'derrota'})`).join('; ')}.</p>}
      {x.livro.length > 0 && (
        <details className="v56-livro"><summary>O que passou pelo sindicato</summary><ul>{x.livro.slice(0, 14).map((l, k) => <li key={k}><b>{l.ano}</b> · {l.texto}</li>)}</ul></details>
      )}
    </section>
  );
}
