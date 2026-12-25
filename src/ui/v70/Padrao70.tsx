/** VIDA 70 · a tela: quem trabalha na sua casa, para onde vai o dinheiro do mês e o que pedem a você. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idadePessoa } from '../../motor/nucleo';
import { casosDoPadrao70, climaDaCasa70, equipe70, lacoEmPalavras70, mes70, quemPrecisa70, salario70, semNome70, type OpPadrao70 } from '../../motor/v70/padrao70';
import { FUNCOES70, nomeDaFuncao70, type Funcao70 } from '../../motor/v70/dadosPadrao70';
import { preco70 } from '../../motor/v70/efeitos70';
import { listaNatural } from '../../motor/texto';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Partes67 } from '../v67/Partes67';
import { Decisoes68 } from '../v68/Decisoes68';
import { ListaDeAcoes68, type AcaoDaLista68 } from '../v68/Acoes68';
import { acao70, Diario70, Linha70, Medida70, Placar70 } from './pecasLar70';

type P = { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void };
const A = (op: object) => acao70({ o: 'padrao70', ...op } as OpPadrao70);
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);

export function Padrao70({ vida, agir }: P) {
  const x = vida.padrao70, m = mes70(vida), casos = casosDoPadrao70(vida), q = x?.queda;
  return <>
    <Placar70 itens={[{ rotulo: 'Entra por mês', valor: dinheiroCheio(m.entra) }, { rotulo: 'Sai por mês', valor: dinheiroCheio(m.sai) }, { rotulo: m.sobra < 0 ? 'Falta' : 'Sobra', valor: dinheiroCheio(Math.abs(m.sobra)), tom: m.sobra < 0 ? 'ruim' : 'bom' }]} />
    {q && <p className="aviso70">A renda da casa caiu de {dinheiroCheio(q.de)} para {dinheiroCheio(q.para)} por mês.{m.sobra < 0 && vida.financas.conta > 0 ? ` Neste ritmo, o que está na conta dura ${Math.max(1, Math.floor(vida.financas.conta / -m.sobra))} ${Math.floor(vida.financas.conta / -m.sobra) > 1 ? 'meses' : 'mês'}.` : ''}</p>}
    <Partes67 chave="padrao70" rotulo="Partes de Quem trabalha aqui" padrao={casos.length && !q ? 'pedidos' : 'quem'} nivel={3} partes={[
      { id: 'quem' as const, rotulo: 'Quem trabalha aqui', oque: 'As pessoas, os salários, o clima em casa', ver: () => <Quem vida={vida} agir={agir} /> },
      { id: 'conta' as const, rotulo: 'Para onde vai', oque: 'O mês em quatro linhas e o que dá para cortar', ver: () => <Conta vida={vida} agir={agir} /> },
      { id: 'pedidos' as const, rotulo: 'Pedidos', oque: 'O que pedem a você', conta: casos.length, ver: () => casos.length
        ? <Decisoes68 vida={vida} agir={agir} itens={casos.map(c => ({ id: `${c.id}-${vida.t}`, titulo: c.titulo, sobre: c.sobre, corpo: <p>{c.texto}</p>, opcoes: c.opcoes.map(o => ({ id: o.id, rotulo: o.rotulo, efeito: o.efeito, acao: A({ acao: 'caso', id: c.id, opcao: o.id }) })) }))} />
        : <p className="nota">Ninguém pediu nada este ano.</p> }
    ]} />
  </>;
}

function Quem({ vida, agir }: P) {
  const x = vida.padrao70, eq = equipe70(vida), sem = semNome70(vida), gente = x?.procura?.gente ?? [], [aberta, setAberta] = useState(false);
  const nomes = (id?: string) => (id ? vida.pessoas[id]?.nome : undefined);
  const saiu = (x?.antigos ?? []).filter(a => vida.t - a.ate <= 60 && a.quem.laco >= 28).slice(-3).reverse();
  const contratar: AcaoDaLista68[] = (Object.keys(FUNCOES70) as Funcao70[]).flatMap(f => {
    const d = FUNCOES70[f], sobre = `${d.faz}. Perto de ${dinheiroCheio(preco70(vida, d.mes))} por mês; ${d.ganhoDito}`, alvo = quemPrecisa70(vida, f).filter(p => !eq.some(e => e.funcao === f && e.quem === p.id));
    return alvo.length ? alvo.slice(0, 3).map(p => ({ id: `${f}-${p.id}`, rotulo: `${cap(d.nome[1])} para ${p.nome}`, sobre, acao: A({ acao: 'procurar', funcao: f, quem: p.id }) })) : [{ id: f, rotulo: f === 'governanta' ? 'Governanta ou caseiro' : f === 'jardineiro' ? 'Jardineiro ou jardineira' : f === 'cozinheira' ? 'Cozinheira ou cozinheiro' : f === 'cuidador' ? 'Quem cuide de uma pessoa idosa' : cap(d.nome[0]), sobre, acao: A({ acao: 'procurar', funcao: f }) }];
  });
  return <>
    {sem.length > 0 && <ListaDeAcoes68 vida={vida} agir={agir} itens={[{ id: 'conhecer', rotulo: `Sentar para conversar com ${listaNatural(sem)}`, sobre: 'O salário já está na conta do mês. Falta saber o nome e a história', acao: A({ acao: 'conhecer' }) }]} />}
    {gente.length > 0 && <section>
      <h3>Quem veio conversar</h3>
      <ul className="linhas70">{gente.map(e => <Linha70 key={e.p.id} vida={vida} p={e.p} titulo={`${e.p.nome}, ${idadePessoa(vida, e.p)}`} sub={<>{cap(nomeDaFuncao70(e.funcao, e.p.genero))}{e.quem ? ` para ${nomes(e.quem)}` : ''}, {dinheiroCheio(salario70(vida, e))} por mês. {e.historia}</>}><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'contratar', pessoa: e.p.id })}>{`Contratar ${e.p.nome}`}</BotaoAcao></Linha70>)}</ul>
    </section>}
    {eq.length > 0 ? <ul className="linhas70">{eq.map(e => (
      <Linha70 key={e.p.id} vida={vida} p={e.p} sub={<>{cap(nomeDaFuncao70(e.funcao, e.p.genero))}{e.quem ? ` de ${nomes(e.quem) ?? 'alguém'}` : ''}, {dinheiroCheio(salario70(vida, e))} por mês{e.meio ? ', três dias por semana' : ''}. {e.historia} {lacoEmPalavras70(e.laco)}.</>} medida={{ valor: e.laco, rotulo: `O laço com ${e.p.nome}: ${lacoEmPalavras70(e.laco)}` }}>
        {!e.conta && <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'meio', pessoa: e.p.id })} variante="discreto">{e.meio ? 'Semana inteira' : 'Três dias por semana'}</BotaoAcao>}
        <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'dispensar', pessoa: e.p.id })} variante="discreto">Dispensar</BotaoAcao>
      </Linha70>
    ))}</ul> : <p>Ninguém trabalha na sua casa.</p>}
    {saiu.length > 0 && <section><h3>Já trabalhou aqui</h3><ul className="linhas70">{saiu.map(a => <Linha70 key={a.quem.p.id} vida={vida} p={a.quem.p} sub={`${cap(nomeDaFuncao70(a.quem.funcao, a.quem.p.genero))}. ${a.porque}`}><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'voltar', pessoa: a.quem.p.id })} variante="discreto">Chamar de volta</BotaoAcao></Linha70>)}</ul></section>}
    {eq.length > 0 && <section><h3>O clima em casa</h3><Medida70 valor={climaDaCasa70(vida)} rotulo="O clima em casa" /></section>}
    {!aberta && eq.length > 0 ? <button type="button" className="botao botao--discreto" onClick={() => setAberta(true)}>Contratar mais alguém</button> : <section><h3>Contratar</h3><ListaDeAcoes68 vida={vida} agir={agir} itens={contratar} /></section>}
    <Diario70 itens={x?.diario ?? []} />
  </>;
}

function Conta({ vida, agir }: P) {
  const m = mes70(vida), re = vida.padrao70?.reacoes, L = [['Quem trabalha na casa', m.equipe], ['Manter a casa', m.casa], ['Ajuda a parentes', m.parentes], ['Escola, saúde, lazer e o resto', m.resto]] as const;
  return <>
    <table className="conta68-tabela"><tbody>
      {L.map(([r, n]) => <tr key={r}><th scope="row">{r}</th><td>{dinheiroCheio(n)}</td></tr>)}
      <tr className="total68"><th scope="row">Por mês</th><td>{dinheiroCheio(m.sai)}</td></tr>
    </tbody></table>
    <p className="nota">O preço das lojas não muda com a sua fortuna. O que cresce é a vida que você monta em volta.</p>
    {re && vida.t - re.t < 24 && <section><h3>{re.oque}</h3><ul className="linhas70">{re.falas.map(f => { const p = vida.pessoas[f.id] ?? equipe70(vida).find(e => e.p.id === f.id)?.p; return p ? <Linha70 key={f.id} vida={vida} p={p} titulo={f.nome} sub={f.texto} /> : <li key={f.id} className="linha70"><span className="linha70__t"><b>{f.nome}</b><small>{f.texto}</small></span></li>; })}</ul></section>}
    <section><h3>Cortar gastos</h3><ListaDeAcoes68 vida={vida} agir={agir} itens={[
      { id: 'gastos', rotulo: 'Viver com menos', sobre: 'O padrão de gastos da casa desce um degrau. Cada um reage do seu jeito', acao: A({ acao: 'cortar', oque: 'gastos' }) },
      { id: 'salarios', rotulo: 'Baixar os salários em 15%', sobre: 'Todos ficam; o laço com cada pessoa que trabalha aqui piora bastante', acao: A({ acao: 'cortar', oque: 'salarios' }) }
    ]} /></section>
  </>;
}
