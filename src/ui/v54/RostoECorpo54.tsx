/**
 * VIDA 54 · ROSTO E CORPO (nascer): escolher o que a pessoa não escolhe — a pele, a cor dos olhos e do cabelo, o tipo de
 * cabelo, o formato do rosto e dos olhos, o nariz, a boca, as sobrancelhas, o queixo, as orelhas, as sardas, a linha do
 * cabelo. Cada opção aparece em miniatura (o próprio rosto com aquele traço), por grupo; "sortear tudo" e "voltar ao
 * dos pais". O que se escolhe aqui é de nascença: vai para os genes e passa para os filhos.
 */
import { useState } from 'react';
import type { Genero, Visual } from '../../motor/tipos';
import { BOCAS, FORMAS_OLHOS, NARIZES, ROSTOS, SOBRANCELHAS, UNIVERSAIS } from '../../motor/sistemas/identidade';
import { TIPOS_DE_CABELO } from '../../motor/dados/estilo';
import { texturaDe } from '../avatar/cabelos';
import { CORES_CABELO, CORES_OLHOS, PELES } from '../../motor/pessoas';
import { Retrato } from '../avatar/Retrato';
import './vida54.css';

const COR_PELE: Record<string, string> = { p1: '#f3d7c2', p2: '#e9c09d', p3: '#d49f75', p4: '#b27b52', p5: '#8b5b3a', p6: '#5f3c27' };
const COR_CABELO: Record<string, string> = { preto: '#1c1917', castanho_escuro: '#35251c', castanho: '#563a28', castanho_claro: '#86603f', loiro: '#caa25e', ruivo: '#a24a27' };
const COR_OLHO: Record<string, string> = { castanho_escuro: '#2f1d14', castanho: '#553620', mel: '#86662b', verde: '#56764a', azul: '#4b75a0' };

const NOME: Record<string, string> = {
  amendoado: 'Amendoados', redondo: 'Redondos', caido: 'Caídos', puxado: 'Puxados',
  fino: 'Fino', medio: 'Médio', largo: 'Largo', arrebitado: 'Arrebitado', curvo: 'Aquilino', pequeno: 'Pequeno',
  fina: 'Fina', media: 'Média', cheia: 'Carnuda', grossa: 'Grossa',
  oval: 'Oval', quadrado: 'Quadrado', longo: 'Longo', coracao: 'Coração',
  pequenos: 'Pequenos', medios: 'Médios', grandes: 'Grandes', proximos: 'Próximos', afastados: 'Afastados',
  reta: 'Reta', arqueada: 'Arqueada', angulosa: 'Angulosa', estreita: 'Estreita', larga: 'Larga',
  suave: 'Suave', marcado: 'Marcado', coladas: 'Coladas', medias: 'Médias', de_abano: 'De abano',
  bico: 'Em bico', alta: 'Alta', nao: 'Sem', poucas: 'Poucas', muitas: 'Muitas',
  liso: 'Liso', ondulado: 'Ondulado', cacheado: 'Cacheado', crespo: 'Crespo',
  castanho_escuro: 'castanho-escuro', castanho: 'castanho', mel: 'mel', verde: 'verde', azul: 'azul', preto: 'preto', castanho_claro: 'castanho-claro', loiro: 'loiro', ruivo: 'ruivo'
};
const nome = (x: string) => NOME[x] ?? x;

interface Traco { campo: keyof Visual; rotulo: string; lista: readonly string[]; padrao: string }
const GRUPOS: { id: string; rotulo: string; tracos: Traco[] }[] = [
  { id: 'rosto', rotulo: 'Rosto', tracos: [
    { campo: 'rosto', rotulo: 'Formato do rosto', lista: ROSTOS, padrao: 'oval' },
    { campo: 'queixo', rotulo: 'Queixo', lista: UNIVERSAIS.queixo.lista, padrao: 'medio' },
    { campo: 'orelhas', rotulo: 'Orelhas', lista: UNIVERSAIS.orelhas.lista, padrao: 'medias' }
  ] },
  { id: 'olhos', rotulo: 'Olhos e sobrancelhas', tracos: [
    { campo: 'olhosForma', rotulo: 'Formato dos olhos', lista: FORMAS_OLHOS, padrao: 'amendoado' },
    { campo: 'olhosTam', rotulo: 'Tamanho dos olhos', lista: UNIVERSAIS.olhosTam.lista, padrao: 'medios' },
    { campo: 'olhosDist', rotulo: 'Distância entre os olhos', lista: UNIVERSAIS.olhosDist.lista, padrao: 'medios' },
    { campo: 'sobrancelha', rotulo: 'Sobrancelhas', lista: SOBRANCELHAS, padrao: 'media' },
    { campo: 'sobrancelhaForma', rotulo: 'Desenho das sobrancelhas', lista: UNIVERSAIS.sobrancelhaForma.lista, padrao: 'reta' }
  ] },
  { id: 'boca', rotulo: 'Nariz e boca', tracos: [
    { campo: 'nariz', rotulo: 'Nariz', lista: NARIZES, padrao: 'medio' },
    { campo: 'boca', rotulo: 'Lábios', lista: BOCAS, padrao: 'media' },
    { campo: 'bocaLarg', rotulo: 'Largura da boca', lista: UNIVERSAIS.bocaLarg.lista, padrao: 'media' }
  ] },
  { id: 'cabelo', rotulo: 'Cabelo e sardas', tracos: [
    { campo: 'linhaCabelo', rotulo: 'Linha do cabelo', lista: UNIVERSAIS.linhaCabelo.lista, padrao: 'reta' },
    { campo: 'sardas', rotulo: 'Sardas', lista: UNIVERSAIS.sardas.lista, padrao: 'nao' }
  ] }
];
const TODOS = GRUPOS.flatMap(g => g.tracos);

