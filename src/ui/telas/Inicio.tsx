import { lazy, Suspense } from 'react';
import { BaixarApp } from './BaixarApp';
import { modoDev57 } from '../v57/modoDev57';
import type { ControleVida } from '../useVida';
import { SeletorTema } from '../SeletorTema';
import { DESAFIOS70 } from '../../motor/dados/desafios70';
import { CONQUISTAS76 } from '../../motor/dados76/conquistas76';

const Dev57 = lazy(() => import('../v57/Dev57'));

/** A primeira tela abre sem o motor (que chega num pacote à parte): até ele chegar, os botões esperam. */
export function Inicio({ c }: { c: ControleVida }) {
  const est: { vidasJogadas: number; desbloqueios?: string[]; conquistas76?: Record<string, unknown> } = c.estatisticas ?? { vidasJogadas: 0 };
  // VIDA 31: a abertura do app — à esquerda (em cima, no celular) a marca e a frase; à direita, o que fazer: continuar a
  // vida salva (num cartão), nascer de novo, as vidas passadas, importar; embaixo, a aparência e o app para Android.
  return (
    <div className="inicio inicio31">
      <section className="inicio31__marca-bloco" aria-label="VIDA">
        <span className="inicio31__bolhas" aria-hidden><i /><i /><i /><i /><i /></span>
        <h1 className="inicio__marca">VIDA</h1>
        <p className="inicio__frase">Você não escolhe tudo o que acontece na sua vida.<br />Escolhe o que fazer com a vida que aconteceu com você.</p>
        <ul className="inicio31__selos" aria-label="O que tem no jogo">
          <li>Do nascimento à velhice</li><li>Carreiras, amores, família</li><li>Brasil e o mundo, de 1900 a hoje</li>
        </ul>
      </section>
      <section className="inicio31__painel">
        <div className="inicio__miolo">
          {!c.pronto && <p className="nota" role="status">Carregando…</p>}
          {/* VIDA 56 · fase 9: os três espaços. Cada um guarda uma vida inteira; trocar de espaço não apaga nada. */}
          <div className="espacos56" role="group" aria-label="Os três espaços de save: cada um guarda uma vida diferente">
            {[1, 2, 3].map(n => {
              const emUso = n === c.espaco;
              const guardado = c.espacos[n - 1];
              const r = emUso ? (c.pronto ? (c.salva ? { ...guardado, ...c.salva } : null) : guardado) : guardado;
              // VIDA 58: enquanto o jogo carrega, o espaço não diz "Espaço vazio" nem responde ao toque (antes, um toque
              // rápido num espaço que ainda não tinha sido lido podia levar a nascer por cima de uma vida guardada).
              if (!c.pronto) return (
                <button key={n} type="button" className="espacos56__um espacos56__um--carregando" disabled aria-busy="true" data-espaco56={n} data-carregando58>
                  <span className="espacos56__rotulo">Vida {n}</span>
                  <strong className="espacos56__nome">{guardado ? guardado.nome : 'Carregando…'}</strong>
                  <span className="espacos56__onde"> </span>
                </button>
              );
              return (
                <button key={n} type="button" className={`espacos56__um${emUso ? ' espacos56__um--em-uso' : ''}`} aria-pressed={emUso} data-espaco56={n} data-cheio56={r ? 1 : 0} onClick={() => c.escolherEspaco(n)}>
                  <span className="espacos56__rotulo">Vida {n}{emUso ? ' · em uso' : ''}</span>
                  <strong className="espacos56__nome">{r ? (r.ilegivel ? r.nome : `${r.nome}${r.morta ? ' (legado)' : `, ${r.idade} ${r.idade === 1 ? 'ano' : 'anos'}`}`) : 'Espaço vazio'}</strong>
                  <span className="espacos56__onde">{r ? [r.lugar, r.ano].filter(Boolean).join(' · ') || ' ' : 'nascer aqui'}</span>
                </button>
              );
            })}
          </div>
          <p className="nota espacos56__nota">Toque num espaço para jogar nele. A vida dos outros espaços continua guardada, do jeito que você deixou.</p>
          {c.pronto && <div className="inicio__acoes">
            {c.salva && (
              <div className="inicio31__salva">
                <span className="inicio31__salva-rotulo">{c.salva.morta ? 'O legado' : 'A sua vida'}</span>
                <strong className="inicio31__salva-nome">{c.salva.nome}{c.salva.morta ? '' : `, ${c.salva.idade} ${c.salva.idade === 1 ? 'ano' : 'anos'}`}</strong>
                <button type="button" className="botao botao--principal" onClick={c.continuar}>{c.salva.morta ? `Voltar ao legado de ${c.salva.nome}` : `Continuar a vida de ${c.salva.nome}, ${c.salva.idade} ${c.salva.idade === 1 ? 'ano' : 'anos'}`}</button>
              </div>
            )}
            <button type="button" className={`botao ${c.salva ? 'botao--secundario' : 'botao--principal'}`} onClick={() => c.setTela('criacao')}>Nascer de novo</button>
            {/* VIDA 70: as Vidas Desafio (no lugar do desafio da semana). */}
            <button type="button" className="botao botao--secundario" onClick={() => c.setTela('desafios')}>Vidas Desafio{est.desbloqueios?.length ? ` (${est.desbloqueios.length} de ${DESAFIOS70.length} cumpridas)` : ''}</button>
            {/* VIDA 76: as conquistas, de todas as vidas deste aparelho. */}
            <button type="button" className="botao botao--secundario" onClick={() => c.setTela('conquistas')}>Conquistas ({Object.keys(est.conquistas76 ?? {}).length} de {CONQUISTAS76.length})</button>
            {c.salva && !c.salva.morta && <p className="nota" data-substitui56>Nascer de novo na Vida {c.espaco} substitui {c.salva.nome}. {c.espacos.some((x, k) => !x && k !== c.espaco - 1) ? 'Para guardar as duas, escolha antes um espaço vazio.' : 'Os três espaços estão ocupados.'}</p>}
            {est.vidasJogadas > 0 && <button type="button" className="botao botao--discreto" onClick={() => c.setTela('vidas')}>Vidas passadas ({est.vidasJogadas})</button>}
            {/* VIDA 71: guardar tudo num arquivo ou trazer de outro aparelho (inclui o arquivo de uma vida só). */}
            <button type="button" className="botao botao--discreto" onClick={() => c.setTela('copia')}>Cópia de tudo: guardar ou trazer</button>
          </div>}
          {/* VIDA 57 · fase 4: o modo dev, só com ?dev=1 no endereço. */}
          {modoDev57() && <Suspense fallback={null}><Dev57 c={c} /></Suspense>}
          {c.avisoSave && <p className="nota inicio__aviso" role="status">{c.avisoSave} <button type="button" className="botao botao--discreto" onClick={() => c.setAvisoSave(null)}>Entendi</button></p>}
        </div>
        <SeletorTema compacto />
        <BaixarApp />
        <p className="inicio__rodape">Um simulador de vida nascido no Brasil — e agora com o mundo inteiro por onde viver. Tudo fica salvo neste aparelho, e funciona sem internet depois da primeira visita — e dá para levar tudo para outro aparelho com a Cópia de tudo.</p>
      </section>
    </div>
  );
}
