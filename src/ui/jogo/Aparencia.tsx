/**
 * Você · Aparência e estilo: como você escolhe se apresentar. Mudar o corte,
 * a cor, a barba é de graça; óculos, chapéus e roupas são coisas que você
 * tem (compradas em Dinheiro e lugares · Compras) e usa ou guarda. A prévia mostra o
 * rosto antes de mudar. Nada disso é moral, e nada disso dá fama.
 */

import { Abas67 } from '../v67/Abas67';
import { Seguir67 } from '../v67/Seguir67';
import { GaleriaDeEstilos40 } from '../v40/GaleriaDeEstilos40';
import { OCASIOES_DE_LOOK } from '../../motor/sistemas/personalizacao';
import { sobDemanda } from '../util/sobDemanda';
import { BIGODES_73, PRESOS_73 } from '../../motor/dados/aparencia73';

/** VIDA 40: os grupos da galeria de cortes e de barbas. */
const PRESOS40 = new Set(['rabo', 'coque', 'meio_preso', 'dois_coques', 'maria_chiquinha', 'coque_samurai', 'coque_baixo', 'bantu', 'trancas', 'locs', 'nago', ...PRESOS_73]);
const BIGODES40 = new Set(['bigode', 'bigodao', 'bigode_fino', 'bigode_guidao', 'ferradura', 'chevron', 'morsa', ...BIGODES_73]);
/** REWORK 12.4: o guarda-roupa por estilo e ocasião (pacote sob demanda). */
const GuardaRoupa = sobDemanda(() => import('./Personalizar').then(m => m.GuardaRoupa));
/** HOTFIX 11.5.1: o estúdio de tatuagem (pacote sob demanda). */
/** 12.7: a miniatura de cada peça (a figura recortada) vem sob demanda, como a figura inteira. */
const Miniatura = sobDemanda(() => import('../avatar/MiniaturaDaPeca').then(m => m.MiniaturaDaPeca));
const EstudioDeTatuagem = sobDemanda(() => import('./Tatuagens').then(m => m.EstudioDeTatuagem));
/** VIDA 13: os piercings (a lupa por zona do corpo) — pacote sob demanda, como o estúdio de tatuagem. */
const PainelDePiercings = sobDemanda(() => import('../v14/aparencia/PainelDePiercings').then(m => m.PainelDePiercings));
const RostoDetalhes = sobDemanda(() => import('../v14/aparencia/RostoDetalhes').then(m => m.RostoDetalhes));
/** VIDA 23/24: as marcas da pele — pacote sob demanda. */
const PeleEMarcas = sobDemanda(() => import('../v23/CorpoEPele').then(m => m.PeleEMarcas));
/** VIDA 24: o corpo (a condição, a evolução, o objetivo, a constituição de nascença) e os pelos (os cuidados). */
const CorpoPainel = sobDemanda(() => import('../v24/Corpo24').then(m => m.CorpoPainel));
const PelosPainel = sobDemanda(() => import('../v24/Corpo24').then(m => m.PelosPainel));
import { useState, type ReactNode } from 'react';
import '../v24/corpo24.css';
import type { Vida, Visual } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { idade } from '../../motor/nucleo';
import { AUTONOMIA, faseDeAutonomia } from '../../motor/sistemas/autonomia';
import { itensDaPessoa, sementeDaPeca, podeTerBarba, precisaDeOculos, texturaNatural, type MudancaVisual } from '../../motor/sistemas/estilo';
import { BARBAS, BARBAS_COM_BIGODE, CORES_NATURAIS, CORES_TINTA, CORTES, NOME_COR, TIPOS_DE_CABELO, itemEstilo } from '../../motor/dados/estilo';
import { texturaDe } from '../avatar/cabelos';
import { FiguraSobDemanda as Figura } from '../avatar/figuraSobDemanda';
import { LARGURA_DE_REFERENCIA } from '../avatar/referencia';
import { NOME_DO_CORPO, tipoDeCorpo, corpoDaFigura } from '../../motor/sistemas/silhueta';
import { lugaresDoItem } from '../../motor/dados/estilo';
import { BotaoAcao, Escolha } from '../comum';
import { Retrato } from '../avatar/Retrato';
import { RetratoDoJogador17 } from '../avatar/RetratoDoJogador17'; // VIDA 66: a tatuagem do rosto aparece em todo retrato do jogador
import { CAMPOS_13 } from '../../motor/sistemas/aparencia13';
import { BLUSHES_13, CORES_DE_BATOM_13, CORES_DE_SOMBRA_13, DELINEADOS_13, MECHAS_13 } from '../../motor/dados/aparencia13';
import '../aparencia13.css';
import { nomeDaMarca } from '../../motor/sistemas/lojas';
import { CHAVE_CATEGORIA_APARENCIA64 } from '../v64/destinos64';
import { composicoesNaFigura, tatuagensNaFigura } from '../../motor/sistemas/tatuagens';
import type { Aba } from '../navegacao';

