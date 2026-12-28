/**
 * VIDA 43 · O ANO DA EMPRESA, na tela: os cinco marcos (a linha do ano; o próximo com a decisão e o que ela mexe), a
 * gente com nome (o braço direito, o contador, o fornecedor, o gerente do banco), a escada (do MEI à grande empresa) e
 * as regras da época, a mesa daquela empresa e os anos.
 */
import { Fachada57 } from '../v57/Fachada57';
import { useState } from 'react';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao, Subnav } from '../comum';
import { MES42 } from '../../motor/v42/comum42';
import { paisDaVida } from '../../motor/mundo/vida';
import { alvo43, bracoDireito43, emp43De, escadaDaEmpresa43, escolhasDoMarco43, introDoMarco43, regrasDaEmpresa43 } from '../../motor/v43/empresa/empresa43';
import type { Emp43 } from '../../motor/v43/tipos43';
import type { Pessoa42 } from '../../motor/v42/tipos42';
import { Escada42, Grupo42, LinhaDoAno42, Livro42View, P42, type Agir } from '../v42/Comum42';
import { Mesa43 } from './Comum43';
import { ctx74, temEco74, tipoDe74 } from '../../motor/v74/empresa/eco74';
import { useEco74 } from '../v74/carregar74';
import { Dentro74, Gente74, Hoje74, pedem74, type Parte74 } from '../v74/Empresa74';

type Parte = 'ano' | 'gente' | 'escada' | 'mesa' | 'livro';

