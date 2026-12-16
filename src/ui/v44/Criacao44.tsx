/**
 * VIDA 44 · A CRIAÇÃO, na tela (manual, seção 9, modelo 8): as quatro idades (a de agora marcada), o jeito da criança
 * aparecendo (o que já se sabe e quando o resto aparece), os momentos do ano com a escolha (e o soltar: "é decisão
 * dele"), para onde a criação está levando em palavras (sem nota), o jeito da casa, os anos — e, aos 18, quem virou.
 */
import type { Pessoa, Vida } from '../../motor/tipos';
import { idadePessoa } from '../../motor/nucleo';
import { flex } from '../../motor/texto';
import { BotaoAcao } from '../comum';
import { MES42 } from '../../motor/v42/comum42';
import { cria44De, escolhasDoMarco44, estiloDaCasa44, idades44, introDoMarco44, JEITOS44, leituraDoRumo44, tracoDoJeito44 } from '../../motor/v44/criacao/criacao44';
import type { Cria44, Estilo44 } from '../../motor/v44/tipos44';
import { nomeDoMedo54, quarto54 } from '../../motor/v54/criacao/criacao54';
import { Quarto54, Regua54 } from '../v54/Quarto54';
import { Livro42View, P42, type Agir } from '../v42/Comum42';
import '../v42/vida42.css';
import './vida44.css';

const SOBRE_ESTILO: Record<Estilo44, string> = { firme: 'firmeza', acolher: 'colo', conversar: 'conversa', deixar: 'deixar com a criança', ausente: 'ninguém tocou no assunto' };

function Idades({ idade }: { idade: number }) {
  return (
    <ol className="cria44__idades" aria-label="As idades da criação">
      {idades44(idade).map(f => (
        <li key={f.fase} className={`cria44__idade${f.agora ? ' cria44__idade--agora' : ''}${f.feito ? ' cria44__idade--feita' : ''}`} aria-current={f.agora ? 'step' : undefined}>
          <b>{f.nome}</b><small>{f.faixa}</small>
        </li>
      ))}
    </ol>
  );
}

function Jeito({ vida, p, c, idade }: { vida: Vida; p: Pessoa; c: Cria44; idade: number }) {
  return (
    <ul className="cria44__jeito" aria-label={`O jeito de ${p.nome}`}>
      {JEITOS44.map(j => {
        const visto = c.jeito.some(x => x.id === j.id);
        if (!visto) return <li key={j.id} className="cria44__traco cria44__traco--oculto"><b>?</b><small>{idade < j.idade ? `aparece por volta dos ${j.idade} anos` : 'ainda não deu para saber'}</small></li>;
        const t = tracoDoJeito44(p, j);
        // VIDA 54: cinco graus, na régua entre os dois polos.
        return <li key={j.id} className="cria44__traco" aria-label={`${t.nome}: ${t.sobre}`}><b>{t.nome.charAt(0).toUpperCase() + t.nome.slice(1)}</b><Regua54 grau={t.grau} baixo={j.baixo} alto={j.alto} /><small>{t.sobre}</small></li>;
      })}
      {(() => {
        // VIDA 54: o que não é temperamento — o gosto, o medo, o talento.
        const q = quarto54(vida, p);
        const cult = q.talento?.cultivo ?? 0;
        return (
          <>
            <li className={`cria44__traco${q.gosto ? '' : ' cria44__traco--oculto'}`}><b>{q.gosto ? `Gosta d${q.gosto.nome}` : '?'}</b><small>{q.gosto ? 'O brinquedo de que não larga.' : 'o brinquedo preferido aparece por volta dos 2 anos'}</small></li>
            <li className={`cria44__traco${q.medo ? '' : ' cria44__traco--oculto'}`}><b>{q.medo ? `Medo de ${nomeDoMedo54(p, q.medo.m)}` : '?'}</b><small>{q.medo ? (q.medo.passou ? 'Já passou.' : 'Ainda está lá. Pode passar — com ajuda, ou com a idade.') : 'o primeiro medo aparece por volta dos 3 anos'}</small></li>
            <li className={`cria44__traco${q.talento ? '' : ' cria44__traco--oculto'}`}><b>{q.talento ? `Jeito para ${q.talento.t.nome}` : '?'}</b><small>{q.talento ? (cult >= 3 ? 'Cultivado: virou parte de quem é.' : cult >= 1 ? 'Sendo cultivado.' : cult < 0 ? 'Foi ficando de lado.' : 'Apareceu. Ninguém fez nada com isso ainda.') : idade < 5 ? 'um talento aparece entre os 5 e os 8 anos' : 'ainda não apareceu'}</small></li>
          </>
        );
      })()}
    </ul>
  );
}

