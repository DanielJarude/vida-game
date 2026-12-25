/** VIDA 70 · a tela: a busca pela origem (a sua e a dos seus filhos por adoção) e o exame de DNA. */
import type { Acao } from '../../motor/acoes';
import type { Pessoa, Vida } from '../../motor/tipos';
import { idade, idadePessoa } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { dinheiro, emAnos, flex } from '../../motor/texto';
import { nomeLugar } from '../../motor/dados/lugares';
import {
  achado70, anoDoExame70, casoDaOrigem70, deCriacao70, paraAbrirJunto70, PASSOS_DA_ORIGEM70, pedidosDosFilhos70, precoDaViagem70, precoDoExame70, sabeQueChegou70, tituloDaOrigem70, type Achado70, type OpOrigem70
} from '../../motor/v70/origem70';
import { Retrato } from '../avatar/Retrato';
import { Secao } from '../comum';
import { ListaDeAcoes68, type AcaoDaLista68 } from '../v68/Acoes68';
import { Decisoes68, type Decisao68 } from '../v68/Decisoes68';
import './lar70.css';
import './familia70.css';

const ac = (x: Omit<OpOrigem70, 'o'> & Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'origem70', ...x } } as Acao);
const MODO: Record<Achado70['modo'], string> = { achou: 'Vocês ainda não se falaram', esperando: 'A resposta não veio', contato: 'Vocês estão se conhecendo', perto: 'Já é de casa', fechada: 'Pediu para não ser procurada', morte: 'Morreu antes do encontro' };