function Ano({ vida, agir, x }: { vida: Vida; agir: Agir; x: Emp43 }) {
  const a = alvo43(vida, x.chave)!;
  const prox = x.marcos.find(m => !m.feito);
  const pontos = x.marcos.map(m => ({ id: m.id, mes: m.mes, titulo: m.titulo, peso: m.peso, proximo: m === prox, feito: !!m.feito, simulado: m.feito?.simulado, rotulo: m.feito ? '✓' : m.peso === 3 ? '★' : '' }));
  return (
    <div>
      <LinhaDoAno42 pontos={pontos} rotulo={`Os cinco marcos de ${x.ano} em ${x.nome}`} />
      <p className="nota42">Cada decisão mexe na hora no que o negócio já tem — o movimento, a reputação, o caixa — e a conta do fim do ano sente. O que ficar sem decisão se resolve pelo caminho mais comum.</p>
      <ol className="jogos42">
        {x.marcos.map(m => (
          <li key={m.id} className={`jogos42__jogo${m === prox ? ' jogos42__jogo--proximo' : ''}${m.feito ? ' jogos42__jogo--feito' : ''}`}>
            <header>
              <span className="jogos42__mes">{MES42[m.mes - 1]}</span>
              <b>{m.titulo}</b>
              <span className="jogos42__tags">{m.peso === 3 && <em>o mês do ano</em>}</span>
            </header>
            {(m === prox || m.feito) && <p className="jogos42__contra">{introDoMarco43(vida, a, x, m)}</p>}
            {m.feito && <p className="jogos42__feito">{m.feito.texto}{m.feito.simulado && <small> (sem você decidir)</small>}{m.feito.efeito && <small className="marco43__efeito">{m.feito.efeito}</small>}</p>}
            {m === prox && (
              <div className="jogos42__escolhas">
                {escolhasDoMarco43(m).map(o => (
                  <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P42({ o: 'empresa43', chave: x.chave, acao: 'marco', id: m.id, escolha: o.id })}>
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

function Gente({ vida, agir, x }: { vida: Vida; agir: Agir; x: Emp43 }) {
  const a = alvo43(vida, x.chave)!;
  const b = bracoDireito43(vida, a, x);
  const lista: Pessoa42[] = [
    ...(b?.real ? [{ id: b.id, nome: b.nome, papel: 'o braço direito (da equipe)', relacao: Math.round(vida.vinculos[b.real]?.proximidade ?? 50), desde: 0 }] : []),
    ...x.gente
  ];
  return (
    <div>
      <Grupo42 grupo={lista} acao={p => <BotaoAcao vida={vida} agir={agir} ocultarBloqueado variante="discreto" acao={P42({ o: 'empresa43', chave: x.chave, acao: 'gente', gente: 'aproximar', alvo: p.id })}>Um café</BotaoAcao>} />
      <div className="esp42__linha">
        <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'empresa43', chave: x.chave, acao: 'gente', gente: 'renegociar' })}>Renegociar com o fornecedor<small className="mesa42__efeito">Com a relação boa, sai desconto; com ela ruim, ressentimento.</small></BotaoAcao>
        <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'empresa43', chave: x.chave, acao: 'gente', gente: 'trocar_contador' })}>Trocar de contador<small className="mesa42__efeito">Um contador novo, que você ainda não conhece.</small></BotaoAcao>
      </div>
    </div>
  );
}

/** VIDA 74: a empresa com o ecossistema próprio do seu tipo. */
function Empresa74({ vida, agir, chave, tipo }: { vida: Vida; agir: Agir; chave: string; tipo: string }) {
  const pronto = useEco74(tipo), [parte, setParte] = useState<Parte74 | 'escada' | 'livro'>('hoje');
  const c = pronto ? ctx74(vida, chave) : undefined, x = c && emp43De(vida, chave);
  if (!c || !x) return <p className="carregando" role="status">Carregando…</p>;
  const pre = `emp74-${chave.replace(/[^a-z0-9]/gi, '')}`;
  const itens: { id: typeof parte; rotulo: string; conta?: number }[] = [
    { id: 'hoje', rotulo: 'Hoje', conta: pedem74(c) }, { id: 'dentro', rotulo: 'Os lugares' }, { id: 'gente', rotulo: 'A equipe' }, { id: 'escada', rotulo: 'O tamanho' }, { id: 'livro', rotulo: 'Os anos' }
  ];
  return (
    <section className="emp43" aria-labelledby={`${pre}-titulo`}>
      <h3 id={`${pre}-titulo`} className="subtitulo">{x.nome}</h3>
      <Subnav rotulo={`Partes de ${x.nome}`} prefixo={pre} itens={itens} atual={parte} aoMudar={setParte} />
      <div id={`${pre}-painel`} role="tabpanel" aria-labelledby={`${pre}-aba-${parte}`}>
        {parte === 'hoje' && <Hoje74 vida={vida} agir={agir} c={c} />}
        {parte === 'dentro' && <Dentro74 vida={vida} agir={agir} c={c} />}
        {parte === 'gente' && <Gente74 vida={vida} agir={agir} c={c} />}
        {parte === 'escada' && <Escada42 degraus={escadaDaEmpresa43(vida, c.a, x.ano)} regras={regrasDaEmpresa43(x.ano, paisDaVida(vida))} />}
        {parte === 'livro' && <Livro42View livro={x.livro} vazio="Os anos começam a contar quando o primeiro fechar." />}
      </div>
    </section>
  );
}

export function Empresa43({ vida, agir, chave }: { vida: Vida; agir: Agir; chave: string }) {
  const a = alvo43(vida, chave);
  return a && temEco74(a) ? <Empresa74 key={chave} vida={vida} agir={agir} chave={chave} tipo={tipoDe74(a)} /> : <EmpresaAntes43 vida={vida} agir={agir} chave={chave} />;
}
function EmpresaAntes43({ vida, agir, chave }: { vida: Vida; agir: Agir; chave: string }) {
  const [parte, setParte] = useState<Parte>('ano');
  const a = alvo43(vida, chave);
  const x = a ? emp43De(vida, chave) : undefined;
  if (!a || !x) return null;
  const abertos = (vida.c43?.mesa ?? []).filter(s => s.area === 'dono' && s.dados?.chave === chave).length;
  const itens: { id: Parte; rotulo: string; conta?: number }[] = [
    { id: 'ano', rotulo: `O ano de ${x.ano}`, conta: x.marcos.filter(m => !m.feito).length },
    { id: 'gente', rotulo: 'A gente' },
    { id: 'escada', rotulo: 'O tamanho e a época' },
    { id: 'mesa', rotulo: 'A mesa', conta: abertos },
    { id: 'livro', rotulo: 'Os anos' }
  ];
  const pre = `emp43-${chave.replace(/[^a-z0-9]/gi, '')}`;
  return (
    <section className="emp43" aria-labelledby={`${pre}-titulo`}>
      <h3 id={`${pre}-titulo`} className="subtitulo">O ano da empresa · {x.nome}</h3>
      {/* VIDA 57 · fase 5: a fachada (o porte, a equipe, o assunto à espera, o aperto). */}
      <Fachada57 vida={vida} alvo={a} abertos={abertos} />
      <Subnav rotulo={`Partes do ano de ${x.nome}`} prefixo={pre} itens={itens} atual={parte} aoMudar={setParte} />
      <div id={`${pre}-painel`} role="tabpanel" aria-labelledby={`${pre}-aba-${parte}`}>
        {parte === 'ano' && <Ano vida={vida} agir={agir} x={x} />}
        {parte === 'gente' && <Gente vida={vida} agir={agir} x={x} />}
        {parte === 'escada' && <Escada42 degraus={escadaDaEmpresa43(vida, a, x.ano)} regras={regrasDaEmpresa43(x.ano, paisDaVida(vida))} />}
        {parte === 'mesa' && <Mesa43 vida={vida} agir={agir} area="dono" chave={chave} />}
        {parte === 'livro' && <Livro42View livro={x.livro} vazio="Os anos começam a contar quando o primeiro fechar." />}
      </div>
    </section>
  );
}
export default Empresa43;
