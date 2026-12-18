/**
 * VIDA 57 · fases 13 e 14: a família de quem envelhece, na tela. A FICHA DO FILHO ADULTO (o que faz, onde mora, com
 * quem vive, os netos, o que ele lembra de você), O PEDIDO em aberto com o efeito antes, e O TESTAMENTO: o papel com a
 * divisão em reais de cada herdeiro (a barra de cada um muda quando o testamento muda), a carta, e o que escrever.
 */
import type { Acao } from '../../motor/acoes';
import type { Pessoa, Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { idade, idadePessoa, parceiro } from '../../motor/nucleo';
import { dinheiro } from '../../motor/texto';
import { DESTINOS_DE_DOACAO, nomeDoDestino } from '../../motor/dados/sucessao';
import { partilhar } from '../../motor/sistemas/sucessao';
import { CARTAS57, casoDaFamilia57, chanceDeCuidar57, decisoesDoTestamento57, disponivelDoPais, fichaDoFilho57, filhosAdultos57, testamento57De, testamentoEmPalavras57 } from '../../motor/v57/familia/familia57';
import './familia57.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'familia57', ...op } } as unknown as Acao);

/** A ficha do filho adulto (na ficha da pessoa, em Pessoas). */
export function FilhoAdulto57({ vida, p }: { vida: Vida; p: Pessoa }) {
  if (!p.vivo || idadePessoa(vida, p) < 21) return null;
  const f = fichaDoFilho57(vida, p);
  const velho = idade(vida) >= 65;
  const cuidar = velho ? chanceDeCuidar57(vida, p) : undefined;
  return (
    <section className="fam57 fam57--ficha" aria-label={`A vida de ${f.nome}`} data-filho57={f.id}>
      <h5>A vida de {f.nome}, aos {f.idade} anos</h5>
      <ul className="fam57__dados">
        <li><span>O que faz</span>{f.oQueFaz}</li>
        <li><span>Onde mora</span>{f.ondeMora}</li>
        <li><span>Com quem</span>{f.comQuem}</li>
        <li><span>Filhos</span>{f.netos.length ? f.netos.map(n => `${n.nome} (${n.idade})`).join(', ') : 'Não tem'}</li>
      </ul>
      {f.lembra.length > 0 && <ul className="fam57__lembra">{f.lembra.map((t, k) => <li key={k}>{t}</li>)}</ul>}
      {cuidar && cuidar.pesa.length > 0 && <p className="nota">Se a sua saúde faltar, pesa na decisão de {f.nome}: {cuidar.pesa.join('; ')}.</p>}
    </section>
  );
}

/** O pedido (ou a conversa da herança, ou a contestação) à espera de resposta. */
export function PendenciasDaFamilia57({ vida, agir }: { vida: Vida; agir: Agir }) {
  const caso = casoDaFamilia57(vida);
  if (!caso) return null;
  return (
    <section className="fam57 fam57--caso" aria-label="A família: o que espera resposta" data-caso57={caso.tipo}>
      <h5>{caso.titulo}</h5>
      <p>{caso.texto}</p>
      <div className="fam57__botoes">
        {caso.saidas.map(s => <BotaoAcao key={s.id} vida={vida} agir={agir} variante={s.id === 'nao' || s.id === 'calar' ? 'discreto' : undefined} acao={P({ acao: 'caso', saida: s.id })}>{s.texto}<small className="mesa42__efeito">{s.efeito}</small></BotaoAcao>)}
      </div>
    </section>
  );
}

/** O que o papel mostra, em dados (o teste confere isto). */
export function cenaDoTestamento57(vida: Vida): { escrito: boolean; modelo?: string; partes: { nome: string; valor: number }[]; doacao?: number; carta: boolean } {
  const t = testamento57De(vida);
  const p = partilhar(vida, decisoesDoTestamento57(vida));
  return {
    escrito: !!t, ...(t ? { modelo: t.modelo } : {}),
    partes: p.quinhoes.filter(q => q.valor > 0).map(q => ({ nome: vida.pessoas[q.pessoaId]?.nome ?? '?', valor: Math.round(q.valor) })),
    ...(p.doacao?.valor ? { doacao: Math.round(p.doacao.valor) } : {}), carta: !!t?.carta
  };
}

export function Testamento57({ vida, agir }: { vida: Vida; agir: Agir }) {
  const t = testamento57De(vida);
  const i = idade(vida);
  if (i < 18 || (!t && i < 50)) return null;
  const cena = cenaDoTestamento57(vida);
  const maior = Math.max(1, ...cena.partes.map(q => q.valor), cena.doacao ?? 0);
  const disp = disponivelDoPais(vida);
  const par = parceiro(vida);
  const podemSer = [...filhosAdultos57(vida), ...(par && (par.vin.romance?.estagio === 'casamento' || par.vin.romance?.estagio === 'morando_junto') ? [par.p] : [])].filter(p => t?.decisoes.disponivel?.[0]?.pessoaId !== p.id);
  return (
    <section className="fam57 fam57--testamento" aria-label="O testamento" data-testamento57={t ? t.modelo : 'sem'}>
      <h4>O testamento</h4>
      <div className="fam57__papel">
        <p className="fam57__cabeca">{testamentoEmPalavras57(vida)}</p>
        {cena.partes.length > 0 ? (
          <ul className="fam57__partes" aria-label="Como fica a herança, se fosse hoje">
            {cena.partes.map(q => <li key={q.nome} data-parte57={q.nome}><span>{q.nome}</span><i style={{ width: `${Math.max(4, Math.round(q.valor / maior * 100))}%` }} /><strong>{dinheiro(q.valor)}</strong></li>)}
            {cena.doacao ? <li data-parte57="doacao"><span>{nomeDoDestino(t?.decisoes.doacao?.destino ?? '')}</span><i style={{ width: `${Math.max(4, Math.round(cena.doacao / maior * 100))}%` }} /><strong>{dinheiro(cena.doacao)}</strong></li> : null}
          </ul>
        ) : <p className="nota">Hoje não há o que dividir, ou não há herdeiro.</p>}
        {t?.carta && <blockquote className="fam57__carta">{t.carta}</blockquote>}
        {t?.contestado !== undefined && <p className="nota">Contestado em vida em {t.contestado}.</p>}
      </div>
      <p className="nota">A conta acima é a de hoje: muda com o que você tiver no dia. {disp > 0 ? `Aqui a lei deixa dispor de ${Math.round(disp * 100)}% da herança; o resto é dos herdeiros necessários.` : 'Aqui a lei não deixa dispor de parte nenhuma.'} O cartório cobra {dinheiro(1200)} por versão.</p>
      <div className="fam57__botoes">
        {t?.modelo !== 'igual' && <BotaoAcao vida={vida} agir={agir} acao={P({ acao: 'testamento', modelo: 'igual' })}>{t ? 'Mudar: tudo por igual' : 'Escrever: tudo por igual'}<small className="mesa42__efeito">A herança se divide por igual entre os herdeiros, e fica no papel.</small></BotaoAcao>}
        {disp > 0 && podemSer.map(p => <BotaoAcao key={p.id} vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'testamento', modelo: 'favorecer', pessoaId: p.id })}>Favorecer {p.nome}<small className="mesa42__efeito">A parte de que a lei deixa dispor vai para {p.nome}. Tensão +15 com cada filho que ficar de fora; quem ficar de fora pode contestar.</small></BotaoAcao>)}
        {disp > 0 && DESTINOS_DE_DOACAO.slice(0, 3).map(d => <BotaoAcao key={d.id} vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'testamento', modelo: 'causa', destino: d.id, fracao: 0.5 })}>Deixar metade da parte livre para {d.nome.toLowerCase()}<small className="mesa42__efeito">Metade da parte de que a lei deixa dispor vai para a causa; o resto, por igual.</small></BotaoAcao>)}
        {t && CARTAS57.filter(c => c.texto !== t.carta).slice(0, 3).map(c => <BotaoAcao key={c.id} vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'carta', carta: c.id })}>Deixar a carta<small className="mesa42__efeito">“{c.texto}”</small></BotaoAcao>)}
        {t && <BotaoAcao vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'rasgar' })}>Rasgar o testamento<small className="mesa42__efeito">A herança volta a seguir a lei.</small></BotaoAcao>}
      </div>
    </section>
  );
}
