/**
 * VIDA 59 · o ano do motorista de ônibus na tela: O PAINEL DA LINHA (o itinerário com os pontos, o ônibus com a lotação
 * desenhada nas janelas, o relógio da escala), a escolha da linha e da escala com o efeito dito antes, e o livro dos anos.
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { dinheiro } from '../../motor/texto';
import { anoDe } from '../../motor/tempo';
import { ESCALAS59, LINHAS59, anosDeCasa59, dirigeOnibus59, extraDaEscala59, onibus59De, pontualidadeEsperada59, type Escala59, type Linha59 } from '../../motor/v59/onibus59';
import './v59.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'onibus59', ...op } } as unknown as Acao);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** O que o painel desenha, em dados (o teste confere isto). */
export function cenaDaLinha59(vida: Vida): { linha: Linha59; escala: Escala59; lotacao: number; escolhida: boolean } | undefined {
  if (!dirigeOnibus59(vida)) return undefined;
  const x = onibus59De(vida);
  const doAno = x && x.ano === anoDe(vida.t);
  const linha = (doAno && x.linha) || 'bairro', escala = (doAno && x.escala) || 'dia';
  return { linha, escala, lotacao: LINHAS59[linha].lotacao, escolhida: !!(doAno && (x.linha || x.escala)) };
}

function Painel({ vida }: { vida: Vida }) {
  const c = cenaDaLinha59(vida)!;
  const pontos = c.linha === 'bairro' ? 7 : c.linha === 'centro' ? 10 : 5;
  const cheias = Math.round(c.lotacao / 100 * 8);
  const legenda = `${cap(LINHAS59[c.linha].nome)}, ${ESCALAS59[c.escala].nome}: lotação por volta de ${c.lotacao}%${c.escolhida ? '' : ' (onde a garagem pôs você; dá para pedir outra)'}`;
  return (
    <figure className="onibus59__fig" data-linha59={c.linha} data-escala59={c.escala} data-lotacao59={c.lotacao}>
      <svg viewBox="0 0 360 96" role="img" aria-label={legenda}>
        <rect className={`onibus59__ceu onibus59__ceu--${c.escala}`} x="0" y="0" width="360" height="60" />
        {c.escala === 'noite' ? <circle className="onibus59__lua" cx="320" cy="18" r="8" /> : <circle className="onibus59__sol" cx="320" cy="18" r="9" />}
        <path className={`onibus59__itinerario onibus59__itinerario--${c.linha}`} d={c.linha === 'corredor' ? 'M12 78 L348 78' : c.linha === 'centro' ? 'M12 78 L90 78 L110 70 L250 70 L270 78 L348 78' : 'M12 78 Q90 62 170 78 T348 78'} />
        {Array.from({ length: pontos }, (_, k) => <circle key={k} className="onibus59__ponto" cx={12 + k * (336 / (pontos - 1))} cy="78" r="3" />)}
        <g transform="translate(120 66)">
          <rect className="onibus59__lataria" x="0" y="-26" width="96" height="26" rx="4" />
          {Array.from({ length: 8 }, (_, k) => <rect key={k} className={`onibus59__janela${k < cheias ? ' onibus59__janela--cheia' : ''}`} x={6 + k * 11} y="-21" width="8" height="9" rx="1" />)}
          <circle className="onibus59__roda" cx="16" cy="2" r="5" /><circle className="onibus59__roda" cx="78" cy="2" r="5" />
        </g>
      </svg>
      <figcaption>{legenda}.</figcaption>
    </figure>
  );
}

export function Onibus59({ vida, agir }: { vida: Vida; agir: Agir }) {
  if (!dirigeOnibus59(vida)) return null;
  const x = onibus59De(vida);
  const c = cenaDaLinha59(vida)!;
  const casa = anosDeCasa59(vida);
  return (
    <section className="onibus59" aria-labelledby="onibus59-titulo" data-onibus59>
      <h4 id="onibus59-titulo" className="estrada57__sub">O seu ano no ônibus</h4>
      <Painel vida={vida} />
      <p className="nota42">O ano fecha na virada: a lotação, quantas viagens saíram no horário e o que a escala pagou. Você tem {casa} {casa === 1 ? 'ano' : 'anos'} de casa.</p>
      <h5 className="estrada57__sub">A linha</h5>
      <div className="jogos42__escolhas">
        {(Object.keys(LINHAS59) as Linha59[]).map(id => {
          const l = LINHAS59[id];
          return <BotaoAcao key={id} vida={vida} agir={agir} variante={c.linha === id && c.escolhida ? 'principal' : 'discreto'} acao={P({ acao: 'linha', id })}>{cap(l.nome)}<small className="mesa42__efeito">{l.oQue} Lotação por volta de {l.lotacao}%; no horário, {pontualidadeEsperada59(vida, id, c.escala)}% das viagens; estresse +{l.estresse} no ano.</small></BotaoAcao>;
        })}
      </div>
      <h5 className="estrada57__sub">A escala</h5>
      <div className="jogos42__escolhas">
        {(Object.keys(ESCALAS59) as Escala59[]).map(id => {
          const e = ESCALAS59[id], extra = extraDaEscala59(vida, id);
          return <BotaoAcao key={id} vida={vida} agir={agir} variante={c.escala === id && c.escolhida ? 'principal' : 'discreto'} acao={P({ acao: 'escala', id })}>{cap(e.nome)}<small className="mesa42__efeito">{e.oQue} {extra ? `${dinheiro(extra)} a mais no fim do ano; ` : ''}estresse +{e.estresse}{e.saude ? `; saúde ${e.saude}` : ''}.</small></BotaoAcao>;
        })}
      </div>
      {!!x?.livro.length && (
        <details className="estrada57__livro">
          <summary>Os anos de linha</summary>
          <ul>{x.livro.slice().reverse().map(l => <li key={l.ano}>{l.ano}: {LINHAS59[l.linha].nome}, {ESCALAS59[l.escala].nome}{l.escolhido ? '' : ' (pela garagem)'} · {l.lotacao}% de lotação · {l.pontualidade}% no horário{l.extra ? ` · ${dinheiro(l.extra)} a mais` : ''}.</li>)}</ul>
        </details>
      )}
    </section>
  );
}
export default Onibus59;