interface Props { vida: Vida; agir: (a: Acao) => boolean; irPara: (a: Aba) => void }

export function AparenciaEEstilo({ vida, agir, irPara }: Props) {
  const i = idade(vida);
  const vis = vida.eu.visual;
  const [m, setM] = useState<MudancaVisual>({});
  const [vista, setVista] = useState<'frente' | 'costas'>('frente');
  const [cat, setCatEstado] = useState<Categoria>(lerCategoria);
  const setCat = (c: Categoria) => { setCatEstado(c); guardarCategoria(c); };
  // VIDA 64: o bebê não abria nada (a tela ficava em branco): agora diz por quê.
  if (i < 3) return <p className="nota" data-aparencia-bebe64>Quem veste, penteia e cuida de você agora é a sua família. A aparência vira escolha sua mais tarde.</p>;
  const fase = faseDeAutonomia(i);
  const previa: Visual = { ...vis, ...m, ...(m.barba === 'nenhuma' ? { barba: undefined } : {}) };
  // VIDA 40: "igual ao cabelo" tira a cor própria da barba (só na prévia, até confirmar).
  if ((previa.corBarba as string | undefined) === 'igual') delete previa.corBarba;
  // VIDA 13: "nenhum" tira a mecha ou a maquiagem (só na prévia, até confirmar).
  for (const k of CAMPOS_13) if (previa[k] === 'nenhum') delete previa[k];
  if (previa.mechas && !previa.mechasEstilo) previa.mechasEstilo = 'luzes';
  const mudou = Object.keys(m).length > 0;
  const natural = vida.eu.estilo?.corNatural ?? vis.corCabelo;
  const cores = [...new Set([natural, ...(i >= AUTONOMIA.aparencia.idade ? [...CORES_NATURAIS, ...CORES_TINTA] : [])])];
  const cortes = CORTES.filter(c => i >= AUTONOMIA.aparencia.idade || !(c.restrito || ['raspado', 'black', 'trancas', 'locs'].includes(c.id)));
  // HOTFIX dos cabelos — o TIPO de cabelo (liso, ondulado, encaracolado, cacheado, crespo). O natural vem dos genes; os
  // outros são química (alisar, fazer cachos), liberados na idade de decidir o visual. Voltar ao natural, sempre.
  const tipoAtual = texturaDe(vis.cabelo, vis.textura);
  const tipoNatural = texturaNatural(vida) ?? tipoAtual;
  const tipos = TIPOS_DE_CABELO.filter(t => i >= AUTONOMIA.aparencia.idade || t.id === tipoAtual || t.id === tipoNatural);
  const tipoEscolhido = TIPOS_DE_CABELO.find(t => t.id === (m.textura ?? tipoAtual));
  const itens = itensDaPessoa(vida);
  const barba = podeTerBarba(vida);
  const barbaAtual = vis.barba ?? 'nenhuma';
  const decide = i >= AUTONOMIA.aparencia.idade;
  const set = (k: keyof MudancaVisual, x: string | boolean | undefined, atual: unknown) => setM(o => { const n = { ...o } as Record<string, unknown>; if (x === atual) delete n[k]; else n[k] = x; return n as MudancaVisual; });
  // VIDA 13: um seletor das opções novas (mechas, maquiagem), com "sem" no começo.
  const opcao13 = (k: (typeof CAMPOS_13)[number], rotulo: string, opcoes: [string, string][], semRotulo = 'Sem') => {
    const atual = vis[k] ?? 'nenhum';
    return (
      <label className="campo" key={k}>
        <span className="campo__rotulo">{rotulo}</span>
        <select value={(m[k] as string | undefined) ?? atual} onChange={e => set(k, e.target.value, atual)}>
          <option value="nenhum">{semRotulo}</option>
          {opcoes.map(([id, nome]) => <option key={id} value={id}>{nome}</option>)}
        </select>
      </label>
    );
  };
  const comMechas = ((m.mechas as string | undefined) ?? vis.mechas ?? 'nenhum') !== 'nenhum';
  const categorias = CATEGORIAS.filter(c => c.id !== 'tatuagens' || i >= 16 || (vida.eu.tatuagens?.length ?? 0) > 0);
  const atual = categorias.some(c => c.id === cat) ? cat : 'corpo';
  const familia = fase === 'familia_decide';
  const compras = i >= AUTONOMIA.compra_pessoal.idade && (
    <p className="nota">{precisaDeOculos(vida) && !itens.some(x => x.itemId === 'oculos_grau') ? 'A vista anda pedindo óculos de grau. ' : ''}Óculos, chapéus, roupas, joias: <button type="button" className="link" onClick={() => irPara('compras')}>Dinheiro e lugares · Compras →</button></p>
  );
  const vitrine = (conteudo: ReactNode) => (
    <div className="ap24__vitrine">
      <div className="ap24__vitrine-fig">
        <figure><Figura visual={vis} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} corpo={corpoDaFigura(vida)} pecas={itens.filter(x => x.usando)} tatuagens={tatuagensNaFigura(vida)} composicoes={composicoesNaFigura(vida)} largura={LARGURA_DE_REFERENCIA} vista={vista} rotulo={`Como você está${vista === 'costas' ? ' (de costas)' : ''}`} /><figcaption>Como você está</figcaption></figure>
        <Escolha rotulo="Ângulo do corpo" valor={vista} aoMudar={setVista} opcoes={[{ id: 'frente', rotulo: 'De frente' }, { id: 'costas', rotulo: 'De costas' }]} />
      </div>
      <div>{conteudo}</div>
    </div>
  );
  return (
    <section className="aparencia" aria-labelledby="aparencia-titulo">
      <h2 id="aparencia-titulo" className="voce-subtitulo">Aparência e estilo</h2>
      {/* VIDA 24: uma categoria por vez (a escolhida fica lembrada ao sair e voltar). */}
      <Abas67 rotulo="Categorias da aparência" itens={categorias.map(c => ({ id: c.id, rotulo: c.nome }))} atual={atual} aoMudar={setCat} idAba={id => `ap24-${id}`} idPainel={() => 'ap24-painel'} />
      <div className="ap24__painel" role="tabpanel" id="ap24-painel" aria-labelledby={`ap24-${atual}`} data-categoria={atual}>
      {atual === 'corpo' && <CorpoPainel vida={vida} agir={agir} irPara={irPara} />}
      {atual === 'pele' && (familia ? <p className="nota">{AUTONOMIA.aparencia_basica.antes}</p> : <PeleEMarcas vida={vida} agir={agir} />)}
      {atual === 'pelos' && <PelosPainel vida={vida} agir={agir} />}
      {atual === 'joias' && <><PainelDePiercings vida={vida} agir={agir} />{compras}</>}
      {atual === 'acessorios' && vitrine(<><OQueVeste vida={vida} agir={agir} so="acessorios" />{compras}</>)}
      {atual === 'roupas' && vitrine(<>{i >= 3 && <OQueVeste vida={vida} agir={agir} so="roupas" />}<GuardaRoupa vida={vida} agir={agir} />{compras}</>)}
      {atual === 'tatuagens' && <EstudioDeTatuagem vida={vida} agir={agir} />}
      {atual === 'cabelo' && <>
      {fase === 'familia_decide' ? <p className="nota">{AUTONOMIA.aparencia_basica.antes}</p> : (
        <div className="aparencia__corpo">
          {/* VIDA 13: a prévia em dois enquadramentos — o rosto de perto e o corpo inteiro (de frente ou de costas) —, e o
              "antes" ao lado enquanto há mudança por confirmar. O desenho é de frente e de costas: perfil não existe. */}
          <div className="aparencia__previa aparencia13__previa">
            <div className="aparencia13__quadros">
              <figure className="aparencia13__rosto">
                <RetratoDoJogador17 vida={vida} visual={previa} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} tamanho={132} rotulo={mudou ? 'O rosto como ficaria' : 'O seu rosto hoje'} />
                {mudou && <span className="aparencia13__antes"><RetratoDoJogador17 vida={vida} visual={vis} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} tamanho={52} rotulo="Antes" /><span className="nota">antes</span></span>}
              </figure>
              {/* 12.4.1: o corpo inteiro (o tipo de corpo vem do condicionamento, dos hábitos e do que se pratica). */}
              <Figura visual={previa} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} corpo={corpoDaFigura(vida)} pecas={itens.filter(x => x.usando)} tatuagens={tatuagensNaFigura(vida)} composicoes={composicoesNaFigura(vida)} largura={LARGURA_DE_REFERENCIA} vista={vista} rotulo={`${mudou ? 'Como ficaria' : 'Como você está'}${vista === 'costas' ? ' (de costas)' : ''}`} />
            </div>
            <Escolha rotulo="Ângulo do corpo" valor={vista} aoMudar={setVista} opcoes={[{ id: 'frente', rotulo: 'De frente' }, { id: 'costas', rotulo: 'De costas' }]} />
            <span className="nota">{mudou ? 'Como ficaria' : 'Hoje'} · corpo {NOME_DO_CORPO[tipoDeCorpo(vida)]}</span>
          </div>
          <div className="aparencia__escolhas">
            {/* VIDA 40: corte e barba lado a lado, ocupando a largura (no celular, um embaixo do outro). */}
            <div className={`galerias40${barba ? ' galerias40--duas' : ''}`}>
              {/* VIDA 40: o corte escolhido vendo — o próprio rosto com cada um. */}
              <GaleriaDeEstilos40 rotulo="Corte" valor={m.cabelo ?? vis.cabelo} aoEscolher={id => set('cabelo', id, vis.cabelo)}
                grupos={[{ id: 'curtos', rotulo: 'Curtos' }, { id: 'longos', rotulo: 'Médios e longos' }, { id: 'presos', rotulo: 'Presos e trançados' }]}
                opcoes={cortes.map(c => ({ id: c.id, nome: c.nome, grupo: PRESOS40.has(c.id) ? 'presos' : c.curto ? 'curtos' : 'longos' }))}
                desenhar={id => <Retrato visual={{ ...previa, cabelo: id }} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} tamanho={64} />} />
              {barba && (
                <GaleriaDeEstilos40 rotulo="Barba" valor={m.barba ?? barbaAtual} aoEscolher={id => set('barba', id, barbaAtual)}
                  grupos={[{ id: 'barbas', rotulo: 'Barbas' }, { id: 'bigodes', rotulo: 'Só bigode' }]}
                  opcoes={BARBAS.map(b => ({ id: b.id, nome: b.nome, grupo: b.id === 'nenhuma' ? undefined : BIGODES40.has(b.id) ? 'bigodes' : 'barbas' }))}
                  desenhar={id => <Retrato visual={{ ...previa, barba: id === 'nenhuma' ? undefined : id }} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} tamanho={64} />} />
              )}
            </div>
            <div className="campo">
              <label className="campo__rotulo" htmlFor="tipo-cabelo">Tipo de cabelo</label>
              <select id="tipo-cabelo" value={m.textura ?? tipoAtual} onChange={e => set('textura', e.target.value, tipoAtual)} aria-describedby="tipo-cabelo-nota">
                {tipos.map(t => <option key={t.id} value={t.id}>{t.nome}{t.id === tipoNatural ? ' (natural)' : ''}</option>)}
              </select>
              <span className="campo__nota" id="tipo-cabelo-nota">{tipoEscolhido?.nota}{m.textura && m.textura !== tipoNatural ? ' — química no salão; o natural volta quando quiser' : ''}</span>
            </div>
            <label className="campo">
              <span className="campo__rotulo">Cor do cabelo</span>
              <select value={m.corCabelo ?? vis.corCabelo} onChange={e => set('corCabelo', e.target.value, vis.corCabelo)}>
                {[...new Set([vis.corCabelo, ...cores])].map(c => <option key={c} value={c}>{NOME_COR[c] ?? c}{c === natural ? ' (natural)' : ''}</option>)}
              </select>
            </label>
            {decide && opcao13('mechas', 'Mechas', [...CORES_NATURAIS, ...CORES_TINTA].map(c => [c, NOME_COR[c] ?? c] as [string, string]), 'Sem mechas')}
            {decide && comMechas && (
              <label className="campo">
                <span className="campo__rotulo">Jeito das mechas</span>
                <select value={(m.mechasEstilo as string | undefined) ?? vis.mechasEstilo ?? 'luzes'} onChange={e => set('mechasEstilo', e.target.value, vis.mechasEstilo ?? 'luzes')}>
                  {MECHAS_13.map(x => <option key={x.id} value={x.id}>{x.nome}</option>)}
                </select>
              </label>
            )}
            {barba && decide && (m.barba ?? barbaAtual) !== 'nenhuma' && (
              <label className="campo">
                <span className="campo__rotulo">Cor da barba</span>
                <select value={(m.corBarba as string | undefined) ?? vis.corBarba ?? 'igual'} onChange={e => set('corBarba', e.target.value, vis.corBarba ?? 'igual')}>
                  <option value="igual">Igual à do cabelo</option>
                  {[...CORES_NATURAIS, ...CORES_TINTA].map(c => <option key={c} value={c}>{NOME_COR[c] ?? c}</option>)}
                </select>
              </label>
            )}
            {barba && BARBAS_COM_BIGODE.includes(m.barba ?? barbaAtual) && (
              <label className="marcar"><input type="checkbox" checked={(m.bigode ?? vis.bigode) !== false} onChange={e => set('bigode', e.target.checked ? undefined : false, vis.bigode === false ? false : undefined)} /> Com bigode</label>
            )}
            {!barba && i < AUTONOMIA.barba.idade && vida.eu.genero !== 'feminino' && <p className="nota">{AUTONOMIA.barba.antes}</p>}
            {decide && (
              <fieldset className="aparencia13__maquiagem">
                <legend className="campo__rotulo">Maquiagem</legend>
                {opcao13('delineado', 'Delineado', DELINEADOS_13.map(x => [x.id, x.nome] as [string, string]))}
                {opcao13('sombraOlhos', 'Sombra', Object.entries(CORES_DE_SOMBRA_13).map(([id, [nome]]) => [id, nome] as [string, string]))}
                {opcao13('batom', 'Batom', Object.entries(CORES_DE_BATOM_13).map(([id, [nome]]) => [id, nome] as [string, string]))}
                {opcao13('blush', 'Blush', Object.entries(BLUSHES_13).map(([id, [nome]]) => [id, nome] as [string, string]))}
              </fieldset>
            )}
            {i < AUTONOMIA.aparencia.idade && <p className="nota">Raspar, pintar, fazer mechas e se maquiar de verdade ainda passa pela família.</p>}
            {mudou && (
              <div className="grupo-acoes grupo-acoes--linha">
                <BotaoAcao vida={vida} acao={{ tipo: 'aparencia', mudanca: m }} agir={agir} variante="principal" aoAgir={() => setM({})}>{i < 13 ? 'Pedir esse corte' : 'Mudar o visual'}</BotaoAcao>
                <button type="button" className="botao botao--discreto" onClick={() => setM({})}>Deixar como está</button>
              </div>
            )}
          </div>
        </div>
      )}
      {/* VIDA 14: os riscos na sobrancelha, o desenho dela, a pinta e os cílios (pacote sob demanda). */}
      {!familia && <RostoDetalhes vida={vida} agir={agir} />}
      </>}
      </div>
      <Seguir67 itens={categorias.map(c => ({ id: c.id, rotulo: c.nome }))} atual={atual} aoMudar={setCat} />
    </section>
  );
}

