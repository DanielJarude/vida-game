/** VIDA 70 · a tela: dividir a casa com amigos (a planta, quem mora, os combinados, as contas). */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idadePessoa } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { amigosParaDividir } from '../../motor/sistemas/moradia';
import { casaAtual70, climaEmPalavras70, contas70, gosto70, quemMora70, REGRAS70, regrasDaCasa70, situacoesDaCasa70, vagas70, type OpCasa70, type Regras70 } from '../../motor/v70/casa70';
import { BotaoAcao } from '../comum';
import { dinheiroCheio } from '../leituraMaterial';
import { Partes67, useParte67 } from '../v67/Partes67';
import { Decisoes68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { acao70, Diario70, Linha70, Rosto70 } from './pecasLar70';

type P = { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void };
const A = (op: OpCasa70 extends infer T ? T extends OpCasa70 ? Omit<T, 'o'> : never : never) => acao70({ o: 'casa70', ...op } as OpCasa70);
const COZINHA: Record<Regras70['louca'], string> = { rodizio: 'Louça em rodízio', cada: 'Cada um lava a sua', paga: 'Diarista toda semana' };

export function Casa70({ vida, agir, abrirPessoa }: P) {
  const mora = quemMora70(vida), livres = vagas70(vida), rep = vida.moradia.tipo === 'republica', x = casaAtual70(vida);
  const sits = situacoesDaCasa70(vida), [, irParte] = useParte67('casa70', 'casa', ['casa', 'mora', 'combinados', 'contas']);
  const media = mora.length ? mora.reduce((s, m) => s + m.m.clima, 0) / mora.length : 0;
  if (rep && !mora.length) return (
    <section>
      <p>Você mora numa república e ainda não conhece quem dorme nos outros quartos.</p>
      <ListaDeAcoes68 vida={vida} agir={agir} itens={[{ id: 'conhecer', rotulo: 'Bater nas portas', sobre: 'Você conhece as três pessoas que moram aqui', acao: A({ acao: 'conhecer' }) }]} />
    </section>
  );
  const quartos = [1, 2, 3].map(q => mora.filter(m => m.m.quarto === q)).filter(g => g.length);
  return (
    <Partes67 chave="casa70" rotulo="Partes da casa dividida" padrao="casa" nivel={3} partes={[
      { id: 'casa' as const, rotulo: 'A casa', oque: 'Os quartos e o que pede decisão', conta: sits.length, ver: () => <>
        <div className="planta70" role="group" aria-label="A planta da casa">
          {quartos.map(g => (
            <div key={g[0].p.id} className="comodo70"><span className="comodo70__rostos">{g.map(k => <Rosto70 key={k.p.id} vida={vida} p={k.p} t={g.length > 1 ? 48 : 64} />)}</span><b>{g.map(k => k.p.nome).join(' e ')}</b><small>{climaEmPalavras70(g[0].m.clima)}</small></div>
          ))}
          {!rep && Array.from({ length: livres }, (_, k) => (
            <div key={k} className="comodo70 comodo70--vago"><b>Quarto vago</b><small>{mora.length ? 'O aluguel pesa mais' : 'Só você paga por ele'}</small><button type="button" className="botao botao--discreto" onClick={() => irParte('mora')}>Procurar alguém</button></div>
          ))}
          <div className="comodo70 comodo70--comum"><b>Cozinha</b><small>{mora.length ? COZINHA[regrasDaCasa70(vida).louca] : 'Um prato, um copo'}</small></div>
          <div className="comodo70 comodo70--comum"><b>Sala</b><small>{!mora.length ? 'Silêncio' : media > 60 ? 'Todo mundo se encontra aqui' : media > 35 ? 'Cada um no seu canto' : 'Ninguém fica muito tempo'}{x?.bicho ? `. ${x.bicho} dorme no sofá` : ''}</small></div>
        </div>
        {sits.length > 0
          ? <Decisoes68 vida={vida} agir={agir} itens={sits.map(s => ({ id: `${s.id}-${vida.t}`, titulo: s.titulo, sobre: s.a.nome, corpo: <p>{s.texto}</p>, opcoes: s.opcoes.map(o => ({ id: o.id, rotulo: o.rotulo, efeito: o.efeito, acao: A({ acao: 'situacao', id: s.id, opcao: o.id }) })) }))} />
          : mora.length > 0 && <p className="nota">Nada pede decisão na casa este ano.</p>}
        <Diario70 itens={x?.diario ?? []} />
      </> },
      { id: 'mora' as const, rotulo: 'Quem mora', oque: 'As pessoas, o clima com cada uma, o quarto vago', ver: () => <QuemMora vida={vida} agir={agir} abrirPessoa={abrirPessoa} /> },
      ...(mora.length ? [{ id: 'combinados' as const, rotulo: 'Combinados', oque: 'A louça, as visitas, a divisão das contas', ver: () => <Combinados vida={vida} agir={agir} /> }] : []),
      { id: 'contas' as const, rotulo: 'As contas', oque: 'O que a casa custa por mês e a sua parte', ver: () => <Contas vida={vida} /> }
    ]} />
  );
}

function QuemMora({ vida, agir, abrirPessoa }: P) {
  const mora = quemMora70(vida), livres = vagas70(vida), x = casaAtual70(vida), rep = vida.moradia.tipo === 'republica';
  const amigos = rep || !livres ? [] : amigosParaDividir(vida).filter(p => !mora.some(m => m.p.id === p.id)).slice(0, 4);
  const gente = x?.anuncio?.gente ?? [];
  return <>
    {livres > 0 && !rep && <section>
      <h3>O quarto vago</h3>
      {gente.length > 0 ? <>
        <p className="nota">Quem respondeu ao anúncio. Vale até o fim do ano.</p>
        <ul className="linhas70">{gente.map(g => <Linha70 key={g.p.id} vida={vida} p={g.p} titulo={`${g.p.nome}, ${idadePessoa(vida, g.p)}`} sub={<>{g.p.ocupacao ? `${g.p.ocupacao.charAt(0).toUpperCase()}${g.p.ocupacao.slice(1)}. ` : ''}{g.fala} {gosto70(vida, g.p).frase}</>}><BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'receber', pessoa: g.p.id })}>{`Aceitar ${g.p.nome}`}</BotaoAcao></Linha70>)}</ul>
        <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'tirar_anuncio' })} variante="discreto">Não aceitar ninguém</BotaoAcao>
      </> : <ListaDeAcoes68 vida={vida} agir={agir} itens={[
        ...amigos.map(p => ({ id: p.id, rotulo: `Chamar ${p.nome}`, sobre: 'Vem morar com você, e as contas passam a ser divididas', acao: A({ acao: 'chamar', pessoa: p.id }) })),
        { id: 'anuncio', rotulo: 'Pôr um anúncio', sobre: 'Três pessoas respondem, e você escolhe', acao: A({ acao: 'anunciar' }) }
      ]} />}
    </section>}
    {mora.length > 0 && <section>
      <h3>Moram com você</h3>
      <ul className="linhas70">{mora.map(({ p, m }) => (
        <Linha70 key={p.id} vida={vida} p={p} abrir={abrirPessoa} sub={<>{climaEmPalavras70(m.clima)}. {gosto70(vida, p).frase}{m.com && vida.pessoas[m.com] ? ` Divide o quarto com ${vida.pessoas[m.com].nome}.` : ''}</>} medida={{ valor: m.clima, rotulo: `O clima com ${p.nome}: ${climaEmPalavras70(m.clima)}` }}>
          {!rep && <BotaoAcao vida={vida} agir={agir} acao={A({ acao: 'pedir_sair', pessoa: p.id })} variante="discreto">Pedir para sair</BotaoAcao>}
        </Linha70>
      ))}</ul>
      <p className="nota">Quem casa, muda de cidade ou briga feio sai da casa, e a conta se ajusta na hora.</p>
    </section>}
    {!!x?.antigos.length && <details className="detalhes"><summary>Quem já morou ({x.antigos.length})</summary><ul>{[...x.antigos].reverse().map((a, k) => <li key={k}><b>{a.nome}</b>, {anoDe(a.de)} a {anoDe(a.ate)}. {a.porque}</li>)}</ul></details>}
  </>;
}

