/**
 * VIDA 72 · as telas da relação: o que a pessoa vive e o que só cabe agora (Agora72), a conversa com assunto, tom e
 * resposta (Conversa72), o laço de todo mundo (LacoDeTodos72), quem veio procurar você e o que há entre eles (Circulo72).
 */
import { useEffect, useRef } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idadePessoa } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { ge } from '../../motor/texto';
import {
  assuntos72, custoDoRamo72, depois72, eco72, entreAberto72, entreFeitos72, falas72, guardados72, impedeConversa72, lacoDeTodos72, momento72, opcoes72, recusaria72, roteiro72, textoEntre72, visitas72,
  type OpGente72
} from '../../motor/v72/gente72';
import { preco70 } from '../../motor/v70/efeitos70';
import { NOME_TOM72, texto72 } from '../../motor/v72/roteiro72';
import { vidaDeAgora72 } from '../../motor/v72/porque72';
import { BotaoAcao } from '../comum';
import { dinheiroCurto } from '../leituraMaterial';
import { Retrato } from '../avatar/Retrato';
import './gente72.css';

type P = { vida: Vida; agir: (a: Acao) => boolean };
const op = (x: { [K in OpGente72['a']]: Omit<Extract<OpGente72, { a: K }>, 'o'> }[OpGente72['a']]): Acao => ({ tipo: 'personalizar', op: { o: 'gente72', ...x } } as unknown as Acao);

function Escolha({ vida, agir, acao, rotulo, nota }: P & { acao: Acao; rotulo: string; nota?: string }) {
  return <li className="escolha72"><BotaoAcao vida={vida} agir={agir} acao={acao} variante="secundario">{rotulo}</BotaoAcao>{nota && <span className="escolha72__nota">{nota}</span>}</li>;
}

/** A abertura da ficha: o que ela vive, o que voltou, o que deu do ano passado e o que dá para fazer agora. */
export function Agora72({ vida, agir, id, conversar }: P & { id: string; conversar: () => void }) {
  const p = vida.pessoas[id], vin = vida.vinculos[id];
  if (!p || !vin) return null;
  const vis = visitas72(vida).find(x => x.p.id === id), m = momento72(vida, id), eco = eco72(vida, id), vive = vidaDeAgora72(vida, id), deu = depois72(vida, id);
  const t = (x: string) => texto72(vida, p, vin, x), livres = assuntos72(vida, id).length;
  return (
    <section className="agora72" aria-label={`O que ${p.nome} vive agora`}>
      {vis && (
        <div className="visita72">
          <h3>{vis.r.grupo === 'v' ? t(vis.r.assunto) : `${p.nome} puxou conversa: ${t(vis.r.assunto).replace(/^(O|A|Os|As|Um|Uma|Quem|Sobre|De|Como|Por|Falar|Lembrar|Você|Vocês) /, x => x.toLowerCase())}`}</h3><p>{t(vis.r.sobre)}</p>
          <div className="linha72" onClick={conversar}><BotaoAcao vida={vida} agir={agir} acao={op({ a: 'receber', p: id })}>Atender</BotaoAcao></div>
        </div>
      )}
      {vive.length > 0 && <p className="vive72">{vive.join(' ')}</p>}
      {eco && <p className="eco72">{eco}</p>}
      {deu.map((d, k) => <p key={k} className="eco72"><b>{d.titulo}.</b> {d.texto}</p>)}
      {m && (
        <div className="momento72">
          <h3>{t(m.assunto)}</h3><p>{t(m.sobre)}</p>
          <ul className="escolhas72">
            {m.ramos.map((r, k) => {
              const c = custoDoRamo72(vida, r), nota = [r.sobre && t(r.sobre), c > 0 && `Custa ${dinheiroCurto(c)}.`, r.custo && r.custo >= 1000 && recusaria72(p, vin) && 'Pode recusar.'].filter(Boolean).join(' ');
              return <Escolha key={r.diz} vida={vida} agir={agir} acao={op({ a: 'fazer', p: id, r: m.id, k })} rotulo={t(r.diz)} nota={nota} />;
            })}
          </ul>
        </div>
      )}
      {livres > 0 && !vis && <button type="button" className="botao botao--secundario" onClick={conversar}>Sentar para conversar</button>}
    </section>
  );
}