/**
 * 12.4.1 — o que se veste, parte por parte: a cabeça, o rosto, a parte de cima, a de baixo (ou a peça inteira), o que vai
 * por cima, os pés, o pulso, a pulseira, a mão, o pescoço e as orelhas. Cada parte mostra o que está em uso e deixa trocar
 * por outra peça sua (ou tirar) — a peça que sai continua sua, guardada. É o mesmo inventário de sempre (`usar_item`).
 */
const PARTES: { id: string; nome: string; lugares: string[] }[] = [
  { id: 'cabeca', nome: 'Na cabeça', lugares: ['cabeca'] }, { id: 'rosto', nome: 'No rosto', lugares: ['rosto'] },
  { id: 'tronco', nome: 'Parte de cima', lugares: ['tronco'] }, { id: 'pernas', nome: 'Parte de baixo', lugares: ['pernas'] },
  { id: 'casaco', nome: 'Por cima', lugares: ['casaco'] }, { id: 'pes', nome: 'Nos pés', lugares: ['pes'] },
  { id: 'pulso', nome: 'Relógio', lugares: ['pulso'] }, { id: 'pulseira', nome: 'Pulseira', lugares: ['pulseira'] },
  { id: 'anel', nome: 'Anel', lugares: ['anel'] }, { id: 'alianca', nome: 'Aliança', lugares: ['alianca'] }, { id: 'joia', nome: 'No pescoço', lugares: ['joia'] }, { id: 'orelha', nome: 'Nas orelhas', lugares: ['orelha'] },
  { id: 'tornozelo', nome: 'No tornozelo', lugares: ['tornozelo'] },
  // VIDA 21: as bolsas, mochilas, pochetes e clutches (lugar 'bolsa') eram compradas e usadas pelo motor, mas não tinham
  // parte aqui — sumiam da Aparência. Uma de cada vez, como o resto (`usarItem` troca a que está em uso).
  { id: 'bolsa', nome: 'Bolsa ou mochila', lugares: ['bolsa'] },
  // VIDA 13: os piercings saíram daqui (eram um cartão por furo): têm a seção própria, com a lupa (`Piercings13`).
];

