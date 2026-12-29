import { telaNaCarga59, useTelas58 } from './v58/historico58';
import { useEffect, useRef, useState } from 'react';
import { deveMostrarNovidades, marcarNovidadesVistas } from './novidadesVersao';
import { Novidades } from './janelaDeNovidades';
import { useVida } from './useVida';
import { Inicio } from './telas/Inicio';
import { acompanhar, sobDemanda } from './util/sobDemanda';
import { carregarMotor } from './motor';
import { LimiteDeErro } from './LimiteDeErro';
import { AvisoAtualizacao } from './pwa/AvisoAtualizacao';
import { AvisoConquista76 } from './v76/AvisoConquista76';
import { AvisoApp71 } from './pwa/AvisoApp71';
import { PortaDoLink57 } from './v57/VidaLida57';

// O jogo, a criação e as vidas passadas chegam sob demanda (pacotes à parte): a primeira tela é só a inicial.
const Criacao = sobDemanda(() => import('./telas/Criacao').then(m => m.Criacao));
const Jogo = sobDemanda(() => import('./telas/Jogo').then(m => m.Jogo));
const Desafios70 = sobDemanda(() => import('./v70/Desafios70').then(m => m.Desafios70));
const Premio70 = sobDemanda(() => import('./v70/NoDesafio70').then(m => m.Premio70));
const Conquistas76 = sobDemanda(() => import('./v76/Conquistas76').then(m => m.Conquistas76));
const Copia71 = sobDemanda(() => import('./v71/Copia71').then(m => m.Copia71));
const Vidas = sobDemanda(() => import('./telas/Vidas').then(m => m.Vidas));
import { FiguraSobDemanda } from './avatar/figuraSobDemanda';


/** Busca tudo o que a vida vai pedir (o motor e as telas) — logo depois da primeira tela. */
export function precarregar(): Promise<unknown> {
  // 12.4.1: a figura de corpo inteiro (Você · Aparência, as lojas de roupa) também, para não piscar "Carregando…".
  // HOTFIX 11.5.1: a busca e os segmentos de Compras (pacotes à parte), para a aba abrir sem "Carregando…".
  // VIDA 57: a parte Fama de Você (com o nome e os contratos), para abrir sem "Carregando…".
  return acompanhar(Promise.all([import('./jogo/Fama13'), import('./v57/Nome57'), carregarMotor(), Criacao.precarregar(), Jogo.precarregar(), Vidas.precarregar(), FiguraSobDemanda.precarregar(), import('./jogo/Compras').then(m => m.precarregarCompras()), import('./jogo/Estudos').then(m => m.precarregarEstudos129()), import('./v31/trajetoriaSobDemanda').then(m => m.Trajetoria31.precarregar())]));
}

export function App() {
  // VIDA 57 · fase 18: o endereço trouxe uma vida para ler (o link de alguém): ela abre no lugar do jogo, só para leitura,
  // e o jogo (o motor, a vida salva) só é buscado quando a pessoa pede para jogar a dela.
  return <PortaDoLink57><AppDoJogo /></PortaDoLink57>;
}

function AppDoJogo() {
  const c = useVida();
  useEffect(() => { void precarregar(); }, []);
  // VIDA 58 · fase 14: as telas no histórico do navegador (voltar da criação ou do jogo cai no início, não fora do site).
  useTelas58(c.tela, c.setTela as (t: never) => void, t => t !== 'jogo' || !!c.vida);
  // VIDA 59: recarregar a página dentro do jogo reabre a vida (antes, caía sempre na tela inicial).
  const retomou = useRef(false);
  useEffect(() => {
    if (retomou.current || !c.pronto) return;
    retomou.current = true;
    if (telaNaCarga59() === 'jogo' && c.salva && c.tela === 'inicio') c.continuar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [c.pronto]);
  const [novidades, setNovidades] = useState(deveMostrarNovidades);
  // Nunca por cima de uma decisão, de um resultado ou da criação: espera a vida ficar livre.
  const ocupado = c.tela === 'criacao' || (c.tela === 'jogo' && (!!c.vida?.momento || !!c.vida?.desfecho13 || !!c.resultado));
  return (
    <div className="app">
      <LimiteDeErro chave={`${c.tela}:${c.vida?.t ?? ''}`} inteira>
      {c.tela === 'inicio' && <Inicio c={c} />}
      {c.tela === 'criacao' && <Criacao c={c} />}
      {c.tela === 'jogo' && c.vida && <Jogo c={c} />}
      {c.tela === 'vidas' && <Vidas c={c} />}
      {c.tela === 'desafios' && <Desafios70 c={c} />}
      {c.tela === 'copia' && <Copia71 c={c} />}
      {c.tela === 'conquistas' && <Conquistas76 c={c} />}
      </LimiteDeErro>
      {novidades && !ocupado && <Novidades aoFechar={() => { marcarNovidadesVistas(); setNovidades(false); }} />}
      {c.premio70 && c.tela === 'jogo' && !c.vida?.momento && !c.vida?.desfecho13 && !c.resultado && <Premio70 peca={c.premio70} aoFechar={c.fecharPremio70} />}
      <AvisoAtualizacao />
      {c.tela === 'inicio' && <AvisoApp71 aoVer={() => c.setTela('copia')} />}
      <div className="avisos" aria-live="polite">
        {/* VIDA 76: nunca por cima de uma decisão nem de outro prêmio: espera a vida ficar livre. */}
        {c.conquistas76.length > 0 && c.tela === 'jogo' && !ocupado && !c.premio70 && !novidades && <AvisoConquista76 ids={c.conquistas76} aoFechar={c.fecharConquistas76} />}
        {c.aviso && <p key={c.aviso.id} className={`aviso aviso--${c.aviso.tom}`}>{c.aviso.quem && <strong className="aviso__quem">{c.aviso.quem}</strong>}{c.aviso.texto}</p>}
      </div>
    </div>
  );
}
