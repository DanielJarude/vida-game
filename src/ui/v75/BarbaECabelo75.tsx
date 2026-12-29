/**
 * VIDA 75 · BARBA E CABELO: o rosto grande no alto, mudando a cada toque, e uma parte por vez (o corte, a cor e o fio, a
 * barba, a maquiagem). Os cortes vêm separados por comprimento, cada um desenhado no próprio rosto. Nada muda antes de
 * "Mudar o visual" (a mesma ação de sempre: `aparencia`).
 */
import { useState, type ReactNode } from 'react';
import type { Vida, Visual } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import type { MudancaVisual } from '../../motor/sistemas/estilo';
import { BARBAS, BARBAS_COM_BIGODE, NOME_COR, type CORTES } from '../../motor/dados/estilo';
import { BIGODES_73 } from '../../motor/dados/aparencia73';
import { grupoDoCorte75, type GrupoDeCorte75 } from '../../motor/dados/aparencia75';
import { idade } from '../../motor/nucleo';
import { BotaoAcao, Escolha } from '../comum';
import { CABELO, Retrato } from '../avatar/Retrato';
import { RetratoDoJogador17 } from '../avatar/RetratoDoJogador17';
import './barbaECabelo75.css';

const BIGODES = new Set(['bigode', 'bigodao', 'bigode_fino', 'bigode_guidao', 'ferradura', 'chevron', 'morsa', ...BIGODES_73]);
const GRUPOS: { id: GrupoDeCorte75; rotulo: string }[] = [{ id: 'curto', rotulo: 'Curtos' }, { id: 'medio', rotulo: 'Médios' }, { id: 'longo', rotulo: 'Longos' }, { id: 'preso', rotulo: 'Presos e tranças' }];
/** "Undercut (lados raspados, topo longo)" → o nome e a explicação. */
const partes = (nome: string): [string, string] => { const k = nome.match(/^(.*?) \((.*)\)$/); return k ? [k[1], k[2][0].toUpperCase() + k[2].slice(1)] : [nome, '']; };
type Set75 = (k: keyof MudancaVisual, x: string | boolean | undefined, atual: unknown) => void;
type Parte = 'corte' | 'fio' | 'barba' | 'maquiagem';