/**
 * VIDA 24: as partes das joias (o resto é roupa e estilo). VIDA 29: os ACESSÓRIOS são uma categoria própria (a cabeça, o
 * rosto, a bolsa e as joias): antes, óculos, chapéu e bolsa ficavam no meio das roupas, as joias com os piercings, e uma
 * parte sem peça sumia da tela — o jogador não achava onde se arrumar. Agora cada parte de acessório aparece sempre (vazia,
 * diz onde comprar), e dá para combinar todas ao mesmo tempo (uma por parte).
 */
const PARTES_DE_ACESSORIO = new Set(['cabeca', 'rosto', 'bolsa', 'pulso', 'pulseira', 'anel', 'alianca', 'joia', 'orelha', 'tornozelo']);
export function OQueVeste({ vida, agir, so }: { vida: Vida; agir: (a: Acao) => boolean; so?: 'acessorios' | 'roupas' }) {
  const itens = itensDaPessoa(vida);
  // VIDA 65: a aba Roupas não fica em branco (era o achado da lista de bugs): sem peças suas, ela diz de onde elas vêm.
  if (!itens.length && so === 'roupas') return <div className="aparencia__itens"><h3 className="subtitulo">O que você está usando</h3><p className="nota">Seu guarda-roupa ainda não tem peças suas: o que você veste hoje é da família. Roupa própria vem de presente ou da loja, em Dinheiro e lugares › Compras.</p></div>;
  if (!itens.length && so !== 'acessorios') return null;
  const daParte = (l: string[]) => itens.filter(x => { const it = itemEstilo(x.itemId); return !!it && lugaresDoItem(it).some(y => l.includes(y)) && (it.lugar === 'casaco') === l.includes('casaco'); });
  const partes = PARTES.filter(p => !so || (so === 'acessorios') === PARTES_DE_ACESSORIO.has(p.id)).map(p => ({ ...p, itens: daParte(p.lugares) }))
    // A aliança só aparece para quem tem uma (é do casamento, não da loja); as outras partes de acessório aparecem sempre.
    .filter(p => p.itens.length || (so === 'acessorios' && p.id !== 'alianca'));
  return (
    <div className="aparencia__itens">
      <h3 className="subtitulo">{so === 'acessorios' ? 'Acessórios e joias' : 'O que você está usando'}</h3>
      {/* 12.7: um cartão por parte do corpo — a peça (o desenho dela), a marca, trocar por outra sua ou tirar. */}
      <ul className="vestir vestir--cartoes">
        {partes.map(p => <ParteDoCorpo key={p.id} vida={vida} agir={agir} parte={p} />)}
      </ul>
      <p className="nota">A peça que sai fica guardada: é sua, dá para voltar a usar quando quiser.</p>
      {idade(vida) >= 10 && so !== 'acessorios' && <LooksSalvos vida={vida} agir={agir} />}
    </div>
  );
}

