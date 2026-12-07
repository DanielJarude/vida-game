/**
 * VIDA 46 · A TRAVESSIA, na tela (manual, seção 9, modelo 9): onde se está na passagem (a entrada, o meio — o ano
 * tantos de tantos —, a saída), os momentos do ano com a escolha, o grupo daquela fase (a turma), para onde a fase está
 * levando (em palavras) e, na saída, o que se leva: quem você virou, os amigos, as memórias.
 */
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { MES42 } from '../../motor/v42/comum42';
import { dinheiro as fmt } from '../../motor/texto';
import { escolhasTrav44, introTrav44, leituraTrav44, palavraDaRelacao44 } from '../../motor/v44/travessia/travessia44';
import { fac44De, PAPEL_FAC44 } from '../../motor/v44/travessia/faculdade44';
import { PAPEL_VELHICE44, velhice44De } from '../../motor/v44/travessia/velhice44';
import type { Travessia44 } from '../../motor/v44/tipos44';
import { Livro42View, P42, type Agir } from '../v42/Comum42';
import '../v42/vida42.css';
import './vida44.css';

const dinheiro = (x: number) => fmt(x).replace(/ /g, ' ');

function Etapas({ t, total, nomes }: { t: Travessia44; total?: number; nomes: [string, string, string] }) {
  const n = t.momentos[0]?.n ?? t.livro[t.livro.length - 1]?.n ?? 1;
  const agora = t.saida || t.momentos.some(m => m.ritual === 'saida') ? 2 : n <= 1 && t.momentos.some(m => m.ritual === 'entrada') ? 0 : 1;
  const meio = total ? `${nomes[1]} · ${Math.min(n, total)}º de ${total} anos` : `${nomes[1]} · ${n}º ano`;
  return (
    <ol className="trav44__etapas" aria-label="Onde você está na travessia">
      {[nomes[0], meio, nomes[2]].map((x, k) => (
        <li key={k} className={`trav44__etapa${k === agora ? ' trav44__etapa--agora' : k < agora ? ' trav44__etapa--feita' : ''}`} aria-current={k === agora ? 'step' : undefined}>{x}</li>
      ))}
    </ol>
  );
}

export function TravessiaView44({ vida, agir, t, nomes, titulo, papel, grupo = 'A turma' }: { vida: Vida; agir: Agir; t: Travessia44; nomes: [string, string, string]; titulo: string; papel: (p: string, g: 'masculino' | 'feminino') => string; grupo?: string }) {
  const total = Number(t.sobre?.anos ?? 0) || undefined;
  const leitura = leituraTrav44(t);
  return (
    <section className="trav44" aria-labelledby={`trav44-${t.id}`}>
      <h3 id={`trav44-${t.id}`} className="subtitulo">{titulo}</h3>
      <Etapas t={t} total={total} nomes={nomes} />
      {t.leva && (
        <div className="trav44__leva">
          <b>O que você leva</b>
          <p>{t.leva.texto}</p>
          {t.leva.memorias.length > 0 && <ul>{t.leva.memorias.map((m, k) => <li key={k}>{m}</li>)}</ul>}
        </div>
      )}
      {t.momentos.length > 0 && (
        <>
          <h4 className="cria44__sub">{t.leva ? 'A despedida' : 'Este ano'}</h4>
          <ol className="jogos42">
            {t.momentos.map(m => (
              <li key={m.id} className={`jogos42__jogo${m.feito ? ' jogos42__jogo--feito' : ' jogos42__jogo--proximo'}`}>
                <header>
                  <span className="jogos42__mes">{MES42[m.mes - 1]}</span>
                  <b>{m.titulo}</b>
                  {m.ritual && <span className="jogos42__tags"><em>{m.ritual === 'entrada' ? 'a entrada' : 'a saída'}</em></span>}
                </header>
                <p className="jogos42__contra">{introTrav44(vida, t, m)}</p>
                {m.feito ? <p className="jogos42__feito">{m.feito.texto}{m.feito.simulado && <small> (sem você decidir)</small>}</p> : (
                  <div className="jogos42__escolhas">
                    {escolhasTrav44(vida, t, m).map(e => (
                      <BotaoAcao key={e.id} vida={vida} agir={agir} acao={P42({ o: 'trav44', acao: 'momento', trav: t.id, id: m.id, escolha: e.id })}>
                        {e.rotulo}<small className="mesa42__efeito">{e.sobre}{e.custo ? ` · ${dinheiro(e.custo)}` : ''}</small>
                      </BotaoAcao>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </>
      )}
      {!t.leva && !t.momentos.length && <p className="nota44">Um ano sem nada de marcante — o que também é parte da travessia.</p>}
      {t.grupo.length > 0 && (
        <>
          <h4 className="cria44__sub">{grupo}</h4>
          <ul className="trav44__grupo">
            {t.grupo.map(g => (
              <li key={g.id} className={`trav44__membro${g.saiu ? ' trav44__membro--foi' : ''}`}>
                <b>{g.nome}</b>
                <small>{papel(g.papel, g.genero)}</small>
                {g.saiu ? <span className="trav44__rel">se foi em {g.saiu}</span> : <span className={`trav44__rel trav44__rel--${g.relacao >= 60 ? 'bom' : g.relacao < 30 ? 'ruim' : 'meio'}`}>{palavraDaRelacao44(g.relacao, t.tipo)}</span>}
              </li>
            ))}
          </ul>
        </>
      )}
      {!t.leva && (
        <>
          <h4 className="cria44__sub">Para onde vai</h4>
          <ul className="cria44__rumo">{leitura.map(x => <li key={x.eixo} className={`cria44__leitura cria44__leitura--${x.tom}`}>{x.texto}</li>)}</ul>
          <p className="nota44">Sem nota: é o que a fase está fazendo de você. O que se leva aparece na saída.</p>
        </>
      )}
      {t.livro.length > 0 && (
        <details className="cria44__anos">
          <summary>Os anos, um a um</summary>
          <Livro42View livro={t.livro.map(l => ({ ano: l.ano, resumo: `${l.n}º ano`, linhas: l.linhas }))} vazio="" />
        </details>
      )}
    </section>
  );
}

/** A faculdade como travessia (na aba de Estudos, abaixo do curso). Some um ano depois da saída. */
export function Faculdade44({ vida, agir }: { vida: Vida; agir: Agir }) {
  const t = fac44De(vida);
  if (!t) return null;
  if (t.saida && t.saida.ano < Math.floor((vida.t + 6) / 12) - 1) return null;
  return <TravessiaView44 vida={vida} agir={agir} t={t} titulo={`${String(t.sobre?.nome ?? 'A faculdade')}, por dentro`} nomes={['A entrada', 'O meio', 'A saída']} papel={(p, g) => PAPEL_FAC44[p]?.(g) ?? p} />;
}

/** A velhice como travessia (em Eu, no Resumo): da aposentadoria (ou dos 65) à aceitação. */
export function Velhice44({ vida, agir }: { vida: Vida; agir: Agir }) {
  const t = velhice44De(vida);
  if (!t) return null;
  const inicio = Number(t.sobre?.aposentado) ? 'A aposentadoria' : 'Os 65';
  return <TravessiaView44 vida={vida} agir={agir} t={t} titulo="A velhice" nomes={[inicio, 'Os anos', 'A aceitação']} grupo="A roda" papel={(p, g) => PAPEL_VELHICE44[p]?.(g) ?? p} />;
}
export default Faculdade44;