export function Conversa72({ vida, agir, id }: P & { id: string }) {
  const p = vida.pessoas[id], vin = vida.vinculos[id], ab = vida.pessoas72?.ab, fim = useRef<HTMLDivElement>(null), n = ab?.p === id ? ab.c.length : -1;
  useEffect(() => { if (n > 0) fim.current?.scrollIntoView?.({ block: 'nearest' }); }, [n]);
  if (!p || !vin) return null;
  const t = (x: string) => texto72(vida, p, vin, x), r = ab?.p === id ? roteiro72(ab.r) : undefined;
  if (ab && r) {
    const l = opcoes72(vida, ab);
    return (
      <section className="conversa72" aria-label={`Conversa com ${p.nome}`}>
        <h3>{t(r.assunto)}</h3>
        <p className="cena72">{t(r.sobre)}</p>
        <div aria-live="polite">
          {falas72(vida, ab).map((f, k) => f.q === 'cena' ? <p key={k} className="cena72">{f.t}</p> : (
            <div key={k} className={`fala72 fala72--${f.q}`}>
              {f.q === 'pessoa' && <Retrato especie={p.especie} visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.id} tamanho={40} rotulo={p.nome} />}
              <p><span className="fala72__quem">{f.q === 'eu' ? 'Você' : p.nome}: </span>{f.t}</p>
            </div>
          ))}
        </div>
        <div ref={fim}>
          {l.length > 0 && <ul className="escolhas72">{l.map((x, k) => { const c = custoDoRamo72(vida, x); return <Escolha key={x.diz} vida={vida} agir={agir} acao={op({ a: 'dizer', k })} rotulo={t(x.diz)} nota={`${NOME_TOM72[x.tom].replace('Ser franco', ge(vida) === 'feminino' ? 'Ser franca' : 'Ser franco')}${c > 0 ? ` · ${dinheiroCurto(c)}` : ''}`} />; })}</ul>}
          <BotaoAcao vida={vida} agir={agir} acao={op({ a: 'sair' })} variante={ab.fim ? 'principal' : 'discreto'}>{ab.fim ? 'Terminar a conversa' : 'Mudar de assunto e sair'}</BotaoAcao>
        </div>
      </section>
    );
  }
  const l = assuntos72(vida, id), nao = impedeConversa72(vida, id), g = guardados72(vida, id).slice(0, 4);
  return (
    <section className="conversa72" aria-label={`Conversar com ${p.nome}`}>
      <h3>Sobre o que falar</h3>
      {nao ? <p>{nao}</p> : l.length === 0 ? <p>Vocês já contaram quase tudo um ao outro. Dá para ficar junto sem assunto.</p>
        : <ul className="escolhas72">{l.map(x => <Escolha key={x.id} vida={vida} agir={agir} acao={op({ a: 'conversar', p: id, r: x.id })} rotulo={t(x.assunto)} nota={t(x.sobre)} />)}</ul>}
      {g.length > 0 && <><h3>O que ficou das conversas</h3><ul className="guarda72">{g.map((x, k) => <li key={k}><span>{anoDe(x.t)}</span> {x.texto}</li>)}</ul></>}
    </section>
  );
}