function ParteDoCorpo({ vida, agir, parte }: { vida: Vida; agir: (a: Acao) => boolean; parte: { id: string; nome: string; itens: ReturnType<typeof itensDaPessoa> } }) {
  const atual = parte.itens.find(x => x.usando);
  const outras = parte.itens.filter(x => !x.usando);
  const [escolhida, setEscolhida] = useState(outras[0]?.id ?? '');
  const alvo = outras.find(x => x.id === escolhida) ?? outras[0];
  const it = atual ? itemEstilo(atual.itemId)! : undefined;
  const inteira = !!it && it.lugar === 'corpo' && parte.id === 'pernas';
  // Bolsa se leva, não se veste (VIDA 21).
  const verbo = parte.id === 'bolsa' ? 'Levar' : PARTES_DE_ACESSORIO.has(parte.id) ? 'Usar' : 'Vestir';
  return (
    <li className="vestir__parte vestir__cartao" data-parte={parte.id}>
      <span className="vestir__miniatura" aria-hidden={!atual}>{atual ? <Miniatura vida={vida} itemId={atual.itemId} id={sementeDaPeca(atual)} largura={64} marca={atual.marca} /> : <span className="vestir__vazio">—</span>}</span>
      <span className="vestir__info">
        <span className="vestir__nome">{parte.nome}</span>
        <span className="vestir__atual">{it ? it.nome : <span className="nota">{parte.itens.length ? 'nada' : 'nenhum seu ainda — Dinheiro e lugares · Compras'}</span>}{inteira ? <span className="nota"> (a peça inteira)</span> : null}</span>
        {atual?.marca && <span className="nota vestir__marca">{nomeDaMarca(atual.marca) ?? atual.marca}</span>}
      </span>
      <span className="vestir__trocar">
        {outras.length > 1 && (
          <label className="campo campo--compacto"><span className="campo__rotulo">Trocar por</span>
            <select value={alvo?.id ?? ''} onChange={e => setEscolhida(e.target.value)}>{outras.map(x => <option key={x.id} value={x.id}>{itemEstilo(x.itemId)!.nome}{x.marca ? ` (${nomeDaMarca(x.marca) ?? x.marca})` : ''}</option>)}</select>
          </label>
        )}
        {alvo && <BotaoAcao vida={vida} acao={{ tipo: 'usar_item', itemId: alvo.itemId, id: alvo.id, usar: true }} agir={agir} variante="discreto">{outras.length > 1 ? verbo : `${verbo} ${itemEstilo(alvo.itemId)!.nome.toLowerCase()}`}</BotaoAcao>}
        {atual && <BotaoAcao vida={vida} acao={{ tipo: 'usar_item', itemId: atual.itemId, id: atual.id, usar: false }} agir={agir} variante="discreto">{parte.id === 'bolsa' ? 'Guardar' : 'Tirar'}</BotaoAcao>}
      </span>
    </li>
  );
}