export function Origem70({ vida, agir, abrirPessoa }: { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void }) {
  const x = vida.origem70, i = idade(vida), chegou = sabeQueChegou70(vida), filhos = pedidosDosFilhos70(vida);
  const minha = chegou && i >= 10, achados = (x?.achados ?? []).filter(a => vida.pessoas[a.id]);
  const exame = i >= 18 && anoDe(vida.t) >= anoDoExame70(vida), fechado = !!x?.exame && x.exame.aberto === undefined;
  if (!minha && !filhos.length && !achados.length && !exame) return null;

  const caso = casoDaOrigem70(vida);
  const decisoes: Decisao68[] = [
    ...filhos.map((p): Decisao68 => ({
      id: `filho:${p.id}`, titulo: `${p.nome} quer saber de onde veio`, sobre: `${emAnos(idadePessoa(vida, p))}, chegou por adoção`,
      corpo: <p>{p.nome} achou a pasta da adoção e deixou em cima da mesa, aberta.</p>,
      opcoes: [
        { id: 'ajudar', rotulo: 'Procurar junto', efeito: 'Aproxima muito; custa as viagens e os papéis', acao: ac({ acao: 'filho', pessoa: p.id, reacao: 'ajudar' }) },
        { id: 'contar', rotulo: 'Contar o que você sabe', efeito: 'Aproxima; a busca é com ' + p.nome, acao: ac({ acao: 'filho', pessoa: p.id, reacao: 'contar' }) },
        { id: 'esperar', rotulo: 'Pedir que espere', efeito: 'Vira uma mágoa; vai procurar mesmo assim', acao: ac({ acao: 'filho', pessoa: p.id, reacao: 'esperar' }) }
      ]
    })),
    ...(caso ? [{ id: `caso:${caso.id}`, titulo: caso.titulo, sobre: caso.sobre, corpo: <p>{caso.texto}</p>, opcoes: caso.ops.map(o => ({ id: o.id, rotulo: o.rotulo, efeito: o.efeito, acao: ac({ acao: 'caso', opcao: o.id }) })) }] : [])
  ];

  const lista: AcaoDaLista68[] = [];
  if (fechado) {
    lista.push({ id: 'abrir', rotulo: 'Abrir o resultado', sobre: 'Agora, sem ninguém por perto', acao: ac({ acao: 'abrir' }) });
    for (const p of paraAbrirJunto70(vida)) lista.push({ id: `abrir:${p.id}`, rotulo: `Abrir com ${p.nome}`, sobre: 'Aproxima vocês; mais alguém fica sabendo', acao: ac({ acao: 'abrir', pessoa: p.id }) });
  }
  if (minha && x) {
    if (x.feitos.perguntar === undefined && !achado70(vida, 'mae')) for (const p of deCriacao70(vida)) lista.push({ id: `p:${p.id}`, rotulo: `Perguntar a ${p.nome}`, sobre: 'Sabe mais do que contou; pode doer', acao: ac({ acao: 'perguntar', pessoa: p.id }) });
    if (x.etapa === 0) lista.push(
      { id: 'segredo', rotulo: 'Procurar sem contar em casa', sobre: 'Mais lento; podem descobrir', acao: ac({ acao: 'segredo' }) },
      { id: 'deixar', rotulo: 'Deixar como está', sobre: 'A pergunta pode voltar mais tarde', acao: ac({ acao: 'deixar' }) });
    else if (!achado70(vida, 'mae')) lista.push(
      { id: 'cidade', rotulo: `Ir a ${nomeLugar(vida.eu.municipioNatal)}`, sobre: `${dinheiro(precoDaViagem70(vida))}; alguém pode lembrar`, acao: ac({ acao: 'cidade' }) },
      { id: 'arquivo', rotulo: 'Pedir o processo da adoção', sobre: 'De graça; o registro pode ter se perdido', acao: ac({ acao: 'arquivo' }) });
  }
  for (const a of achados) {
    const p = vida.pessoas[a.id];
    if (!p.vivo || a.modo === 'fechada' || a.modo === 'esperando') continue;
    if (a.modo === 'achou') {
      if (a.papel === 'irmao') lista.push({ id: `e:${a.id}`, rotulo: `Encontrar ${p.nome}`, sobre: 'Começa uma relação, do zero', acao: ac({ acao: 'encontrar', pessoa: a.id }) });
      lista.push({ id: `w:${a.id}`, rotulo: `Escrever a ${p.nome}`, sobre: a.papel === 'mae' ? 'Pode não responder' : 'Um passo menor', acao: ac({ acao: 'escrever', pessoa: a.id }) });
      if (x!.feitos[`guardar:${a.id}`] === undefined) lista.push({ id: `g:${a.id}`, rotulo: 'Guardar o contato', sobre: a.papel === 'mae' ? 'Dá para escrever depois; o tempo passa' : 'Dá para procurar depois', acao: ac({ acao: 'guardar', pessoa: a.id }) });
    } else lista.push({ id: `v:${a.id}`, rotulo: `Visitar ${p.nome}`, sobre: 'Aproxima vocês; uma vez por ano', acao: ac({ acao: 'visitar', pessoa: a.id }) });
  }
  if (x && !x.sabem && deCriacao70(vida).length) lista.push({ id: 'contar', rotulo: 'Contar em casa', sobre: 'Alivia; melhor por você do que por outra pessoa', acao: ac({ acao: 'contar' }) });
  if (exame && !fechado && !achados.length) lista.push({ id: 'exame', rotulo: 'Fazer o exame de DNA', sobre: `${dinheiro(precoDoExame70(vida))}; pode mostrar o que você não procurou`, acao: ac({ acao: 'exame' }) });

  const sobre = (a: Achado70, p: Pessoa) => `${a.papel === 'mae' ? 'Mãe biológica' : flex(p.genero, 'Meio-irmão', 'Meia-irmã', 'Meie-irmane')}${p.vivo ? `, ${emAnos(idadePessoa(vida, p))}${p.ocupacao && p.ocupacao !== 'estudante' && a.modo !== 'fechada' ? `, ${p.ocupacao}` : ''}, ${nomeLugar(p.municipioId)}` : ''}. ${a.modo === 'fechada' ? flex(p.genero, 'Pediu para não ser procurado', 'Pediu para não ser procurada', 'Pediu para não ser procurade') : MODO[a.modo]}.`;
  const titulo = minha || achados.length ? tituloDaOrigem70(vida) : filhos.length ? 'De onde veio' : 'Exame de DNA';
  return (
    <Secao titulo={titulo} recolhivel aberta={minha ? (x?.etapa ?? 0) > 0 || !!decisoes.length : !!decisoes.length || fechado || achados.length > 0}>
      <div className="fam70">
        <Decisoes68 vida={vida} agir={agir} itens={decisoes} />
        {minha && x && <ol className="passos70">{PASSOS_DA_ORIGEM70.map((n, k) => <li key={n} className={k < x.etapa ? 'passos70--feito' : undefined} aria-current={k === x.etapa ? 'step' : undefined}>{n}</li>)}</ol>}
        {minha && x && x.pistas.length > 0 && !achado70(vida, 'mae') && <ul className="pistas70">{x.pistas.map(p => <li key={p}>{p}</li>)}</ul>}
        {x && !x.sabem && deCriacao70(vida).length > 0 && <p className="aviso70">Em casa ainda não sabem.</p>}
        {!minha && !achados.length && !filhos.length && <p className="nota">Conta de onde vieram os seus e procura parentes no banco.</p>}
        {achados.length > 0 && <>
          <h3>Quem apareceu</h3>
          <ul className="linhas70">{achados.map(a => { const p = vida.pessoas[a.id], abre = !!vida.vinculos[a.id] && !!abrirPessoa; const dentro = <><Retrato especie={p.especie} visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.id} tamanho={56} rotulo={p.nome} falecido={!p.vivo} /><span className="linha70__t"><b>{p.nome} {p.sobrenome}</b><small>{sobre(a, p)}</small></span></>; return <li key={a.id} className="linha70">{abre ? <button type="button" className="linha70__a" onClick={() => abrirPessoa!(a.id)}>{dentro}</button> : <div className="linha70__a">{dentro}</div>}</li>; })}</ul>
        </>}
        <ListaDeAcoes68 vida={vida} agir={agir} itens={lista} />
        {x && x.livro.length > 0 && <details className="diario70"><summary>O que já aconteceu ({x.livro.length})</summary><ul>{[...x.livro].reverse().map((l, k) => <li key={k}><span>{anoDe(l.t)}</span>{l.texto}</li>)}</ul></details>}
      </div>
    </Secao>
  );
}
