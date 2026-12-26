/**
 * VIDA 53 · Fase 6 — A OBRA, na tela: a escada própria de cada carreira artística, a obra em curso (cada etapa com as
 * escolhas, o custo e a chance ditos antes), as decisões do ofício (o concurso, a companhia, o estúdio, o corpo que pede
 * para parar) e o que ficou feito (com os direitos que ainda pagam).
 */
import { useState } from 'react';
import type { Vida } from '../../motor/tipos';
import { dinheiro } from '../../motor/texto';
import { BotaoAcao, Subnav } from '../comum';
import {
  ESCADA53, NOME_PERFIL53, PERFIL_DA_OC53, chanceDaEscolha53, custoDaEscolha53, escolhasDaEtapa53, especiais53, nomeDoDegrau53, obra53De, projetosQueCabem53, proximoDegrau53, tipoDoProjeto53
} from '../../motor/v53/arte/obra53';
import type { Obra53 } from '../../motor/v53/arte/tiposObra53';
import { Escada42, P42, type Agir } from '../v42/Comum42';
import { ParteArte71, abasDaArte71, type ParteDaArte71 } from '../v42/Arte42';
import '../v42/vida42.css';

type Parte = 'obra' | 'escada' | 'feitos' | ParteDaArte71;
const OP = (op: Record<string, unknown>) => P42({ o: 'obra53', ...op });
const RES: Record<string, string> = { sucesso: 'deu certo', morno: 'morno', fracasso: 'não aconteceu' };

function ObraEmCurso({ vida, agir, x }: { vida: Vida; agir: Agir; x: Obra53 }) {
  const p = x.projeto;
  if (!p) {
    const tipos = projetosQueCabem53(vida, x);
    return (
      <div>
        <p className="nota42">{x.fimDoCorpo ? 'O corpo pediu uma decisão antes de qualquer obra nova (veja abaixo).' : 'Nenhuma obra em curso. O que começar?'}</p>
        {!x.fimDoCorpo && (
          <div className="jogos42__escolhas">
            {tipos.map(t => (
              <BotaoAcao key={t.id} vida={vida} agir={agir} acao={OP({ acao: 'comecar', tipo: t.id })}>
                {t.nome}<small className="mesa42__efeito">{t.sobre} {t.etapas.length} etapas.</small>
              </BotaoAcao>
            ))}
          </div>
        )}
      </div>
    );
  }
  const t = tipoDoProjeto53(x, p.tipo)!;
  const etapa = t.etapas[p.etapa];
  return (
    <div>
      <p className="nota42"><b>"{p.titulo}"</b>{p.quem ? ` · ${p.quem}` : ''} — desde {p.inicio}. {x.etapasNoAno >= 3 ? 'Três etapas neste ano: a próxima fica para o ano que vem.' : `Neste ano ainda cabem ${3 - x.etapasNoAno} etapa(s).`}</p>
      <ol className="jogos42">
        {t.etapas.map((e, k) => (
          <li key={e.titulo} className={`jogos42__jogo${k === p.etapa ? ' jogos42__jogo--proximo' : ''}${k < p.etapa ? ' jogos42__jogo--feito' : ''}`}>
            <header><b>{k + 1}. {e.titulo}</b>{k < p.etapa && <span className="jogos42__tags"><em>feito</em></span>}</header>
            {k === p.etapa && (
              <>
                <p className="jogos42__contra">{etapa.texto(vida, x, p)}</p>
                <div className="jogos42__escolhas">
                  {escolhasDaEtapa53(vida, x).map(o => {
                    const custo = custoDaEscolha53(vida, x, o);
                    const chance = chanceDaEscolha53(vida, x, o);
                    return (
                      <BotaoAcao key={o.id} vida={vida} agir={agir} acao={OP({ acao: 'etapa', escolha: o.id })}>
                        {o.rotulo}
                        <small className="mesa42__efeito">{o.sobre}{custo > 0 ? ` Custa ${dinheiro(custo)}.` : custo < 0 ? (x.perfil === 'cinema' ? ` Verba para o filme: ${dinheiro(-custo)}.` : ` Entra ${dinheiro(-custo)}.`) : ''}{chance !== undefined ? ` Chance de dar: ${chance}%.` : ''}</small>
                      </BotaoAcao>
                    );
                  })}
                </div>
              </>
            )}
          </li>
        ))}
      </ol>
      {p.verba !== undefined && <p className="nota42">Na verba do filme: {dinheiro(p.verba)}. O que faltar sai da sua conta.</p>}
      {p.recusas > 0 && <p className="nota42">Recusas até aqui: {p.recusas}.</p>}
    </div>
  );
}