/** O laço com qualquer pessoa. `semTopo`: quem já tem a mesa do laço da 45 vê aqui só as lembranças e o costume. */
export function LacoDeTodos72({ vida, agir, id, semTopo }: P & { id: string; semTopo?: boolean }) {
  const p = vida.pessoas[id], l = lacoDeTodos72(vida, id), g = guardados72(vida, id);
  if (!p) return null;
  return (
    <section className="laco72" aria-label={`O laço com ${p.nome}`}>
      {l && !semTopo && <><h3>{l.titulo}</h3><p>{l.texto}</p></>}
      {l && (l.costume || l.opcoes.length > 0) && (
        <>
          <h3>O costume de vocês</h3>
          {l.costume ? <p><b>{l.costume.c.nome}</b>, desde {anoDe(l.costume.desde)}. {l.costume.linha}</p> : <p>Uma coisa que os dois fazem sempre. Segura o laço todo ano, sem você precisar lembrar.</p>}
          {!l.costume && <ul className="escolhas72">{l.opcoes.map(c => <Escolha key={c.id} vida={vida} agir={agir} acao={op({ a: 'costume', p: id, c: c.id })} rotulo={c.nome} />)}</ul>}
          {l.costume && <details className="mais72"><summary>Trocar ou parar</summary><ul className="escolhas72">{l.opcoes.map(c => <Escolha key={c.id} vida={vida} agir={agir} acao={op({ a: 'costume', p: id, c: c.id })} rotulo={c.nome} />)}<Escolha vida={vida} agir={agir} acao={op({ a: 'costume', p: id })} rotulo="Deixar o costume de lado" /></ul></details>}
        </>
      )}
      <h3>O que {p.nome} guarda de você</h3>
      {g.length === 0 ? <p>Ainda nada. Isso nasce das conversas e do que você faz quando importa.</p>
        : <ul className="guarda72">{g.map((x, k) => <li key={k}><span>{anoDe(x.t)}</span> {x.texto}{x.volta && <em> {x.volta}</em>}</li>)}</ul>}
    </section>
  );
}

const RITMO = ['Pouco', 'Na medida', 'Bastante'] as const;
/** Em Pessoas: quem veio, o que há entre eles e quanto eles procuram você. */
export function Circulo72({ vida, agir, abrir }: P & { abrir: (id: string) => void }) {
  const vis = visitas72(vida), ent = entreAberto72(vida), feitos = entreFeitos72(vida), ritmo = vida.pessoas72?.ritmo ?? 1;
  return (
    <>
      {vis.length > 0 && (
        <section className="circulo72" aria-label="Vieram procurar você">
          <h2>Vieram procurar você</h2>
          <ul className="vis72">{vis.map(({ p, vin, r }) => (
            <li key={p.id}>
              <Retrato especie={p.especie} visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.id} tamanho={52} rotulo={p.nome} />
              <div><b>{texto72(vida, p, vin, r.grupo === 'v' ? r.assunto : `{n} puxou conversa`)}</b><p>{texto72(vida, p, vin, r.sobre)}</p></div>
              <button type="button" className="botao botao--secundario" onClick={() => abrir(p.id)}>Ver {p.nome}</button>
            </li>
          ))}</ul>
        </section>
      )}
      {ent.map(({ e, a, b }) => {
        const t = (x: string) => textoEntre72(vida, a, b, x);
        return (
          <section key={e.id} className="circulo72" aria-label={`Entre ${a.nome} e ${b.nome}`}>
            <h2>{t(e.titulo)}</h2><p>{t(e.sit)}</p>
            <ul className="escolhas72">{e.lados.map((l, k) => <Escolha key={k} vida={vida} agir={agir} acao={op({ a: 'entre', i: e.id, k })} rotulo={t(l.rotulo)} nota={`${t(l.detalhe)}.${l.custo ? ` Custa ${dinheiroCurto(preco70(vida, l.custo))}.` : ''}`} />)}</ul>
          </section>
        );
      })}
      <details className="mais72"><summary>Quanto eles procuram você, e o que houve entre eles</summary>
        <div className="linha72" role="group" aria-label="Quanto eles procuram você">
          {RITMO.map((x, n) => <button key={x} type="button" className="chip" aria-pressed={ritmo === n} onClick={() => { if (ritmo !== n) agir(op({ a: 'ritmo', n: n as 0 | 1 | 2 })); }}>{x}</button>)}
        </div>
        {feitos.length > 0 ? <ul className="guarda72">{feitos.map((f, k) => <li key={k}><span>{anoDe(f.t)}</span> <b>{f.titulo}.</b> {f.texto}</li>)}</ul> : <p>Nada entre eles que tenha chegado até você.</p>}
      </details>
    </>
  );
}