export function BarbaECabelo75({ vida, agir, m, set, desfazer, previa, cortes, cores, natural, tipos, tipoAtual, tipoNatural, barba, decide, mechas, maquiagem, corpo, avisos }: {
  vida: Vida; agir: (a: Acao) => boolean; m: MudancaVisual; set: Set75; desfazer: () => void; previa: Visual;
  cortes: typeof CORTES; cores: string[]; natural: string; tipos: { id: string; nome: string; nota: string }[]; tipoAtual: string; tipoNatural: string;
  barba: boolean; decide: boolean; mechas: ReactNode; maquiagem: ReactNode; corpo: ReactNode; avisos: ReactNode;
}) {
  const i = idade(vida), vis = vida.eu.visual, semente = vida.eu.semente ?? 'eu', genero = vida.eu.genero;
  const [parte, setParte] = useState<Parte>('corte');
  const corteId = (m.cabelo as string | undefined) ?? vis.cabelo, barbaAtual = vis.barba ?? 'nenhuma', barbaId = (m.barba as string | undefined) ?? barbaAtual;
  const doCorte = cortes.find(c => c.id === corteId);
  const [grupo, setGrupo] = useState<GrupoDeCorte75>(doCorte ? grupoDoCorte75(doCorte) : 'curto');
  const [pelo, setPelo] = useState<'barbas' | 'bigodes' | 'cor'>(BIGODES.has(barbaAtual) ? 'bigodes' : 'barbas');
  const mudou = Object.keys(m).length > 0;
  const [nome, nota] = partes(doCorte?.nome ?? 'O seu cabelo');
  const rosto = (v: Visual, t: number) => <Retrato visual={v} genero={genero} idade={i} semente={vida.eu.semente ?? 'eu'} tamanho={t} />;
  const grade = (rotulo: string, l: { id: string; nome: string }[], valor: string, k: 'cabelo' | 'barba', atual: string) => (
    <div className="bc75__grade" role="radiogroup" aria-label={rotulo}>
      {l.map(o => (
        <button key={o.id} type="button" role="radio" aria-checked={o.id === valor} aria-label={o.nome} className="bc75__opcao" onClick={() => set(k, o.id, atual)}>
          <span aria-hidden="true">{rosto({ ...previa, [k]: o.id === 'nenhuma' ? undefined : o.id }, 72)}</span>
          <span className="bc75__nome" aria-hidden="true">{partes(o.nome)[0]}</span>
        </button>
      ))}
    </div>
  );
  const bolinhas = (rotulo: string, k: 'corCabelo' | 'corBarba', l: string[], valor: string, atual: string) => (
    <div className="bc75__bloco">
      <h4 className="campo__rotulo">{rotulo}</h4>
      <div className="bc75__cores" role="radiogroup" aria-label={rotulo}>
        {l.map(c => (
          <button key={c} type="button" role="radio" aria-checked={c === valor} className="bc75__cor" onClick={() => set(k, c, atual)}>
            <i aria-hidden="true" style={{ background: CABELO[c === 'igual' ? previa.corCabelo : c] ?? '#8a8a8a' }} />
            {c === 'igual' ? 'Igual à do cabelo' : `${(NOME_COR[c] ?? c).replace(' (tinta)', '')}${k === 'corCabelo' && c === natural ? ' (natural)' : ''}`}
          </button>
        ))}
      </div>
    </div>
  );
  const abas: { id: Parte; rotulo: string }[] = [{ id: 'corte', rotulo: 'Corte' }, { id: 'fio', rotulo: 'Cor e fio' }, ...(barba ? [{ id: 'barba' as const, rotulo: 'Barba' }] : []), ...(decide ? [{ id: 'maquiagem' as const, rotulo: 'Maquiagem' }] : [])];
  const tipoEscolhido = tipos.find(t => t.id === ((m.textura as string | undefined) ?? tipoAtual));
  const corDaBarba = (m.corBarba as string | undefined) ?? vis.corBarba ?? 'igual';
  return (
    <div className="bc75">
      <div className="bc75__palco">
        <div className="bc75__rosto">
          <RetratoDoJogador17 vida={vida} visual={previa} genero={genero} idade={i} semente={semente} tamanho={132} rotulo={mudou ? 'Como ficaria' : 'O seu rosto hoje'} />
          {mudou && <span className="bc75__antes"><RetratoDoJogador17 vida={vida} visual={vis} genero={genero} idade={i} semente={semente} tamanho={38} rotulo="Antes" /><span aria-hidden="true">antes</span></span>}
        </div>
        <div className="bc75__diz">
          <h3>{nome}</h3>
          {nota && <p>{nota}</p>}
          {barba && <p>{barbaId === 'nenhuma' ? 'Sem barba' : `Barba: ${partes(BARBAS.find(b => b.id === barbaId)?.nome ?? '')[0].toLowerCase()}`}</p>}
          {mudou ? (
            <div className="bc75__acoes">
              <BotaoAcao vida={vida} acao={{ tipo: 'aparencia', mudanca: m }} agir={agir} variante="principal" aoAgir={desfazer}>{i < 13 ? 'Pedir esse corte' : 'Mudar o visual'}</BotaoAcao>
              <button type="button" className="botao botao--discreto" onClick={desfazer}>Desfazer</button>
            </div>
          ) : <p>Toque numa opção para ver no seu rosto.</p>}
        </div>
      </div>
      <Escolha rotulo="O que mudar" valor={parte} aoMudar={setParte} opcoes={abas} />
      {parte === 'corte' && <><div className="bc75__filtro"><Escolha rotulo="Comprimento" valor={grupo} aoMudar={setGrupo} opcoes={GRUPOS} /></div>{grade('Corte', cortes.filter(c => grupoDoCorte75(c) === grupo), corteId, 'cabelo', vis.cabelo)}</>}
      {parte === 'fio' && <>
        <div className="bc75__bloco">
          <h4 className="campo__rotulo">Tipo de cabelo</h4>
          <div className="bc75__grade bc75__grade--fio" role="radiogroup" aria-label="Tipo de cabelo">
            {tipos.map(t => (
              <button key={t.id} type="button" role="radio" aria-checked={t.id === tipoEscolhido?.id} className="bc75__opcao" onClick={() => set('textura', t.id, tipoAtual)}>
                <span aria-hidden="true">{rosto({ ...previa, textura: t.id }, 56)}</span><span className="bc75__nome">{t.nome}{t.id === tipoNatural ? ' (natural)' : ''}</span>
              </button>
            ))}
          </div>
          <p className="nota">{tipoEscolhido?.nota}{m.textura && m.textura !== tipoNatural ? '. É química no salão; o natural volta quando quiser.' : ''}</p>
        </div>
        {bolinhas('Cor do cabelo', 'corCabelo', [...new Set([vis.corCabelo, ...cores])], (m.corCabelo as string | undefined) ?? vis.corCabelo, vis.corCabelo)}
        {mechas}
      </>}
      {parte === 'barba' && barba && <>
        <div className="bc75__filtro"><Escolha rotulo="Tipo de barba" valor={pelo} aoMudar={setPelo} opcoes={[{ id: 'barbas', rotulo: 'Barbas' }, { id: 'bigodes', rotulo: 'Só bigode' }, ...(decide && barbaId !== 'nenhuma' ? [{ id: 'cor' as const, rotulo: 'Cor' }] : [])]} /></div>
        {pelo !== 'cor' && BARBAS_COM_BIGODE.includes(barbaId) && <label className="marcar"><input type="checkbox" checked={(m.bigode ?? vis.bigode) !== false} onChange={e => set('bigode', e.target.checked ? undefined : false, vis.bigode === false ? false : undefined)} /> Com bigode</label>}
        {pelo === 'cor' && barbaId !== 'nenhuma' ? bolinhas('Cor da barba', 'corBarba', ['igual', ...cores], corDaBarba, vis.corBarba ?? 'igual')
          : grade('Barba', BARBAS.filter(b => b.id === 'nenhuma' || BIGODES.has(b.id) === (pelo === 'bigodes')), barbaId, 'barba', barbaAtual)}
      </>}
      {parte === 'maquiagem' && decide && maquiagem}
      {avisos}
      <details className="bc75__corpo"><summary>Ver de corpo inteiro</summary>{corpo}</details>
    </div>
  );
}