/**
 * VIDA 12.9 — OS LOOKS COM NOME: o que se está usando agora, guardado com um nome (casual, trabalho, festa...), para
 * vestir de novo com um toque. Guarda as peças de verdade (os ids do guarda-roupa): vestir um look veste aquelas peças,
 * não outras parecidas. Não precisa ter todas as partes — o que o look não tem continua como está.
 */
const SUGESTOES_DE_LOOK = ['Casual', 'Trabalho', 'Formal', 'Esportivo', 'Elegante', 'Alternativo', 'Festa'];
function LooksSalvos({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const salvos = vida.eu.estilo?.looksSalvos ?? [];
  const meus = new Map((vida.eu.estilo?.itens ?? []).map(x => [x.id, x]));
  const livre = SUGESTOES_DE_LOOK.find(n => !salvos.some(l => l.nome.toLowerCase() === n.toLowerCase())) ?? '';
  const [nome, setNome] = useState(livre);
  // VIDA 22: a ocasião do look (para organizar a lista); "todos" mostra tudo.
  const [ocasiao, setOcasiao] = useState('casual');
  const [filtro, setFiltro] = useState('');
  const ocasioesUsadas = OCASIOES_DE_LOOK.filter(o => salvos.some(l => l.ocasiao === o));
  const [renomeando, setRenomeando] = useState<{ id: string; nome: string } | null>(null);
  const op = (o: Extract<Acao, { tipo: 'personalizar' }>['op']): Acao => ({ tipo: 'personalizar', op: o });
  const i = idade(vida);
  return (
    <section className="looks" aria-labelledby="looks-titulo">
      <h3 id="looks-titulo" className="subtitulo">Meus looks</h3>
      <div className="looks__novo">
        <label className="campo campo--compacto"><span className="campo__rotulo">Guardar o que estou usando como</span>
          <input type="text" value={nome} maxLength={32} onChange={e => setNome(e.target.value)} list="looks-sugestoes" placeholder="Ex.: Casual" /></label>
        <datalist id="looks-sugestoes">{SUGESTOES_DE_LOOK.map(n => <option key={n} value={n} />)}</datalist>
        <label className="campo campo--compacto"><span className="campo__rotulo">Ocasião</span>
          <select value={ocasiao} onChange={e => setOcasiao(e.target.value)}>{OCASIOES_DE_LOOK.map(o => <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>)}</select></label>
        <BotaoAcao vida={vida} agir={a => { const ok = agir(a); if (ok) setNome(''); return ok; }} acao={op({ o: 'look_salvar', nome, ocasiao })} variante="secundario">Guardar look</BotaoAcao>
      </div>
      {salvos.length === 0 ? <p className="nota">Monte a roupa acima e guarde com um nome: depois é só vestir de novo.</p> : (
        <>
        {ocasioesUsadas.length > 1 && (
          <div className="looks__filtro" role="group" aria-label="Organizar por ocasião">
            {['', ...ocasioesUsadas].map(o => <button key={o || 'todos'} type="button" className={`filtro${filtro === o ? ' filtro--ativo' : ''}`} aria-pressed={filtro === o} onClick={() => setFiltro(o)}>{o ? o.charAt(0).toUpperCase() + o.slice(1) : 'Todos'}</button>)}
          </div>
        )}
        <ul className="looks__lista">
          {salvos.filter(l => !filtro || l.ocasiao === filtro).map(l => {
            const pecas = l.itens.map(id => meus.get(id)).filter((x): x is NonNullable<typeof x> => !!x);
            const emUso = pecas.length > 0 && pecas.every(x => x.usando);
            return (
              <li key={l.id} className="looks__look" data-look={l.id}>
                <span className="looks__figura" aria-hidden>
                  <Figura visual={vida.eu.visual} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} corpo={corpoDaFigura(vida)} pecas={pecas} largura={56} semFundo rotulo={l.nome} />
                </span>
                <span className="looks__texto">
                  {renomeando?.id === l.id ? (
                    <span className="looks__renomear">
                      <input type="text" aria-label="Novo nome" value={renomeando.nome} maxLength={32} onChange={e => setRenomeando({ id: l.id, nome: e.target.value })} />
                      <BotaoAcao vida={vida} agir={a => { const ok = agir(a); if (ok) setRenomeando(null); return ok; }} acao={op({ o: 'look_renomear', id: l.id, nome: renomeando.nome })} variante="discreto">Salvar nome</BotaoAcao>
                    </span>
                  ) : <strong>{l.nome}</strong>}
                  <span className="nota">{pecas.length ? pecas.map(x => itemEstilo(x.itemId)?.nome ?? x.itemId).join(' · ') : 'As peças deste look não são mais suas.'}{emUso ? ' · em uso' : ''}{pecas.length && pecas.length < l.itens.length ? ` · ${l.itens.length - pecas.length === 1 ? 'uma peça não é mais sua' : `${l.itens.length - pecas.length} peças não são mais suas`} (fica de fora ao vestir)` : ''}</span>
                  <label className="campo campo--compacto looks__ocasiao"><span className="campo__rotulo">Ocasião</span>
                    <select value={l.ocasiao ?? ''} onChange={e => { if (e.target.value) agir(op({ o: 'look_ocasiao', id: l.id, ocasiao: e.target.value })); }}><option value="">—</option>{OCASIOES_DE_LOOK.map(o => <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>)}</select></label>
                  <span className="looks__acoes">
                    <BotaoAcao vida={vida} agir={agir} acao={op({ o: 'look_vestir', id: l.id })} variante="secundario" ocultarImpossivel>Vestir</BotaoAcao>
                    <BotaoAcao vida={vida} agir={agir} acao={op({ o: 'look_salvar', id: l.id, nome: l.nome })} variante="discreto">Trocar pelo que estou usando</BotaoAcao>
                    {renomeando?.id !== l.id && <button type="button" className="botao botao--discreto" onClick={() => setRenomeando({ id: l.id, nome: l.nome })}>Renomear</button>}
                    <BotaoAcao vida={vida} agir={agir} acao={op({ o: 'look_excluir', id: l.id })} variante="discreto">Apagar</BotaoAcao>
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
        </>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ VIDA 24: as categorias */

type Categoria = 'corpo' | 'pele' | 'pelos' | 'cabelo' | 'roupas' | 'acessorios' | 'joias' | 'tatuagens';
// VIDA 29: Acessórios e joias é uma categoria (todas as partes); Piercings fica com a lupa e os furos.
const CATEGORIAS: { id: Categoria; nome: string }[] = [
  { id: 'corpo', nome: 'Corpo' }, { id: 'pele', nome: 'Pele e marcas' }, { id: 'pelos', nome: 'Pelos' }, { id: 'cabelo', nome: 'Cabelo e rosto' },
  { id: 'roupas', nome: 'Roupas' }, { id: 'acessorios', nome: 'Acessórios e joias' }, { id: 'joias', nome: 'Piercings' }, { id: 'tatuagens', nome: 'Tatuagens' }
];
const CHAVE_CATEGORIA = CHAVE_CATEGORIA_APARENCIA64;
let categoriaNaMemoria: Categoria | undefined;
function lerCategoria(): Categoria {
  try { const x = sessionStorage.getItem(CHAVE_CATEGORIA) as Categoria | null; if (x && CATEGORIAS.some(c => c.id === x)) return x; } catch { /* sem armazenamento: fica na memória */ }
  // VIDA 59: a primeira categoria é a de entrada (antes abria na quarta, "Cabelo e rosto").
  return categoriaNaMemoria ?? 'corpo';
}
function guardarCategoria(c: Categoria): void {
  categoriaNaMemoria = c;
  try { sessionStorage.setItem(CHAVE_CATEGORIA, c); } catch { /* idem */ }
}
