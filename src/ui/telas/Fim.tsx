/** O fim: um obituário e a vida inteira para ler. */

import { Compartilhar57 } from '../v57/Compartilhar57';
import { LegadoDaAjuda } from '../v38/LegadoDaAjuda'; // VIDA 38: o que a pessoa fez pela cidade
import { entrarNaVida } from '../../motor/mundo/vida';
import type { Vida } from '../../motor/tipos';
import type { ControleVida } from '../useVida';
import { idade, vinculosVivos } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { nomeLugar } from '../../motor/dados/lugares';
import { patrimonio } from '../../motor/sistemas/dinheiro';
import { rotuloEscolaridade } from '../../motor/sistemas/escola';
import { tracosMarcantes } from '../../motor/personalidade';
import { flex } from '../../motor/texto';
import { RetratoDoJogador17 } from '../avatar/RetratoDoJogador17'; // VIDA 66: a tatuagem do rosto aparece em todo retrato do jogador
import { anosDaBiografia, dinheiroCurto, rotuloDe } from '../apresentar';
import { importancia } from '../../motor/sistemas/vinculos';
import { situacaoAfetiva } from '../leitura';
import { netosEmPalavras58, retrospectiva } from '../../motor/sistemas/retrospectiva';
import { trajetoriasDaVida } from '../../motor/sistemas/legado';
import { oficioDaVida55 } from '../../motor/v55/legado/legado55';
import { comoEstava55 } from '../../motor/v55/legado/fim55';
import { filhosDaVida55, herancaDoFim, oQueFicou } from '../../motor/sistemas/sucessao';
import { fim57 } from '../../motor/v57/dinheiro/contas57';
import { ContinuarFamilia, PartilhaDoLegado } from './Legado';
import { useState } from 'react';
import { marcaDev57 } from '../../motor/v57/dev/marca57';
import { emNumeros57 } from '../../motor/v57/fim/ficou57';
import { sobDemanda } from '../util/sobDemanda';

/** VIDA 12.5: a Retrospectiva (o álbum da vida) também no fim, sob demanda. */
const Retrospectiva = sobDemanda(() => import('../jogo/Retrospectiva').then(m => m.Retrospectiva));
/** VIDA 52: o cartão da vida para compartilhar (a imagem feita no aparelho), sob demanda. */
const CartaoDaVida52 = sobDemanda(() => import('../v52/CartaoDaVida52').then(m => m.CartaoDaVida52));

/** VIDA 69: o "E se?" (a outra vida ao lado da real), sob demanda. */
const ESe69 = sobDemanda(() => import('../v69/ESe69').then(m => m.ESe69));

