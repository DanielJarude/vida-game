/**
 * VIDA 43 · A CAMPANHA VIVIDA, na tela: as cinco datas (a linha da campanha; a próxima com as escolhas), a pesquisa
 * andando, a equipe com nome, as regras da época, a mesa e as campanhas de antes.
 */
import { useState } from 'react';
import type { CargoEletivo, Vida } from '../../motor/tipos';
import { BotaoAcao, Subnav } from '../comum';
import { MES42 } from '../../motor/v42/comum42';
import { nomeCargo } from '../../motor/sistemas/politica';
import { naEstrada70 } from '../../motor/sistemas/estrada70';
import { oPartido } from '../../motor/dados/partidos';
import { paisDaVida } from '../../motor/mundo/vida';
import { explicacaoDaPesquisa55, escolhasDaData43, pol43De, regrasDaCampanha43, rotuloDaPesquisa43 } from '../../motor/v43/politica/campanha43';
import type { Pol43 } from '../../motor/v43/tipos43';
import { Escada42, Grupo42, LinhaDoAno42, Livro42View, P42, type Agir } from '../v42/Comum42';
import { Mesa43, Pesquisa43 } from './Comum43';

type Parte = 'campanha' | 'equipe' | 'regras' | 'mesa' | 'livro';

function Datas({ vida, agir, x }: { vida: Vida; agir: Agir; x: Pol43 }) {
  const prox = x.datas.find(d => !d.feito);
  const pontos = x.datas.map((d, k) => ({ id: d.id, mes: d.mes + (k === 3 ? 0.5 : 0), titulo: d.titulo, peso: d.peso, feito: !!d.feito, bom: (d.feito?.nota ?? 0) >= 1.5, ruim: (d.feito?.nota ?? 0) <= -0.5, simulado: d.feito?.simulado, proximo: d === prox, rotulo: d.feito ? `${d.feito.pesquisa}%` : d.peso === 3 ? '★' : '' }));
  return (
    <div>
      <Pesquisa43 pontos={x.pesquisas} rotulo={`A pesquisa (${rotuloDaPesquisa43(vida, x)}), data a data`} />
      <p className="nota42" data-explica55>{explicacaoDaPesquisa55(vida, x)}</p>
      <LinhaDoAno42 pontos={pontos} rotulo={`As cinco datas da campanha de ${x.ano}`} />
      <p className="nota42">O adversário principal: <b>{x.adversario}</b>{x.partidoAdv ? `, ${oPartido(x.partidoAdv)}` : ''}. O que as datas somam entra na nota da campanha — até um teto: a trajetória ainda pesa mais. Até aqui: <b>{x.somado >= 0 ? '+' : ''}{x.somado.toFixed(1)}</b>.</p>
      <ol className="jogos42">
        {x.datas.map(d => (
          <li key={d.id} className={`jogos42__jogo${d === prox ? ' jogos42__jogo--proximo' : ''}${d.feito ? ' jogos42__jogo--feito' : ''}`}>
            <header>
              <span className="jogos42__mes">{MES42[d.mes - 1]}</span>
              <b>{d.titulo}</b>
              <span className="jogos42__tags">{d.peso === 3 && <em>decisiva</em>}</span>
            </header>
            {d.feito && <p className="jogos42__feito"><span className="jogos42__nota">pesquisa depois: {d.feito.pesquisa}%</span>{d.feito.simulado && <small> (sem você decidir)</small>}<br />{d.feito.texto}</p>}
            {d === prox && (
              <div className="jogos42__escolhas">
                {escolhasDaData43(vida, x, d).map(o => (
                  <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P42({ o: 'campanha43', acao: 'data', id: d.id, escolha: o.id })}>
                    {o.rotulo}<small className="mesa42__efeito">{o.sobre}</small>
                  </BotaoAcao>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Equipe({ vida, agir, x }: { vida: Vida; agir: Agir; x: Pol43 }) {
  return (
    <div>
      <Grupo42 grupo={x.equipe} acao={p => <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P42({ o: 'campanha43', acao: 'equipe', equipe: 'aproximar', alvo: p.id })}>Jantar fora do comitê</BotaoAcao>} />
      <p className="nota42">Quanto mais a equipe confia em você, mais rende o que ela prepara: o debate ensaiado com o marqueteiro, as contas com a tesoureira, o vídeo com a assessoria.</p>
      <div className="esp42__linha">
        <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'campanha43', acao: 'equipe', equipe: 'contas' })}>Revisar as contas com a tesoureira<small className="mesa42__efeito">Prestação de contas em dia: menos desgaste.</small></BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'campanha43', acao: 'equipe', equipe: 'trocar_mkt' })}>Trocar o marqueteiro<small className="mesa42__efeito">Mais caro, mais conhecido; só antes da reta final.</small></BotaoAcao>
      </div>
    </div>
  );
}

export function Campanha43({ vida, agir }: { vida: Vida; agir: Agir }) {
  const [parte, setParte] = useState<Parte>('campanha');
  const longe = naEstrada70(vida); // VIDA 71: a campanha pede rua
  const x = pol43De(vida);
  const passada = vida.c43?.pol;
  if ((!x || longe) && !passada?.livro.length) return null;
  if (!x || longe) {
    return (
      <section className="camp43" aria-labelledby="camp43-titulo">
        <h3 id="camp43-titulo" className="subtitulo">As campanhas de antes</h3>
        <Livro42View livro={passada!.livro} vazio="" />
      </section>
    );
  }
  const abertos = (vida.c43?.mesa ?? []).filter(s => s.area === 'politica').length;
  const itens: { id: Parte; rotulo: string; conta?: number }[] = [
    { id: 'campanha', rotulo: 'As datas', conta: x.datas.filter(d => !d.feito).length },
    { id: 'equipe', rotulo: 'A equipe' },
    { id: 'regras', rotulo: 'As regras da época' },
    { id: 'mesa', rotulo: 'A mesa', conta: abertos },
    { id: 'livro', rotulo: 'As campanhas' }
  ];
  return (
    <section className="camp43" aria-labelledby="camp43-titulo">
      <h3 id="camp43-titulo" className="subtitulo">A campanha · {nomeCargo(vida, x.cargo as CargoEletivo)}, {x.ano}</h3>
      <Subnav rotulo="Partes da campanha" prefixo="camp43" itens={itens} atual={parte} aoMudar={setParte} />
      <div id="camp43-painel" role="tabpanel" aria-labelledby={`camp43-aba-${parte}`}>
        {parte === 'campanha' && <Datas vida={vida} agir={agir} x={x} />}
        {parte === 'equipe' && <Equipe vida={vida} agir={agir} x={x} />}
        {parte === 'regras' && <Escada42 degraus={[]} regras={regrasDaCampanha43(x.ano, paisDaVida(vida))} />}
        {parte === 'mesa' && <Mesa43 vida={vida} agir={agir} area="politica" />}
        {parte === 'livro' && <Livro42View livro={x.livro} vazio="O livro das campanhas começa quando esta for apurada." />}
      </div>
    </section>
  );
}
export default Campanha43;
