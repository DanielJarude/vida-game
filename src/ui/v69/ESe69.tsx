/** VIDA 69 · E SE? Na tela final: escolher um momento marcante, decidir diferente e ver a outra vida ao lado da real. */
import { useEffect, useRef, useState } from 'react';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { anoDaOutraVida69, guiaDe69, ramificar69, resumo69, soDeUmLado69, type Momento69, type Passo69, type Resumo69 } from '../../motor/v69/eSe69';
import { lerMomentos69 } from '../persistencia/momentos69';
import { dinheiroCurto } from '../apresentar';
import './v69.css';

interface Pronta { m: Momento69; opcao: string; vida: Vida; r: Resumo69 }
const lista = (xs: string[]) => xs.join(', ').replace(/, ([^,]*)$/, ' e $1');

export function ESe69({ vida }: { vida: Vida }) {
  const [dados, setDados] = useState<{ momentos: Momento69[]; diario: Passo69[] } | null>(null);
  const [aberto, setAberto] = useState<Momento69 | null>(null);
  const [todos, setTodos] = useState(false);
  const [correndo, setCorrendo] = useState<{ de: number; em: number; opcao: string } | null>(null);
  const [pronta, setPronta] = useState<Pronta | null>(null);
  const [erro, setErro] = useState('');
  const parar = useRef(false);
  const cabeca = useRef<HTMLHeadingElement>(null);
  useEffect(() => { let vivo = true; void lerMomentos69(vida).then(d => { if (vivo) setDados(d); }); return () => { vivo = false; parar.current = true; }; }, [vida]);
  useEffect(() => { if (pronta) cabeca.current?.focus(); }, [pronta]);
  if (!dados) return null;
  // A vida que veio de antes da 69 (ou de um arquivo) não tem momentos guardados.
  if (!dados.momentos.length) return (
    <section className="ese69" aria-labelledby="ese69-t"><h2 id="ese69-t">E se?</h2><p className="nota">Esta vida não tem momentos guardados. A partir de agora, cada decisão importante fica guardada para você poder voltar a ela no fim.</p></section>
  );

  const viver = (m: Momento69, opcao: string) => {
    const comeco = ramificar69(m, opcao);
    if (!comeco) { setErro('Essa escolha não estava livre naquele dia.'); return; }
    setErro(''); setPronta(null); parar.current = false;
    const guia = guiaDe69(dados.diario, m.t);
    let x = comeco, travado = 0;
    setCorrendo({ de: m.idade, em: m.idade, opcao });
    const passo = () => {
      if (parar.current) { setCorrendo(null); return; }
      const ate = Date.now() + 40;
      try {
        while (!x.morte && idade(x) < 120 && travado < 3 && Date.now() < ate) { const t = x.t; x = anoDaOutraVida69(x, guia); travado = x.t > t ? 0 : travado + 1; }
      } catch { setCorrendo(null); setErro('Esta outra vida não pôde ser vivida até o fim. Tente outra escolha.'); return; }
      if (x.morte || idade(x) >= 120 || travado >= 3) { setCorrendo(null); setPronta({ m, opcao, vida: x, r: resumo69(x, m.t) }); return; }
      setCorrendo({ de: m.idade, em: idade(x), opcao });
      setTimeout(passo, 0);
    };
    setTimeout(passo, 0);
  };
  const texto = (m: Momento69, id: string) => m.opcoes.find(o => o.id === id)?.texto ?? id;

  if (pronta) {
    const { m, opcao, r } = pronta, real = resumo69(vida, m.t), so = soDeUmLado69(vida, pronta.vida);
    const linhas: [string, (x: Resumo69) => string][] = [
      ['Viveu até', x => `${x.idade} anos`], ['Morou por último em', x => x.lugar], ['Trabalho', x => x.oficio ?? 'Sem ofício fixo'],
      ['Com quem', x => x.par ?? 'Sem parceria no fim'], ['Filhos', x => (x.filhos.length ? lista(x.filhos) : 'Nenhum')], ['Dinheiro no fim', x => dinheiroCurto(x.patrimonio)], ['Felicidade no fim', x => String(x.felicidade)]
    ];
    return (
      <section className="ese69" aria-labelledby="ese69-t">
        <h2 id="ese69-t" ref={cabeca} tabIndex={-1}>E se, aos {m.idade} anos, fosse diferente?</h2>
        <p>{m.titulo}. Você escolheu “{texto(m, m.escolha)}”. Aqui, a escolha foi “{texto(m, opcao)}”.</p>
        <table className="ese69__lado">
          <thead><tr><td /><th scope="col">A sua vida</th><th scope="col">A outra vida</th></tr></thead>
          <tbody>{linhas.map(([n, f]) => <tr key={n}><th scope="row">{n}</th><td>{f(real)}</td><td>{f(r)}</td></tr>)}</tbody>
        </table>
        {so.perdidas.length > 0 && <p>Na outra vida, você nunca teria conhecido {lista(so.perdidas)}.</p>}
        {so.novas.length > 0 && <p>E teria conhecido {lista(so.novas)}.</p>}
        <div className="ese69__marcos">
          {([['A sua vida, daquele dia em diante', real], ['A outra, daquele dia em diante', r]] as const).map(([t, x]) => (
            <div key={t}><h3>{t}</h3>{x.marcos.length ? <ul>{x.marcos.map((k, i) => <li key={i}><b>{k.idade}</b>{k.texto}</li>)}</ul> : <p className="nota">Nada que virasse marco.</p>}</div>
          ))}
        </div>
        <p className="nota">É uma vida possível, não a única: o que você fez depois se repete quando ainda cabe, e o resto segue o caminho mais comum. A sua vida não mudou.</p>
        <div className="grupo-acoes"><button type="button" className="botao botao--secundario" onClick={() => { setPronta(null); setAberto(m); }}>Outra escolha deste dia</button><button type="button" className="botao botao--secundario" onClick={() => { setPronta(null); setAberto(null); }}>Outro momento</button></div>
      </section>
    );
  }

  const fortes = [...dados.momentos].sort((a, b) => b.peso - a.peso || a.t - b.t).slice(0, 8).sort((a, b) => a.t - b.t);
  const mostrar = todos ? dados.momentos : fortes;
  return (
    <section className="ese69" aria-labelledby="ese69-t">
      <h2 id="ese69-t">E se?</h2>
      {correndo ? (
        <div role="status">
          <p>Vivendo a outra vida: {correndo.em} anos.</p>
          <progress max={Math.max(1, 90 - correndo.de)} value={Math.min(correndo.em - correndo.de, 90 - correndo.de)} aria-label="A outra vida" />
          <button type="button" className="botao botao--secundario" onClick={() => { parar.current = true; }}>Parar</button>
        </div>
      ) : aberto ? (
        <>
          <p><strong>{aberto.titulo}</strong>, aos {aberto.idade} anos, em {aberto.ano}. {aberto.texto}</p>
          <p className="nota">Você escolheu “{texto(aberto, aberto.escolha)}”. O que teria feito no lugar?</p>
          <div className="ese69__opcoes">
            {aberto.opcoes.filter(o => o.id !== aberto.escolha).map(o => <button key={o.id} type="button" className="botao botao--secundario" disabled={!!o.bloqueio} onClick={() => viver(aberto, o.id)}><span>{o.texto}{o.bloqueio && <small> ({o.bloqueio})</small>}</span></button>)}
          </div>
          {erro && <p role="alert">{erro}</p>}
          <button type="button" className="botao botao--discreto" onClick={() => { setAberto(null); setErro(''); }}>← Outro momento</button>
        </>
      ) : (
        <>
          <p>Escolha um dia que marcou esta vida e decida diferente. O jogo vive a outra vida até o fim e mostra as duas lado a lado.</p>
          <ul className="ese69__lista">{mostrar.map(m => <li key={m.id}><button type="button" className="ese69__momento" onClick={() => setAberto(m)}><span>{m.idade} anos</span><span>{m.titulo}<small>Você escolheu “{texto(m, m.escolha)}”</small></span></button></li>)}</ul>
          {dados.momentos.length > fortes.length && <button type="button" className="botao botao--discreto" onClick={() => setTodos(x => !x)}>{todos ? 'Só os que mais pesaram' : `Ver todos (${dados.momentos.length})`}</button>}
        </>
      )}
    </section>
  );
}