export function Fim({ vida, c }: { vida: Vida; c: ControleVida }) {
  entrarNaVida(vida);
  const [verRetro, setVerRetro] = useState(false);
  const i = idade(vida);
  const g = vida.eu.tratamento ?? vida.eu.genero;
  const osFilhos = filhosDaVida55(vida);
  const empregos = [...vida.trabalho.historico.map(h => h.ocupacaoId), ...(vida.trabalho.atual ? [vida.trabalho.atual.ocupacaoId] : [])];
  const principal = oficioDaVida55(vida, trajetoriasDaVida(vida));
  // O que a pessoa foi fora do emprego (a escola de samba, a torcida, a empresa): também é a vida dela.
  const tambem = trajetoriasDaVida(vida).filter(t => ['samba', 'torcida', 'empresa', 'cinema'].includes(t.area)).sort((a, b) => b.peso - a.peso).slice(0, 3);
  const cidades = new Set(vida.biografia.filter(e => e.tema === 'lugar' && /mudou-se/i.test(e.texto)).map(e => e.texto));
  // Quem mais pesava na vida (papel, afeto, casa, anos, história), não só quem era parente.
  const perto = vinculosVivos(vida).filter(x => !x.p.especie && x.p.nome && importancia(vida, x.p, x.vin) >= 20).sort((a, b) => importancia(vida, b.p, b.vin) - importancia(vida, a.p, a.vin)).slice(0, 8);
  const tracos = tracosMarcantes(vida);
  const anos = anosDaBiografia(vida, false);
  const estado55 = comoEstava55(vida);
  const trajetorias = trajetoriasDaVida(vida).filter(t => t.area !== 'formacao').sort((a, b) => b.peso - a.peso);
  return (
    <div className="fim">
      <header className="fim__cabeca">
        <p className="fim__olho">{vida.linhagem?.geracoes.length ? `Sua vida · ${vida.linhagem.geracoes.length + 1}ª geração` : 'Sua vida'}</p>
        <RetratoDoJogador17 vida={vida} visual={vida.eu.visual} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? "eu"} tamanho={140} rotulo={vida.eu.nome} />
        <h1 className="fim__nome">{vida.eu.nome} {vida.eu.sobrenome}</h1>
        <p className="fim__datas">{anoDe(vida.eu.tNasc)} — {anoDe(vida.t)}</p>
        <p className="fim__causa">{flex(g, 'Nascido', 'Nascida', 'Nascide')} em {nomeLugar(vida.eu.municipioNatal)}. Morreu aos {i} anos, {vida.morte?.causa}, em {nomeLugar(vida.moradia.municipioId)}.</p>
      </header>
      <CartaoDaVida52 vida={vida} />
      {/* VIDA 57 · fase 18: o link desta vida (o resumo vai dentro do endereço). */}
      {vida.rapido57 && vida.rapido57.anos > 0 && <p className="nota" data-rapida57={vida.rapido57.anos}>Vida jogada no modo rápido: {vida.rapido57.anos} {vida.rapido57.anos === 1 ? 'ano andou sozinho' : 'anos andaram sozinhos'}, com {vida.rapido57.paradas} {vida.rapido57.paradas === 1 ? 'parada' : 'paradas'} para decidir.</p>}
      {vida.rapido57?.auto && vida.rapido57.auto.length > 0 && (
        <details className="nota" data-rapida57-auto={vida.rapido57.auto.length}>
          <summary>O modo rápido resolveu {vida.rapido57.auto.length === 1 ? 'uma decisão pequena' : `${vida.rapido57.auto.length} decisões pequenas`} sozinho</summary>
          <ul>{vida.rapido57.auto.map((a, k) => <li key={k}>{a.titulo}: {a.escolha}</li>)}</ul>
        </details>
      )}
      <Compartilhar57 vida={vida} />
      <section className="fim__marcas" aria-labelledby="fim-marcas">
        <h2 id="fim-marcas">O que marcou esta vida</h2>
        <ul>{retrospectiva(vida).map((t, k) => <li key={k}>{t}</li>)}</ul>
      </section>
      <LegadoDaAjuda vida={vida} />
      <section className="fim__legado" aria-labelledby="fim-ficou">
        <h2 id="fim-ficou">O que ficou</h2>
        <ul className="fim__ficou">
          {oQueFicou(vida).map((t, k) => <li key={k}>{t}</li>)}
          {trajetorias.slice(0, 4).map(t => <li key={t.id}>{t.titulo} · {t.periodo}{t.resumo ? ` — ${t.resumo}` : ''}</li>)}
        </ul>
        <h3>A partilha</h3>
        <PartilhaDoLegado vida={vida} c={c} />
      </section>
      {!vida.morte?.encerrada && (
        <section className="fim__decisao" aria-labelledby="fim-decisao">
          <h2 id="fim-decisao">E agora</h2>
          <p className="legado__nota">A vida de {vida.eu.nome} terminou. A da família pode continuar.</p>
          <h3>Continuar a família</h3>
          <ContinuarFamilia vida={vida} c={c} />
          <h3>Ou</h3>
          <button type="button" className="botao botao--secundario" onClick={() => c.encerrar()}>Encerrar esta história</button>
        </section>
      )}
      <ESe69 vida={vida} />
      <section className="fim__resumo">
        <h2>Em números</h2>
        <ul>
          <li>{vida.educacao.concluidos.length ? `Estudou ${vida.educacao.concluidos.map(c => c.nome).join(', ')}.` : `Escolaridade: ${rotuloEscolaridade(vida, vida.educacao.escolaridade)}.`}</li>
          <li>{principal ? `Viveu sobretudo como ${principal}.` : empregos.length === 0 ? 'Nunca teve emprego fixo.' : ''}</li>
          {tambem.map(t => <li key={t.id}>{t.titulo} ({t.periodo}): {t.resumo}</li>)}
          {/* VIDA 58: a mesma contagem de "O que marcou esta vida" (só quem ficou, netos e bisnetos à parte, com o gênero). */}
          <li>{osFilhos.texto}.{netosEmPalavras58(vida) ? ` Ficaram ${netosEmPalavras58(vida)}.` : ''}</li>
          {situacaoAfetiva(vida) && <li>Ao fim, {situacaoAfetiva(vida)}.</li>}
          {cidades.size > 0 && <li>Mudou de cidade {cidades.size === 1 ? 'uma vez' : `${cidades.size} vezes`}.</li>}
          <li>{textoDaHeranca(vida)}</li>
          {/* VIDA 57 · fechamento: o que os sistemas novos deixaram nesta vida (a estrada, as viagens, o testamento, a velhice, a fé, a cidade). */}
          {emNumeros57(vida).map((t, k) => <li key={`n57-${k}`} data-novo57>{t}</li>)}
          {marcaDev57(vida) && <li data-dev57>{marcaDev57(vida)}</li>}
          {tracos.length > 0 && <li>Quem conviveu {flex(g, 'lembra dele', 'lembra dela', 'lembra delu')} como {tracos.join(', ').replace(/, ([^,]*)$/, ' e $1')}.</li>}
        </ul>
        {perto.length > 0 && (
          <>
            <h2>Quem ficou</h2>
            <ul className="fim__pessoas">
              {perto.map(({ p, vin }) => <li key={p.id}>{p.nome} — {rotuloDe(vida, p, vin).replace(/^(seu|sua|sue) /, '')}</li>)}
            </ul>
          </>
        )}
      </section>
      <section className="fim__estado55" aria-labelledby="fim-estado">
        <h2 id="fim-estado">Como estava no fim</h2>
        <dl className="fim-medidas55">
          {estado55.medidas.map(m => <div key={m.id}><dt>{m.rotulo}</dt><dd><strong>{m.texto}</strong><span className="fim-medidas55__trilho" aria-hidden><span style={{ width: `${m.valor}%` }} /></span></dd></div>)}
        </dl>
        <h3>Conquistas</h3>
        {estado55.conquistas.length ? <ul>{estado55.conquistas.map((t, k) => <li key={k}>{t}</li>)}</ul> : <p className="nota">Nenhum objetivo marcado foi cumprido e não houve prêmio nem título. O que ficou está acima.</p>}
      </section>
      <section className="fim__retrospectiva" aria-labelledby="fim-retro">
        <h2 id="fim-retro">Retrospectiva</h2>
        {verRetro ? <Retrospectiva vida={vida} /> : <button type="button" className="botao" onClick={() => setVerRetro(true)}>Abrir o álbum da vida</button>}
      </section>
      <section className="fim__biografia">
        <h2>Uma vida</h2>
        {anos.map(a => (
          <div key={a.idade} className="fim__ano">
            <span className="fim__ano-idade">{a.idade === 0 ? a.calendario : <>{a.idade} <small>{a.calendario}</small></>}</span>
            <div>{a.entradas.map(e => <p key={e.id} className={`fim__entrada fim__entrada--${e.relevancia}`}>{e.texto}</p>)}</div>
          </div>
        ))}
      </section>
      {/* VIDA 58: a tela final tem saída desde o começo (antes, só depois de encerrar a história). */}
      {!vida.morte?.encerrada && <div className="fim__acoes" data-saida58>
        <button type="button" className="botao botao--secundario" onClick={() => c.setTela('inicio')}>← Voltar ao início (esta vida fica guardada)</button>
      </div>}
      {vida.morte?.encerrada && <div className="fim__acoes">
        <button type="button" className="botao botao--principal" onClick={() => { c.recomecar(); c.setTela('criacao'); }}>Viver outra vida</button>
        <button type="button" className="botao botao--secundario" onClick={() => { c.recomecar(); }}>Voltar ao início</button>
      </div>}
    </div>
  );
}