function Decisoes({ vida, agir, x }: { vida: Vida; agir: Agir; x: Obra53 }) {
  const es = especiais53(vida, x);
  if (!es.length) return null;
  return (
    <div>
      <h4>As decisões do ofício</h4>
      {x.fimDoCorpo && <p className="nota42">O médico disse para parar. Antes de qualquer obra nova, é preciso decidir.</p>}
      <div className="jogos42__escolhas">
        {es.map(s => (
          <BotaoAcao key={s.id} vida={vida} agir={agir} acao={OP({ acao: 'especial', id: s.id })}>
            {s.rotulo}<small className="mesa42__efeito">{s.sobre}{s.custo ? ` Custa ${dinheiro(s.custo)}.` : ''}</small>
          </BotaoAcao>
        ))}
      </div>
    </div>
  );
}

export function Obra53({ vida, agir }: { vida: Vida; agir: Agir }) {
  const [pedida, setParte] = useState<Parte>('obra');
  const oc = vida.trabalho.atual?.ocupacaoId;
  const x = oc && PERFIL_DA_OC53[oc] ? obra53De(vida) : undefined;
  if (!x) return null;
  const prox = proximoDegrau53(vida, x);
  const esc = ESCADA53[x.perfil];
  const ano = x.ano;
  const rendas = x.feitos.filter(f => f.renda && f.ate && f.ate >= ano);
  const daArte = abasDaArte71(vida);
  const itens: { id: Parte; rotulo: string; conta?: number }[] = [
    { id: 'obra', rotulo: x.projeto ? `A obra · ${x.projeto.titulo}` : 'A obra', conta: x.projeto ? 1 : undefined },
    ...daArte,
    { id: 'escada', rotulo: 'A escada' },
    { id: 'feitos', rotulo: 'O que ficou', conta: x.feitos.length || undefined }
  ];
  // A parte que deixou de existir (a mesa vazia, o projeto antigo terminado) volta para a obra.
  const parte = itens.some(i => i.id === pedida) ? pedida : 'obra';
  return (
    <section className="tec43" aria-labelledby="obra53-titulo">
      <h3 id="obra53-titulo" className="subtitulo">{NOME_PERFIL53[x.perfil]} · {nomeDoDegrau53(vida, x)}</h3>
      <p className="nota42">
        {x.perfil === 'danca' && (x.vinculo === 'companhia' ? 'Numa companhia: salário fixo, o repertório da casa. ' : 'Independente: os seus projetos, os editais, sem rede. ')}
        {x.perfil === 'danca' && (x.lesoes ?? 0) > 0 && `Lesões até aqui: ${x.lesoes}. `}
        {x.estudio ? `O estúdio próprio desde ${x.estudio}. ` : ''}
        {rendas.length ? `Direitos que ainda pagam: ${rendas.map(f => f.titulo).join(', ')}.` : ''}
      </p>
      <Subnav rotulo="Partes da obra" prefixo="obra53" itens={itens} atual={parte} aoMudar={setParte} />
      <div id="obra53-painel" role="tabpanel" aria-labelledby={`obra53-aba-${parte}`}>
        {parte === 'obra' && (<><ObraEmCurso vida={vida} agir={agir} x={x} /><Decisoes vida={vida} agir={agir} x={x} /></>)}
        {daArte.some(a => a.id === parte) && <ParteArte71 vida={vida} agir={agir} parte={parte as ParteDaArte71} />}
        {parte === 'escada' && (
          <Escada42
            degraus={esc.map((d, k) => ({ nome: d.nome(vida, x), feito: k <= x.degrau, ...(k === x.degrau + 1 && prox ? { falta: prox.falta } : {}) }))}
            regras={esc.map(d => ({ titulo: d.nome(vida, x), texto: d.sobre }))}
          />
        )}
        {parte === 'feitos' && (x.feitos.length
          ? <ol className="livro42__linhas">{[...x.feitos].reverse().map((f, k) => <li key={k}><span>{f.ano} · {f.titulo}</span><span>{RES[f.resultado]}{f.premio ? ` · ${f.premio}` : ''}</span></li>)}</ol>
          : <p className="vazio42">Nada terminado ainda. A primeira obra conta mais que todas as outras.</p>)}
      </div>
    </section>
  );
}
export default Obra53;