function Combinados({ vida, agir }: P) {
  const r = regrasDaCasa70(vida);
  const quais = (Object.keys(REGRAS70) as (keyof Regras70)[]).filter(q => q !== 'contas' || vida.moradia.tipo !== 'republica');
  return <>{quais.map(q => {
    const d = REGRAS70[q], ops = d.opcoes as Record<string, { rotulo: string; sobre: string }>, atual = ops[r[q]];
    return (
      <section key={q} className="regra70" aria-label={d.nome}>
        <h3>{d.nome}</h3>
        <p>Hoje: <b>{atual.rotulo.toLowerCase()}</b>. {atual.sobre}.</p>
        <div className="opcoes68">{Object.entries(ops).filter(([id]) => id !== r[q]).map(([id, o]) => <BotaoAcao key={id} vida={vida} agir={agir} acao={A({ acao: 'regra', qual: q, valor: id })}><b>{o.rotulo}</b><small>{o.sobre}</small></BotaoAcao>)}</div>
      </section>
    );
  })}</>;
}

function Contas({ vida }: { vida: Vida }) {
  const c = contas70(vida);
  return <>
    <table className="conta68-tabela"><caption className="sr-only">As contas da casa por mês</caption><tbody>
      {c.linhas.map(l => <tr key={l.rotulo}><th scope="row">{l.rotulo}</th><td>{dinheiroCheio(l.valor)}</td></tr>)}
      {!c.republica && <tr><th scope="row">Moradores</th><td>{c.pessoas}</td></tr>}
      <tr className="total68"><th scope="row">A sua parte</th><td>{dinheiroCheio(c.parte)}</td></tr>
    </tbody></table>
    {!c.republica && c.pessoas > 1 && <p className="nota">{regrasDaCasa70(vida).contas === 'renda' ? `Em partes iguais, seriam ${dinheiroCheio(c.igual)}.` : `Sem ninguém na casa, seriam ${dinheiroCheio(c.total)}.`} O mercado é de cada um.</p>}
  </>;
}