/** O que ficou, em palavras (ATT 4 aprofunda a apresentação). */
function textoDaHeranca(vida: Vida): string {
  const h = herancaDoFim(vida);
  // VIDA 57: "deixou" é o que as pessoas receberam (o mesmo número da partilha, logo abaixo) — antes, era o que havia
  // antes do imposto e das custas, e os nomes vinham de uma lista à parte.
  const f = fim57(vida);
  const liq = f.deixou;
  if (liq <= 1000) return patrimonio(vida) < -1000 || f.naoCoberto > 0 ? 'As dívidas foram pagas com o que havia; não sobrou herança.' : 'Não deixou bens.';
  const meeiro = new Set(h.partes.filter(p => p.meacao).map(p => p.pessoaId));
  const unicos = f.paraQuem.map(p => `${vida.pessoas[p.pessoaId]?.nome ?? 'alguém'}${meeiro.has(p.pessoaId) ? ' (a metade do que construíram juntos, e mais uma parte)' : ''}`);
  const bens = [...new Set(h.partes.flatMap(p => p.bens ?? []))];
  const custos = f.custos > 0 ? ` Havia ${dinheiroCurto(f.havia)}${f.dividasPagas > 0 ? `; ${dinheiroCurto(f.dividasPagas)} pagaram as dívidas` : ''}; ${dinheiroCurto(f.custos)} foram do imposto e das custas.` : '';
  return `Deixou ${dinheiroCurto(liq)}${bens.length ? ` — ${bens.slice(0, 3).join(', ')}` : ''}${unicos.length ? `, para ${unicos.slice(0, 4).join(', ').replace(/, ([^,]*)$/, ' e $1')}` : f.doacao ? `, para ${f.doacao.destino}` : ''}.${custos}`;
}