/** Um visual inteiro ao acaso (só os traços de nascença; o corte e a barba ficam). */
export function sortearRosto54(v: Visual, sorte: () => number = Math.random): Visual {
  const pick = <T,>(xs: readonly T[]) => xs[Math.floor(sorte() * xs.length)];
  const out: Visual = { ...v, pele: pick(PELES), corCabelo: pick(CORES_CABELO), olhos: pick(CORES_OLHOS), textura: pick(TIPOS_DE_CABELO).id };
  for (const t of TODOS) (out as unknown as Record<string, string>)[t.campo] = t.campo === 'sardas' ? (sorte() < 0.8 ? 'nao' : pick(t.lista)) : pick(t.lista);
  if (!out.calvicie) out.calvicie = 'nao';
  return out;
}

function Amostras({ rotulo, lista, valor, cor, aoMudar, redonda }: { rotulo: string; lista: string[]; valor: string; cor: Record<string, string>; aoMudar: (x: string) => void; redonda?: boolean }) {
  return (
    <>
      <p className="amostras__rotulo" aria-hidden="true">{rotulo}</p>
      <div className="amostras" role="radiogroup" aria-label={rotulo}>
        {lista.map(p => <button key={p} type="button" role="radio" aria-checked={valor === p} aria-label={`${rotulo}: ${nome(p).startsWith('p') && p.length === 2 ? `tom ${p.slice(1)}` : nome(p)}`} className={`amostra${redonda ? ' amostra--olho' : ''}${valor === p ? ' amostra--ativa' : ''}`} style={{ background: cor[p] }} onClick={() => aoMudar(p)} />)}
      </div>
    </>
  );
}

export function RostoECorpo54({ visual, genero, aoMudar, dosPais }: { visual: Visual; genero: Genero; aoMudar: (v: Visual) => void; dosPais?: Visual }) {
  const [grupo, setGrupo] = useState('rosto');
  const g = GRUPOS.find(x => x.id === grupo)!;
  const valor = (t: Traco) => ((visual[t.campo] as string | undefined) ?? t.padrao);
  const mudar = (campo: keyof Visual, x: string) => aoMudar({ ...visual, [campo]: x, calvicie: visual.calvicie ?? 'nao' });
  return (
    <div className="rosto54">
      <div className="rosto54__acoes">
        <button type="button" className="botao botao--discreto" onClick={() => aoMudar(sortearRosto54(visual))}>Sortear tudo</button>
        {dosPais && <button type="button" className="botao botao--discreto" onClick={() => aoMudar({ ...dosPais, cabelo: visual.cabelo, barba: visual.barba })}>Voltar ao dos pais</button>}
      </div>
      <Amostras rotulo="Pele" lista={PELES} valor={visual.pele} cor={COR_PELE} aoMudar={x => mudar('pele', x)} />
      <Amostras rotulo="Cor do cabelo" lista={CORES_CABELO} valor={visual.corCabelo} cor={COR_CABELO} aoMudar={x => mudar('corCabelo', x)} />
      <Amostras rotulo="Cor dos olhos" lista={CORES_OLHOS} valor={visual.olhos} cor={COR_OLHO} aoMudar={x => mudar('olhos', x)} redonda />
      {/* O tipo de cabelo de nascença (o retrato aos 9, 30 e 75 já mostra). */}
      <label className="campo">
        <span className="campo__rotulo">Tipo de cabelo</span>
        <select value={texturaDe(visual.cabelo, visual.textura)} onChange={e => aoMudar({ ...visual, textura: e.target.value })}>
          {TIPOS_DE_CABELO.map(t => <option key={t.id} value={t.id}>{t.nome} — {t.nota}</option>)}
        </select>
      </label>
      <div role="tablist" aria-label="Partes do rosto" className="rosto54__grupos">
        {GRUPOS.map(x => <button key={x.id} type="button" role="tab" aria-selected={grupo === x.id} className={`rosto54__grupo${grupo === x.id ? ' rosto54__grupo--ativo' : ''}`} onClick={() => setGrupo(x.id)}>{x.rotulo}</button>)}
      </div>
      <div role="tabpanel" aria-label={g.rotulo}>
        {g.tracos.map(t => (
          <fieldset key={t.campo} className="rosto54__traco">
            <legend>{t.rotulo}: <b>{nome(valor(t))}</b></legend>
            <div className="rosto54__opcoes" role="radiogroup" aria-label={t.rotulo}>
              {t.lista.map(x => {
                const ativo = valor(t) === x;
                return (
                  <button key={x} type="button" role="radio" aria-checked={ativo} className={`rosto54__opcao${ativo ? ' rosto54__opcao--ativa' : ''}`} onClick={() => mudar(t.campo, x)}>
                    <Retrato visual={{ ...visual, [t.campo]: x, calvicie: visual.calvicie ?? 'nao' }} genero={genero} idade={28} semente="eu" tamanho={56} soCabeca />
                    <small>{nome(x)}</small>
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <p className="nota">É de nascença: os seus filhos podem puxar estes traços.</p>
    </div>
  );
}
