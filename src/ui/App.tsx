import { useEffect, useState } from 'react';
import { deveMostrarNovidades, marcarNovidadesVistas } from './novidadesVersao';
import { Novidades } from './janelaDeNovidades';
import { useVida } from './useVida';
import { Inicio } from './telas/Inicio';
import { sobDemanda } from './util/sobDemanda';
import { carregarMotor } from './motor';
import { LimiteDeErro } from './LimiteDeErro';
import { AvisoAtualizacao } from './pwa/AvisoAtualizacao';

// O jogo, a criação e as vidas passadas chegam sob demanda (pacotes à parte): a primeira tela é só a inicial.
const Criacao = sobDemanda(() => import('./telas/Criacao').then(m => m.Criacao));
const Jogo = sobDemanda(() => import('./telas/Jogo').then(m => m.Jogo));
const Vidas = sobDemanda(() => import('./telas/Vidas').then(m => m.Vidas));
import { FiguraSobDemanda } from './avatar/figuraSobDemanda';


/** Busca tudo o que a vida vai pedir (o motor e as telas) — logo depois da primeira tela. */
export function precarregar(): Promise<unknown> {
  // 12.4.1: a figura de corpo inteiro (Você · Aparência, as lojas de roupa) também, para não piscar "Carregando…".
  // HOTFIX 11.5.1: a busca e os segmentos de Compras (pacotes à parte), para a aba abrir sem "Carregando…".
  return Promise.all([carregarMotor(), Criacao.precarregar(), Jogo.precarregar(), Vidas.precarregar(), FiguraSobDemanda.precarregar(), import('./jogo/Compras').then(m => m.precarregarCompras()), import('./jogo/Estudos').then(m => m.precarregarEstudos129()), import('./v31/trajetoriaSobDemanda').then(m => m.Trajetoria31.precarregar())]);
}

export function App() {
  const c = useVida();
  useEffect(() => { void precarregar(); }, []);
  const [novidades, setNovidades] = useState(deveMostrarNovidades);
  // Nunca por cima de uma decisão, de um resultado ou da criação: espera a vida ficar livre.
  const ocupado = c.tela === 'criacao' || (c.tela === 'jogo' && (!!c.vida?.momento || !!c.resultado));
  return (
    <div className="app">
      <LimiteDeErro chave={`${c.tela}:${c.vida?.t ?? ''}`} inteira>
      {c.tela === 'inicio' && <Inicio c={c} />}
      {c.tela === 'criacao' && <Criacao c={c} />}
      {c.tela === 'jogo' && c.vida && <Jogo c={c} />}
      {c.tela === 'vidas' && <Vidas c={c} />}
      </LimiteDeErro>
      {novidades && !ocupado && <Novidades aoFechar={() => { marcarNovidadesVistas(); setNovidades(false); }} />}
      <AvisoAtualizacao />
      <div className="avisos" aria-live="polite">
        {c.aviso && <p key={c.aviso.id} className={`aviso aviso--${c.aviso.tom}`}>{c.aviso.quem && <strong className="aviso__quem">{c.aviso.quem}</strong>}{c.aviso.texto}</p>}
      </div>
    </div>
  );
}