function Rumo({ c, p }: { c: Cria44; p: Pessoa }) {
  const casa = estiloDaCasa44(c);
  return (
    <div className="cria44__rumo">
      <ul aria-label={`Para onde a criação de ${p.nome} está levando`}>
        {leituraDoRumo44(c.rumo, p).map(x => <li key={x.eixo} className={`cria44__leitura cria44__leitura--${x.tom}`}>{x.texto}</li>)}
      </ul>
      <p className="nota44">{casa ? <>Até aqui, a casa tem sido de <b>{SOBRE_ESTILO[casa]}</b>. </> : null}{c.pesou55 ? <>O que mais pesou até aqui foi aos {c.pesou55.idade}: {c.pesou55.titulo.charAt(0).toLowerCase() + c.pesou55.titulo.slice(1)}. </> : null}Não há nota: o mesmo jeito de responder cai diferente em cada criança. O resultado aparece aos 18.</p>
    </div>
  );
}

function Momentos({ vida, agir, p, c }: { vida: Vida; agir: Agir; p: Pessoa; c: Cria44 }) {
  if (!c.marcos.length) return <p className="nota44">Um ano sem nada de marcante para decidir — o que também é criar.</p>;
  return (
    <ol className="jogos42">
      {c.marcos.map(m => (
        <li key={m.id} className={`jogos42__jogo${!m.feito ? ' jogos42__jogo--proximo' : ' jogos42__jogo--feito'}`}>
          <header>
            <span className="jogos42__mes">{MES42[m.mes - 1]}</span>
            <b>{m.titulo}</b>
            <span className="jogos42__tags">{m.dele && <em>{flex(p.genero, 'é decisão dele', 'é decisão dela', 'é decisão delu')}</em>}</span>
          </header>
          <p className="jogos42__contra">{introDoMarco44(vida, p, m)}</p>
          {m.feito && <p className="jogos42__feito">{m.feito.texto}{m.feito.simulado && <small> (sem você decidir)</small>}{m.feito.efeito && <small className="cria55__efeito" data-efeito55>{m.feito.efeito}</small>}</p>}
          {!m.feito && (
            <div className="jogos42__escolhas">
              {m.dele && <p className="nota44">{p.nome} já decidiu. A sua escolha é como reagir.</p>}
              {escolhasDoMarco44(vida, p, m).map(e => (
                <BotaoAcao key={e.id} vida={vida} agir={agir} acao={P42({ o: 'criacao44', acao: 'marco', pessoa: p.id, id: m.id, escolha: e.id })}>
                  {e.rotulo}<small className="mesa42__efeito">{e.sobre}</small>
                </BotaoAcao>
              ))}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Criacao44({ vida, agir, pessoa }: { vida: Vida; agir: Agir; pessoa: string }) {
  const p = vida.pessoas[pessoa];
  const c = p ? cria44De(vida, p) : undefined;
  if (!p || !c) return null;
  const idade = idadePessoa(vida, p);
  return (
    <section className="cria44" aria-labelledby={`cria44-${p.id}`}>
      <h3 id={`cria44-${p.id}`} className="subtitulo">{c.quem ? `Quem ${p.nome} virou` : `A criação de ${p.nome} · ${idade} ${idade === 1 ? 'ano' : 'anos'}`}</h3>
      {c.quem ? (
        <div className="cria44__quem">
          <p>{c.quem.texto}</p>
          {c.quem.tracos.length > 0 && <ul className="cria44__rumo">{c.quem.tracos.map(t => <li key={t} className="cria44__leitura">{t}</li>)}</ul>}
          <p className="nota44">Agora a vida é {flex(p.genero, 'dele', 'dela', 'delu')}: o que vem daqui é laço, não criação.</p>
        </div>
      ) : (
        <>
          <Idades idade={idade} />
          <h4 className="cria44__sub">O jeito {flex(p.genero, 'dele', 'dela', 'delu')}, aparecendo</h4>
          <Quarto54 vida={vida} p={p} />
          <Jeito vida={vida} p={p} c={c} idade={idade} />
          <h4 className="cria44__sub">Este ano</h4>
          <Momentos vida={vida} agir={agir} p={p} c={c} />
          <h4 className="cria44__sub">Para onde vai</h4>
          <Rumo c={c} p={p} />
        </>
      )}
      {c.livro.length > 0 && (
        <details className="cria44__anos">
          <summary>Os anos de {p.nome}</summary>
          <Livro42View livro={c.livro} vazio="" />
        </details>
      )}
    </section>
  );
}
export default Criacao44;
