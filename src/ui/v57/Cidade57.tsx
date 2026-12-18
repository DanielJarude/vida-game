/**
 * VIDA 57 · fase 15: a cidade que muda, na tela. A SUA RUA desenhada: os seus imóveis (com a seta do que o bairro fez
 * ao valor), o que você fez na cidade (a loja, a sede, a promessa entregue; o que fechou fica em contorno tracejado),
 * o motivo de cada imóvel valer o que vale, o que a cidade lembra e o que mudou na volta.
 */
import type { Imovel, Vida } from '../../motor/tipos';
import { municipio } from '../../motor/dados/lugares';
import { marcaEmPalavras57, marcasDaCidade57, memoriaDaCidade57, porqueDoValor57, timeDaCidade57 } from '../../motor/v57/cidade/cidade57';
import './cidade57.css';

const imoveisAqui = (vida: Vida): Imovel[] => vida.financas.bens.filter((b): b is Imovel => b.tipo === 'imovel' && b.municipioId === vida.moradia.municipioId && !(b as Imovel & { rural?: unknown }).rural);

/** O que a rua desenhada mostra, em dados (o teste confere isto). */
export function cenaDaCidade57(vida: Vida): { cidade: string; casas: { id: string; saldo: number; fatos: string[] }[]; marcas: { id: string; tipo: string; fechada: boolean }[]; memoria: number; volta?: number; time?: string } {
  const aqui = vida.moradia.municipioId;
  const eventos = vida.cidade57?.bairro ?? [];
  const casas = imoveisAqui(vida).map(b => { const es = eventos.filter(e => e.bemId === b.id); return { id: b.id, saldo: Math.round(es.reduce((s, e) => s + e.pct, 0) * 100), fatos: es.map(e => e.fato) }; });
  const volta = vida.cidade57?.volta;
  const time = timeDaCidade57(aqui);
  return {
    cidade: municipio(aqui).nome, casas,
    marcas: marcasDaCidade57(vida).map(m => ({ id: m.id, tipo: m.tipo, fechada: m.ate !== undefined })),
    memoria: memoriaDaCidade57(vida).length,
    ...(volta && volta.municipioId === aqui ? { volta: volta.fora } : {}), ...(time ? { time: time.nome } : {})
  };
}

export function Cidade57({ vida }: { vida: Vida }) {
  const cena = cenaDaCidade57(vida);
  const casas = imoveisAqui(vida);
  const marcas = marcasDaCidade57(vida);
  const memoria = memoriaDaCidade57(vida);
  const volta = vida.cidade57?.volta && vida.cidade57.volta.municipioId === vida.moradia.municipioId ? vida.cidade57.volta : undefined;
  if (!casas.length && !marcas.length && !memoria.length && !volta) return null;
  const pecas = [...cena.casas.map(c => ({ k: 'casa' as const, ...c })), ...cena.marcas.map(m => ({ k: 'marca' as const, ...m }))].slice(0, 7);
  const larg = 300 / Math.max(4, pecas.length);
  return (
    <section className="cid57" aria-label={`A sua ${cena.cidade}`} data-cidade57={vida.moradia.municipioId}>
      <h4>O que é seu em {cena.cidade}</h4>
      {pecas.length > 0 && (
        <svg className="cid57__rua" viewBox="0 0 300 92" role="img" aria-label={`A sua rua: ${cena.casas.length} ${cena.casas.length === 1 ? 'imóvel' : 'imóveis'} e ${cena.marcas.length} ${cena.marcas.length === 1 ? 'marca sua' : 'marcas suas'} na cidade`}>
          <line x1="0" y1="78" x2="300" y2="78" className="cid57__chao" />
          {pecas.map((p, k) => {
            const x = k * larg + larg / 2;
            if (p.k === 'casa') return (
              <g key={p.id} data-casa57={p.id} data-saldo57={p.saldo}>
                <path d={`M${x - 14} 78 V52 L${x} 38 L${x + 14} 52 V78 Z`} className="cid57__casa" />
                <rect x={x - 3} y={64} width={6} height={14} className="cid57__porta" />
                {p.saldo !== 0 && <path d={p.saldo > 0 ? `M${x} 30 V12 M${x - 5} 18 L${x} 12 L${x + 5} 18` : `M${x} 12 V30 M${x - 5} 24 L${x} 30 L${x + 5} 24`} className={`cid57__seta cid57__seta--${p.saldo > 0 ? 'sobe' : 'desce'}`} />}
                <text x={x} y={90} textAnchor="middle" className="cid57__rotulo">{p.saldo === 0 ? 'seu' : `${p.saldo > 0 ? '+' : '−'}${Math.abs(p.saldo)}%`}</text>
              </g>
            );
            return (
              <g key={p.id} data-marca57={p.tipo} data-fechada57={p.fechada ? '1' : '0'}>
                {p.tipo === 'promessa'
                  ? <path d={`M${x - 12} 78 V60 H${x + 12} V78 M${x - 15} 60 L${x} 48 L${x + 15} 60`} className="cid57__obra" />
                  : <rect x={x - 13} y={p.tipo === 'empresa' ? 34 : 50} width={26} height={p.tipo === 'empresa' ? 44 : 28} className={`cid57__predio${p.fechada ? ' cid57__predio--fechado' : ''}`} />}
                {p.tipo === 'loja' && <rect x={x - 13} y={46} width={26} height={5} className={`cid57__toldo${p.fechada ? ' cid57__toldo--fechado' : ''}`} />}
                <text x={x} y={90} textAnchor="middle" className="cid57__rotulo">{p.tipo === 'loja' ? 'negócio' : p.tipo === 'empresa' ? 'sede' : 'obra'}</text>
              </g>
            );
          })}
        </svg>
      )}
      {casas.map(b => (
        <div key={b.id} className="cid57__porque" data-porque57={b.id}>
          <h5>Por que {b.nome} vale o que vale</h5>
          <ul>{porqueDoValor57(vida, b).map((l, k) => <li key={k}>{l}</li>)}</ul>
        </div>
      ))}
      {marcas.length > 0 && <div><h5>O que você fez aqui</h5><ul className="cid57__lista">{marcas.map(m => <li key={m.id}>{marcaEmPalavras57(m)}</li>)}</ul></div>}
      {memoria.length > 0 && <div><h5>A cidade lembra</h5><ul className="cid57__lista">{memoria.map(m => <li key={m.chave}>{m.texto}</li>)}</ul></div>}
      {volta && <div className="cid57__volta" data-volta57={volta.fora}><h5>A volta, depois de {volta.fora} anos ({volta.ano})</h5><ul className="cid57__lista">{volta.mudou.map((t, k) => <li key={k}>{t.charAt(0).toUpperCase() + t.slice(1)}.</li>)}</ul></div>}
      {(vida.cidade57?.bairro ?? []).length === 0 && casas.length > 0 && <p className="nota">O bairro muda com os anos (asfalto, metrô, shopping, violência, enchente), e o valor do imóvel acompanha. Quando mudar, o motivo aparece aqui.</p>}
    </section>
  );
}
