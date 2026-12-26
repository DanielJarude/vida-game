/**
 * Semana (REWORK 9; antes, "Tempo livre"): a semana — e o que fazer com ela. As viagens foram para Vida.
 *
 * FIX pós-REWORK 4: a área acumulava tudo numa página só. Agora há abas que
 * respondem, de primeira, ao que a pessoa quer:
 *
 *   A semana        o ESTRESSE (um medidor só: quanto, para onde vai, o que
 *                   pesa, o que ajuda, se ainda cabe algo, o que acontece se
 *                   continuar assim) e tudo o que você já faz
 *   Corpo e mente   esporte, academia, corrida, terapia, descanso
 *   Hobbies         arte, música, leitura, estudo, ofícios, dinheiro por fora
 *   Sair e ver gente  comunidade, noite, família — e com quem fazer algo
 *   Redes sociais   as sete plataformas (`Redes`)
 *   Viagens         viagens e experiências
 *
 * A "carga" (quanto da semana já está tomado) continua no motor — é ela que
 * diz se ainda cabe algo —, mas a pessoa lê o estresse. Os números são os do
 * motor (`leituraDoEstresse`, `semana`): a MESMA conta que decide.
 */

import { Indice67 } from '../v67/Indice67';
import { Ligacoes67 } from '../v67/Ligacoes67';
import { nomeLugar } from '../../motor/dados/lugares';
import { estadoDaSemana67 } from '../v67/estadoDaSecao67';
import { Partes67 } from '../v67/Partes67';
import { Clubes67, temClubes67 } from '../v67/Clubes67';
import { Abas67 } from '../v67/Abas67';
import { useState } from 'react';
import type { Dominio, Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { disponibilidade } from '../../motor/acoes';
import { DE_FORMACAO } from '../../motor/sistemas/formacao';
import { redeDeSaude } from '../../motor/sistemas/saude';
import { custoDaRotina, descricaoDaRotina, nomeDaRotina, terapiaPublica, DE_ESTUDOS, ROTINAS, atividadeExiste, modeloRotina, type CategoriaAtividade, type ModeloRotina } from '../../motor/sistemas/rotinas';
import { estimuloCognitivo, estimuloFisico, palavraAprendizado } from '../../motor/sistemas/pessoa';
import { palavraDoAtributo } from '../atributos';
import { dose, folegoDaSemana } from '../../motor/sistemas/semana';
import { frentesDaVida, leituraDaFrente } from '../../motor/sistemas/frentes';
import { atividadesParaVoce } from '../../motor/sistemas/relevancia';
import { ultimaDevolutiva } from '../../motor/sistemas/devolutivas';
import { economiaLocal } from '../../motor/dados/lugares';
import { deslocamento, NOME_MODO, semTrajeto, tempoEmPalavras } from '../../motor/sistemas/transporte';
import { idade } from '../../motor/nucleo';
import { antesDasRedes66, meioDaVida } from '../eras/epoca';
import { listaNatural } from '../../motor/texto';
import { podeTentar } from '../../motor/plausibilidade';
import { BotaoAcao, CabecaDaArea, Folio, Secao, Vazio } from '../comum';
import { recenteDe, TEMAS_SEMANA } from '../area';
import { dinheiroCurto } from '../apresentar';
import { areaDaPorta, PortasAbertas } from './Estudos';
import type { Aba } from '../navegacao';
import { MODS as MODS_ESPORTE } from '../../motor/sistemas/oportunidades';
import { custoDaExperiencia, escolhasDaExperiencia, experienciasPossiveis, nomeDaExperiencia, porqueSemViagens55, type TipoExperiencia } from '../../motor/sistemas/experiencias';
import { EscolherViagem } from './Viagem';
import { sobDemanda as sobDemandaV14 } from '../util/sobDemanda';
const Viagens14 = sobDemandaV14(() => import('../v14/viagens/Viagens14').then(m => m.Viagens14));
const Viagens57 = sobDemandaV14(() => import('../v57/Viagens57').then(m => m.Viagens57));
const Viagem70 = sobDemandaV14(() => import('../v70/Viagem70').then(m => m.Viagem70));
const Infancia70 = sobDemandaV14(() => import('../v70/Infancia70').then(m => m.Infancia70));
const Inventor71 = sobDemandaV14(() => import('../v71/Inventor71').then(m => m.Inventor71));
const Jovem71 = sobDemandaV14(() => import('../v71/Jovem71').then(m => m.Jovem71));
const Programas14 = sobDemandaV14(() => import('../v14/conquistas/Programas14').then(m => m.Programas14));
import { RedesSociais } from './Redes';
import { SECOES_TEMPO, type SecaoTempo } from '../navegacao';
import { leituraDoEstresse } from '../../motor/sistemas/leituraDoEstresse';
import { idadePessoa, vinculosVivos } from '../../motor/nucleo';
import { Retrato } from '../avatar/Retrato';
import { rotuloDe } from '../apresentar';
import { leituraDaPratica } from '../leituraPratica';
import { CartaoPratica, FichaPratica } from './Pratica';
import { Emblema } from './Emblemas';
import { sobDemanda } from '../util/sobDemanda';
const Calendario = sobDemanda(() => import('./Calendario').then(m => m.Calendario));
import { Agenda } from './Agenda';
import { LeituraDaRotina, tituloDaRotina } from './Rotina';
import { portaInfancia70, portaViagem70 } from '../../motor/sistemas/portas70';
import { portaInventor71, portaJovem71 } from '../../motor/sistemas/portas71';
import { avaliarRotina } from '../../motor/sistemas/avaliacaoDaRotina';
import { Passaporte161 } from '../v16/areas/Capas161';
import { SemanaEmTiras } from '../v17/areas/Capas17';
import { AjudarACidade } from '../v38/AjudarACidade'; // VIDA 38 · bloco 3
import { CartasEPresentes, Passeios67 } from '../v38/Cotidiano38'; // VIDA 38 · bloco 3
import { Vicios38 } from '../v38/Vicios38'; // VIDA 38 · bloco 3

const DE_TEMPO = new Set<string>(SECOES_TEMPO.map(x => x.id));

const GRUPOS: { id: CategoriaAtividade; rotulo: string }[] = [
  { id: 'esporte', rotulo: 'Esporte' }, { id: 'arte', rotulo: 'Arte' }, { id: 'estudo', rotulo: 'Estudo' },
  { id: 'oficio', rotulo: 'Ofício' }, { id: 'social', rotulo: 'Gente e comunidade' }, { id: 'corpo', rotulo: 'Corpo' },
  { id: 'cuidado', rotulo: 'Cuidado' }, { id: 'lazer', rotulo: 'Lazer' },
  // VIDA 26: o dinheiro por fora não é hobby (é trabalho por conta): vem por último, dito pelo que é.
  { id: 'renda', rotulo: 'Dinheiro por fora — trabalho por conta, não hobby' }
];

/** Para onde leva cada causa do estresse (a causa mora em outra área). */
const ORIGEM_CAUSA: Record<string, SecaoOuArea> = {
  trabalho: 'trabalho', horas_extras: 'trabalho', ritmo: 'trabalho', clima: 'trabalho', area: 'trabalho', negocio: 'trabalho', politica: 'trabalho', procura: 'trabalho',
  dividas: 'dinheiro', aperto: 'dinheiro', aperto_casa: 'dinheiro', reserva: 'dinheiro', casa_pequena: 'casa', carro_parado: 'pertences',
  bebe: 'pessoas', cuidar: 'pessoas', atrito: 'pessoas', segredo: 'pessoas', luto: 'pessoas', cuidando: 'trabalho',
  semana: 'semana', semana_fixa: 'semana', semana_apertada: 'semana'
};
type SecaoOuArea = Aba;

/**
 * O ESTRESSE, numa leitura só (FIX pós-REWORK 4): quanto (o número e a palavra), para onde vai, o que pesa, o que
 * ajuda, se ainda dá para assumir algo, o que acontece se continuar assim — e o que dá para fazer agora.
 */
function Estresse({ vida, agir, irPara }: { vida: Vida; agir: (a: Acao) => boolean; irPara?: (a: Aba) => void }) {
  const l = leituraDoEstresse(vida);
  const i = idade(vida);
  const classe = l.nivel.replace(' ', '-');
  const ir = (id: string) => { const d = ORIGEM_CAUSA[id]; return d && d !== 'semana' && irPara ? d : undefined; };
  const temTerapia = vida.rotinas.some(r => r.id === 'terapia');
  return (
    <section className={`estresse estresse--${classe}`} aria-labelledby="titulo-estresse">
      <div className="estresse__topo">
        <h2 id="titulo-estresse" className="estresse__rotulo">Estresse</h2>
        <p className="estresse__leitura"><strong className="estresse__valor">{l.valor}%</strong> <span className="estresse__palavra">{l.nivel}</span>{l.tendencia !== 'estável' && <span className={`estresse__tendencia estresse__tendencia--${l.tendencia}`}>{l.tendencia === 'subindo' ? '↑ subindo' : '↓ baixando'}</span>}</p>
      </div>
      <div className="estresse__barra" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={l.valor} aria-label={`Estresse: ${l.valor}%, ${l.nivel}`}>
        <span className="estresse__cheio" style={{ width: `${Math.max(3, l.valor)}%` }} />
        <span className="estresse__marca" style={{ left: '35%' }} aria-hidden /><span className="estresse__marca" style={{ left: '55%' }} aria-hidden /><span className="estresse__marca" style={{ left: '75%' }} aria-hidden />
      </div>
      <p className="estresse__frase">{l.frase}</p>
      <div className="estresse__colunas">
        <div className="estresse__coluna estresse__coluna--pesa">
          <h3>O que está pesando</h3>
          {l.pesando.length ? (
            <ul>{l.pesando.map(c => { const d = ir(c.id); return <li key={c.id}><span className="estresse__causa">{c.texto}</span> <span className={`estresse__peso estresse__peso--${c.peso}`}>{c.peso}</span>{d && <button type="button" className="link estresse__ir" onClick={() => irPara!(d)}>ver →</button>}</li>; })}</ul>
          ) : <p className="nota">Nada pesando de verdade agora.</p>}
        </div>
        <div className="estresse__coluna estresse__coluna--ajuda">
          <h3>O que está ajudando</h3>
          {l.ajudando.length ? (
            <ul>{l.ajudando.map(c => <li key={c.id}><span className="estresse__causa">{c.texto}</span> <span className={`estresse__peso estresse__peso--alivio`}>{c.peso === 'forte' ? 'alivia muito' : 'alivia'}</span></li>)}</ul>
          ) : <p className="nota">Nada ajudando de propósito: uma atividade que alivia (corrida, terapia, leitura) faria diferença.</p>}
        </div>
      </div>
      {/* REWORK 9.5: o "dá para assumir mais?" (a exigência) e os horários moram nas notas da rotina, logo acima —
          aqui é só a cabeça: quanto, para onde vai, o que pesa, o que ajuda, o que acontece se continuar. */}
      {l.riscos.length > 0 && <p className="estresse__riscos"><strong>Se continuar assim:</strong> {listaNatural(l.riscos)}.</p>}
      {i >= 14 && (l.nivel !== 'baixo' || l.tendencia === 'subindo') && (
        <div className="estresse__aliviar">
          <p className="estresse__sub">Para aliviar</p>
          <div className="grupo-acoes grupo-acoes--linha">
            <BotaoAcao vida={vida} acao={{ tipo: 'cuidar', cuidado: 'descansar' }} agir={agir} variante="secundario" ocultarImpossivel>Tirar uns dias de descanso</BotaoAcao>
            {!temTerapia && <BotaoAcao vida={vida} acao={{ tipo: 'rotina', id: 'terapia', ativa: true, nivel: 1 }} agir={agir} variante="secundario" ocultarImpossivel>Começar terapia</BotaoAcao>}
            {irPara && <button type="button" className="botao botao--discreto" onClick={() => irPara('corpo')}>Uma atividade que alivia</button>}
            {irPara && vida.trabalho.atual && <button type="button" className="botao botao--discreto" onClick={() => irPara('trabalho')}>Um ritmo mais leve no trabalho</button>}
            {irPara && i >= 16 && <button type="button" className="botao botao--discreto" onClick={() => irPara('viagens')}>Uma viagem</button>}
          </div>
        </div>
      )}
    </section>
  );
}


/**
 * O trajeto de todo dia: como você vai, quanto tempo leva, quanto custa — e
 * os outros jeitos que você tem, com a diferença dita antes de trocar.
 */
function ComoVoceVai({ vida, agir, irPara }: { vida: Vida; agir: (a: Acao) => boolean; irPara?: (a: Aba) => void }) {
  if (idade(vida) < 14) return null;
  const d = deslocamento(vida);
  if (!d) return (vida.trabalho.atual || vida.educacao.matricula) ? <section className="trajeto" aria-labelledby="titulo-trajeto"><h2 id="titulo-trajeto" className="secao-fio">O trajeto de todo dia</h2><p className="nota">{semTrajeto(vida)}</p></section> : null;
  const outras = d.opcoes.filter(o => o.modo !== d.modo);
  return (
    <section className="trajeto" aria-labelledby="titulo-trajeto">
      <h2 id="titulo-trajeto" className="secao-fio">O trajeto de todo dia</h2>
      <p className="trajeto__agora"><strong>Para {d.destino}, você vai {NOME_MODO[d.modo]}{d.nomeVeiculo ? ` (${d.nomeVeiculo})` : ''}</strong>: {tempoEmPalavras(d.minutos)}, ida e volta{d.passagem ? `, com ${dinheiroCurto(d.passagem)} de passagem por mês` : d.veiculoId ? '; o combustível e a manutenção estão nas contas da casa' : ', sem gastar nada'}.</p>
      <p className="nota">{d.motivo}</p>
      {outras.length > 0 && (
        <ul className="trajeto__opcoes">
          {outras.map(o => {
            const dif = o.minutos - d.minutos;
            return (
              <li key={o.modo}>
                <BotaoAcao vida={vida} acao={{ tipo: 'deslocamento', modo: o.modo }} agir={agir} variante="discreto" ocultarBloqueado>{`Ir ${NOME_MODO[o.modo]}${o.nomeVeiculo ? ` (${o.nomeVeiculo})` : ''}`}</BotaoAcao>
                <span className="trajeto__dif">{tempoEmPalavras(o.minutos)} — {dif > 0 ? `${dif} min a mais por dia` : `${-dif} min a menos por dia`}{o.passagem ? `, ${dinheiroCurto(o.passagem)}/mês de passagem` : d.passagem ? ', sem passagem' : ''}</span>
              </li>
            );
          })}
        </ul>
      )}
      {d.escolhido && <BotaoAcao vida={vida} acao={{ tipo: 'deslocamento', modo: 'auto' }} agir={agir} variante="discreto">Voltar a ir do jeito mais rápido</BotaoAcao>}
      {!d.veiculoId && d.modo !== 'a_pe' && irPara && <div className="trajeto__loja"><p className="nota">Um carro, uma moto ou uma bicicleta mudam isso.</p><button type="button" className="botao botao--discreto" onClick={() => irPara('compras')}>Ver as lojas, em Dinheiro e lugares · Compras</button></div>}
    </section>
  );
}

/**
 * O que o dinheiro compra além de objetos: aparece conforme o que a vida tem
 * (não o catálogo inteiro). Cada categoria é uma PORTA: abrir mostra as
 * escolhas concretas desta vida (o destino e a duração, o curso, o projeto,
 * a pessoa e o presente), cada uma com o seu preço. A viagem vai em passos
 * (país → cidade → duração → resumo; região → destino → duração → resumo),
 * em EscolherViagem: nunca todas as combinações de uma vez.
 */
export function Experiencias({ vida, agir, abrirPessoa }: { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void }) {
  const [aberta, setAberta] = useState<TipoExperiencia | null>(null);
  const lista = experienciasPossiveis(vida);
  // VIDA 70: a página em partes (antes, seis telas seguidas): os destinos, os programas, o resto e o passaporte.
  const grande = portaViagem70(vida) ? [{ id: 'grande' as const, rotulo: 'A grande viagem', oque: 'Um ano na estrada: a rota, quem vai, o que fica para trás', conta: vida.viagem70?.atual ? 1 : 0, ver: () => <Viagem70 vida={vida} agir={agir} abrirPessoa={abrirPessoa} /> }] : [];
  const destinos = lista.filter(id => id === 'viagem_pais' || id === 'viagem_exterior');
  const outras = lista.filter(id => id !== 'viagem_pais' && id !== 'viagem_exterior');
  if (!lista.length) return (
    <section className="experiencias" aria-labelledby="titulo-experiencias">
      <h2 id="titulo-experiencias" className="secao-fio">Viagens e experiências</h2>
      <Partes67 chave="viagens" rotulo="Partes de Viagens" padrao={vida.viagem70?.atual ? 'grande' : 'ir'} partes={[
        { id: 'ir' as const, rotulo: 'Para onde ir', ver: () => <><Passaporte161 vida={vida} /><p className="nota" data-sem-viagens55>{porqueSemViagens55(vida)}</p></> },
        ...grande
      ]} />
    </section>
  );
  return (
    <section className="experiencias" aria-labelledby="titulo-experiencias">
      <h2 id="titulo-experiencias" className="secao-fio">Viagens e experiências</h2>
      <Partes67 chave="viagens" rotulo="Partes de Viagens" padrao={vida.viagem70?.atual ? 'grande' : 'ir'} partes={[
        { id: 'ir' as const, rotulo: 'Para onde ir', oque: 'Os destinos, a duração, com quem, a conta inteira antes', ver: () => <>
          <ul className="experiencias__lista">{destinos.map(cartao)}</ul>
          {/* VIDA 57 · fase 7: os lugares novos, por região (a aba nunca fica vazia). */}
          <Viagens57 vida={vida} agir={agir} />
        </> },
        ...grande,
        // VIDA 14: negócios, cultura, eventos, lugares conhecidos e luxo (sob demanda, `ui/v14/viagens`).
        ...(idade(vida) >= 18 ? [{ id: 'eventos' as const, rotulo: 'Eventos e programas', oque: 'Viagens por motivo, restaurantes, festivais, galas', ver: () => <><Programas14 vida={vida} agir={agir} /><Viagens14 vida={vida} agir={agir} /></> }] : []),
        ...(outras.length ? [{ id: 'experiencias' as const, rotulo: 'Experiências', oque: 'Cursos, um ano parado, projetos, presentes para a família', ver: () => <ul className="experiencias__lista">{outras.map(cartao)}</ul> }] : []),
        // VIDA 16.1: o passaporte: de onde você parte, quantas viagens, os carimbos dos países (só o que aconteceu).
        { id: 'passaporte' as const, rotulo: 'Passaporte', oque: 'De onde você parte e os carimbos', ver: () => <Passaporte161 vida={vida} /> }
      ]} />
    </section>
  );
  function cartao(id: TipoExperiencia) {
          const escolhas = escolhasDaExperiencia(vida, id);
          const porta = escolhas.length > 0;
          const viagem = id === 'viagem_pais' || id === 'viagem_exterior';
          // A restrição da porta inteira (foi há pouco, nem a mais barata cabe) é dita uma vez, aqui — não em cada escolha lá dentro.
          const d = disponibilidade(vida, { tipo: 'experiencia', id });
          const fechada = porta && !podeTentar(d) && !d.resgate;
          const grupos = [...new Set(escolhas.map(e => e.grupo ?? ''))];
          return (
            <li key={id} className={`experiencia experiencia--${GRAMATICA[id]}`}>
              {/* REWORK 4: cada tipo com a sua cara — o postal da viagem, o que o curso vira, o preço do sabático, quem recebe. */}
              <span className="experiencia__emblema" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d={EMBLEMA[GRAMATICA[id]]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              {/* FIX pós-REWORK 4: menos texto — o nome, o que esta experiência muda (uma linha) e o preço como etiqueta. */}
              <span className="experiencia__texto"><strong>{nomeDaExperiencia(id)} <span className="experiencia__preco">{porta ? `a partir de ${dinheiroCurto(custoDaExperiencia(vida, id))}` : dinheiroCurto(custoDaExperiencia(vida, id))}</span></strong>
                <span className="experiencia__traco">{tracoDaExperiencia(vida, id)}</span>
                {fechada && d.motivo && <span className="acao__motivo">{d.motivo}</span>}</span>
              {porta && !fechada
                ? <button type="button" className="botao botao--discreto" aria-expanded={aberta === id} onClick={() => setAberta(a => (a === id ? null : id))}>{aberta === id ? 'Fechar' : id === 'bancar_projeto' ? 'Ver projetos' : id === 'presente_familia' ? 'Escolher' : id === 'curso_caro' ? 'Ver cursos' : 'Ver destinos'}</button>
                : !porta && <BotaoAcao vida={vida} acao={{ tipo: 'experiencia', id }} agir={agir} variante="discreto" ocultarImpossivel>Tirar</BotaoAcao>}
              {porta && !fechada && aberta === id && viagem && (
                <div className="experiencia__escolhas">
                  <EscolherViagem vida={vida} id={id} agir={agir} aoConcluir={() => setAberta(null)} />
                </div>
              )}
              {porta && !fechada && aberta === id && !viagem && (
                <div className="experiencia__escolhas">
                  {grupos.map(g => (
                    <div key={g} className="experiencia__grupo">
                      {g && grupos.length > 1 && <p className="experiencia__grupo-nome">{g.charAt(0).toUpperCase() + g.slice(1)}</p>}
                      <div className="grupo-acoes">
                        {escolhas.filter(e => (e.grupo ?? '') === g).map(e => (
                          <BotaoAcao key={e.id} vida={vida} acao={{ tipo: 'experiencia', id, escolha: e.id }} agir={agir} variante="discreto" ocultarImpossivel>
                            {`${g && grupos.length > 1 ? e.rotulo.replace(/^.*?(—|:) /, '') : e.rotulo} · ${dinheiroCurto(e.custo)}`}
                          </BotaoAcao>
                        ))}
                      </div>
                      {escolhas.filter(e => (e.grupo ?? '') === g && e.descricao).slice(0, 1).map(e => <p key={e.id} className="nota">{e.descricao}</p>)}
                    </div>
                  ))}
                </div>
              )}
            </li>
          );
  }
}

const GRAMATICA: Record<TipoExperiencia, string> = { viagem_pais: 'viagem', viagem_exterior: 'viagem', curso_caro: 'curso', sabatico: 'sabatico', bancar_projeto: 'projeto', presente_familia: 'presente' };
const EMBLEMA: Record<string, string> = {
  viagem: 'M2 16l20-8-6 12-4-5-5 3 1-5zM12 15l4-7',
  curso: 'M4 19V6l8-3 8 3v13l-8-3zM12 3v13',
  sabatico: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l4 2M4 4l3 3',
  projeto: 'M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z',
  presente: 'M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0'
};
/** A linha que diz o que este TIPO de experiência é (não o preço de novo). */
function tracoDaExperiencia(v: Vida, id: TipoExperiencia): string {
  switch (id) {
    case 'viagem_pais': case 'viagem_exterior': return 'O destino, quantos dias e com quem: muda o descanso, o que acontece pelo caminho e quem volta mais perto.';
    case 'curso_caro': return 'Vira prática de verdade: a competência sobe e a atividade pode entrar na semana.';
    case 'sabatico': { const e = v.trabalho.atual; return `Três meses sem trabalho · descanso grande · ${e && e.clientela !== undefined ? 'parte da freguesia vai embora' : 'na volta, um tempo de readaptação'}.`; }
    case 'bancar_projeto': return 'O sonho de alguém (ou uma causa): o dinheiro vira história — com o seu nome no começo.';
    case 'presente_familia': return 'Os presentes grandes (a reforma, a entrada da casa, o estudo). Um violão ou um livro, você dá pela ficha da pessoa, em Pessoas.';
  }
}

/** As abas de atividades: que categorias (e que atividades avulsas) cada uma mostra. */
const DA_ABA: Record<'corpo' | 'atividades' | 'gente', { categorias: CategoriaAtividade[]; tambem?: string[]; fora?: string[] }> = {
  corpo: { categorias: ['esporte', 'corpo'], tambem: ['terapia'] },
  atividades: { categorias: ['arte', 'estudo', 'oficio', 'lazer', 'renda'], fora: ['sair_noite'] },
  gente: { categorias: ['social'], tambem: ['tempo_familia', 'sair_noite'] }
};
const naAba = (aba: keyof typeof DA_ABA, m: ModeloRotina) => {
  const x = DA_ABA[aba];
  if (x.fora?.includes(m.id)) return false;
  if (x.tambem?.includes(m.id)) return true;
  if (Object.values(DA_ABA).some(o => o !== x && o.tambem?.includes(m.id))) return false;
  return x.categorias.includes(m.categoria);
};

interface PropsTempo { vida: Vida; agir: (a: Acao) => boolean; irPara?: (a: Aba) => void; aba?: SecaoTempo; irAba?: (a: SecaoTempo) => void; abrirPessoa?: (id: string) => void }

export function Tempo({ vida, agir, irPara, aba: abaDeFora, irAba, abrirPessoa }: PropsTempo) {
  const [abaLocal, setAbaLocal] = useState<SecaoTempo>('semana');
  const aba = abaDeFora ?? abaLocal;
  const trocar = (a: SecaoTempo) => { setAbaLocal(a); irAba?.(a); };
  const i = idade(vida);
  if (i < 3) return <div className="tempo"><Folio kicker={<><span className="folio__area">Semana</span></>} titulo="O tempo é de quem cuida de você." /></div>;
  const av = avaliarRotina(vida);
  const custo = economiaLocal(vida.moradia.municipioId).custo;
  const ativas = vida.rotinas.map(r => ({ r, m: modeloRotina(r.id) })).filter((x): x is { r: Vida['rotinas'][number]; m: ModeloRotina } => !!x.m);
  const frentes = frentesDaVida(vida);
  const abas = SECOES_TEMPO.filter(x => x.id !== 'redes' || (i >= 10 && !antesDasRedes66(vida)) || aba === 'redes').filter(x => x.id !== 'clubes' || temClubes67(vida) || aba === 'clubes');
  const ir = (a: Aba) => (irPara ? irPara(a) : DE_TEMPO.has(a) ? trocar(a as SecaoTempo) : undefined);
  const onde = aba as Parameters<typeof naAba>[0];
  const fazer = () => (
          <>
            <AtividadesAtivas vida={vida} agir={agir} irPara={irPara} abrirPessoa={abrirPessoa} ativas={ativas.filter(x => naAba(onde, x.m))} titulo="O que você já faz aqui" vazio={aba === 'corpo' ? 'Nada de corpo na semana por enquanto.' : aba === 'gente' ? 'Nenhuma atividade com gente na semana por enquanto.' : 'Nenhum hobby na semana por enquanto.'} />
            <Comecar vida={vida} agir={agir} custo={custo} filtro={m => naAba(onde, m)} />
            {/* VIDA 26.1: um hobby pode abrir caminho (sem obrigar) — o explorador mostra como. */}
            {(aba === 'atividades' || aba === 'corpo') && i >= 6 && irPara && <p className="ligacao-caminho"><span>Um hobby pode virar caminho — ou continuar só gosto. Como cada um se desenvolve:</span> <button type="button" className="link" onClick={() => irPara('guia_carreiras')}>Caminhos de carreira →</button></p>}
            {aba === 'atividades' && frentes.length > 0 && (
              <Secao titulo="O que você sabe fazer" recolhivel aberta={false}>
                <ul className="frentes">
                  {frentes.map(f => <li key={f.d}><strong>{f.nome.charAt(0).toUpperCase() + f.nome.slice(1)}</strong><span>{f.texto}</span></li>)}
                </ul>
              </Secao>
            )}
          </>
  );
  return (
    <div className={`tempo tempo--${aba}`}>
      {/* REWORK 10 · UX-13: a cabeça da área — a situação da semana em três fatos, o que aconteceu há pouco e o próximo passo. */}
      <CabecaDaArea area="Semana" kicker={nomeLugar(vida.moradia.municipioId)} titulo={SECOES_TEMPO.find(x => x.id === aba)!.rotulo} linha={estadoDaSemana67(vida, aba, tituloDaRotina(av), aba === 'corpo' || aba === 'atividades' || aba === 'gente' ? ativas.filter(x => naAba(aba, x.m)).length : ativas.length)} compacto={aba !== 'semana'}
        fatos={aba !== 'semana' ? undefined : [
          { rotulo: 'A semana', valor: av.exigencia.palavra, tom: av.exigencia.faixa === 'alem' || av.exigencia.faixa === 'sobrecarregada' ? 'ruim' : undefined },
          ...(i >= 10 ? [{ rotulo: 'A cabeça', valor: `${av.cabeca.nivel}${av.cabeca.tendencia === 'subindo' ? ' (subindo)' : ''}`, tom: av.cabeca.nivel === 'alto' || av.cabeca.nivel === 'no limite' ? 'ruim' as const : undefined }] : []),
          { rotulo: 'Atividades', valor: ativas.length ? `${ativas.length} na semana` : 'nenhuma fixa' },
          ...(av.horarios.conflitos ? [{ rotulo: 'Conflitos de horário', valor: String(av.horarios.conflitos), tom: 'ruim' as const }] : [])
        ]}
        recente={recenteDe(vida, TEMAS_SEMANA)}
        proximo={av.horarios.conflitos ? { texto: 'Há compromisso batendo com compromisso: a agenda mostra as saídas.', rotulo: 'Ver a agenda', ir: () => ir('semana') }
          : av.exigencia.faixa === 'alem' || av.exigencia.faixa === 'sobrecarregada' ? { texto: 'A semana passa do que se aguenta: diminuir ou largar algo devolve o fôlego.', rotulo: 'O que você pratica', ir: () => ir('praticas') }
          : !ativas.length && i >= 6 ? { texto: 'Nada fixo na semana: dá para começar algo.', rotulo: 'Ver hobbies', ir: () => trocar('atividades') } : undefined} />
      <Abas67 nivel={1} rotulo="Seções da Semana" itens={abas} atual={aba} aoMudar={trocar} idAba={id => `subnav-tempo-${id}`} idPainel={id => `tempo-${id}`} />
      <div role="tabpanel" id={`tempo-${aba}`} aria-labelledby={`subnav-tempo-${aba}`}>
        {aba === 'semana' && (
          <>
            <PortasAbertas vida={vida} agir={agir} filtro={o => areaDaPorta(o) === 'tempo'} titulo="Portas que a vida abriu" />
            {/* VIDA 67: a agenda em partes (antes, cinco telas seguidas). */}
            <Partes67 chave="semana" rotulo="Partes da Agenda" padrao="horarios" partes={[
              { id: 'horarios' as const, rotulo: 'Horários', oque: 'Cada compromisso no seu horário, os conflitos, o tempo livre', conta: av.horarios.conflitos, ver: () => (
                <section className="tempo-semana" aria-labelledby="titulo-semana">
                  <h2 id="titulo-semana" className="secao-fio">Sua semana</h2>
                  <SemanaEmTiras vida={vida} />
                  <Agenda vida={vida} agir={agir} irPara={irPara} abrirPessoa={abrirPessoa} />
                  <ComoVoceVai vida={vida} agir={agir} irPara={irPara} />
                </section>
              ) },
              { id: 'carga' as const, rotulo: 'Carga e estresse', oque: 'O que pesa, o que ajuda, o que dá para fazer', ver: () => (
                <section className="tempo-semana">
                  <LeituraDaRotina vida={vida} av={av} />
                  {i >= 10 ? <Estresse vida={vida} agir={agir} irPara={ir} /> : <p className="nota">{i < 7 ? 'A semana é de brincar — e da escola.' : 'Além da escola, a semana é sua.'}</p>}
                </section>
              ) },
              { id: 'praticas' as const, rotulo: 'O que você pratica', oque: 'Cada atividade, a evolução, a dedicação', ver: () => <>
                <AtividadesAtivas vida={vida} agir={agir} irPara={irPara} abrirPessoa={abrirPessoa} ativas={ativas} titulo="O que você pratica" vazio="Nada fixo na semana por enquanto. As abas acima mostram o que dá para começar." />
              </> },
              { id: 'calendario' as const, rotulo: 'Calendário', oque: 'Aniversários, feriados, eleição, o que aconteceu', ver: () => <Calendario vida={vida} abrirPessoa={abrirPessoa} /> }
            ]} />
          </>
        )}
        {aba !== 'semana' && <Indice67 chave={aba} />}
        {aba === 'corpo' && <>
            {i >= 14 && <CuidarDeSi vida={vida} agir={agir} />}
            <Vicios38 vida={vida} agir={agir} />
            {fazer()}
        </>}
        {/* VIDA 70: a criança abre em Brincar; os hobbies ficam ao lado. */}
        {aba === 'atividades' && <Partes67 chave="atividades" rotulo="Partes de Hobbies" padrao={portaInfancia70(vida) ? 'brincar' : portaJovem71(vida) ? 'turma' : 'hobbies'} partes={[
          ...(portaInfancia70(vida) ? [{ id: 'brincar' as const, rotulo: 'Brincar', oque: 'A turma, o clubinho, as figurinhas', ver: () => <Infancia70 vida={vida} agir={agir} abrirPessoa={abrirPessoa} /> }] : []),
          ...(portaJovem71(vida) ? [{ id: 'turma' as const, rotulo: 'A turma', oque: 'Os amigos, a hora de voltar, o festival', ver: () => <Jovem71 vida={vida} agir={agir} abrirPessoa={abrirPessoa} /> }] : []),
          { id: 'hobbies' as const, rotulo: 'O que fazer', oque: 'O que você faz e o que dá para começar', ver: () => <><Passeios67 vida={vida} agir={agir} />{fazer()}</> },
          // VIDA 71: a oficina do inventor.
          ...(portaInventor71(vida) ? [{ id: 'oficina' as const, rotulo: 'A oficina', oque: 'Um incômodo de casa que vira invenção', conta: vida.inventor71?.feitos.some(f => f.ev) ? 1 : undefined, ver: () => <Inventor71 vida={vida} agir={agir} /> }] : [])
        ]} />}
        {/* VIDA 70: Sair e ver gente em partes (antes, quatro telas seguidas). */}
        {aba === 'gente' && <Partes67 chave="gente" rotulo="Partes de Sair e ver gente" padrao="quem" partes={[
          { id: 'quem' as const, rotulo: 'Com quem', oque: 'As pessoas de perto, as cartas e os presentes', ver: () => <><ComQuem vida={vida} abrirPessoa={abrirPessoa} /><CartasEPresentes vida={vida} agir={agir} /></> },
          { id: 'fazer' as const, rotulo: 'Atividades', oque: 'O que você faz com gente e o que dá para começar', ver: () => fazer() },
          ...(i >= 16 ? [{ id: 'ajudar' as const, rotulo: 'Ajudar a cidade', oque: 'Voluntariado, doação, causas', ver: () => <AjudarACidade vida={vida} agir={agir} /> }] : [])
        ]} />}
        {aba === 'clubes' && <Clubes67 vida={vida} agir={agir} irPara={irPara} />}
        {aba === 'redes' && antesDasRedes66(vida) && <p className="nota">Redes sociais ainda não existem: as notícias e os recados chegam por {meioDaVida(vida) === 'cartas' ? 'carta, visita e jornal' : 'telefone, carta e jornal'}. <button type="button" className="botao botao--discreto" onClick={() => window.dispatchEvent(new CustomEvent('vida:celular', { detail: 'inicio' }))}>{meioDaVida(vida) === 'cartas' ? 'Abrir as cartas' : 'Abrir o telefone'}</button></p>}
        {aba === 'redes' && !antesDasRedes66(vida) && (
          <>
            {/* VIDA 15: o celular é um aparelho próprio (mensagens, namoro, notícias, banco…); aqui ficam as redes sociais. */}
            <p className="nota">Aqui você cuida das contas: publicar, crescer, ganhar com elas. O feed, as mensagens e o namoro estão no celular. <button type="button" className="botao botao--discreto" onClick={() => window.dispatchEvent(new CustomEvent('vida:celular', { detail: 'rede' }))}>Abrir o celular</button></p>
            {/* VIDA 17: preso, as redes ficam fora de alcance (o celular está retido na unidade). */}
            {vida.justica?.prisao ? <p className="nota">Sem acesso às redes sociais enquanto cumpre pena: o celular fica retido na unidade.</p> : <RedesSociais vida={vida} agir={agir} abrirPessoa={abrirPessoa} />}
          </>
        )}
        {(aba === 'corpo' || aba === 'clubes' || aba === 'gente' || aba === 'redes') && irPara && <Ligacoes67 vida={vida} onde={aba} irPara={irPara} />}
      </div>
    </div>
  );
}

/**
 * O que você faz (REWORK 7): cada atividade como uma PRÁTICA — o cartão diz há quanto tempo, como você está nisso
 * (os degraus da habilidade), o que está acontecendo e o que ela faz com a sua vida; um toque abre a ficha (a evolução,
 * com o quê, com quem, a história, a dedicação, parar). Tudo de `leituraDaPratica`.
 */
function AtividadesAtivas({ vida, agir, irPara, ativas, titulo, vazio, abrirPessoa }: { vida: Vida; agir: (a: Acao) => boolean; irPara?: (a: Aba) => void; ativas: { r: Vida['rotinas'][number]; m: ModeloRotina }[]; titulo: string; vazio: string; abrirPessoa?: (id: string) => void }) {
  const [aberta, setAberta] = useState<string | null>(null);
  const i = idade(vida);
  const peneira = ultimaDevolutiva(vida, 'peneira', 36);
  const lista = ativas.map(({ r, m }) => {
    const l = leituraDaPratica(vida, r, DE_ESTUDOS.has(r.id) || DE_FORMACAO.has(r.id));
    if (!l) return undefined;
    const dominio = m.pratica ? (Object.keys(m.pratica)[0] as Dominio) : undefined;
    // O que a atividade faz de verdade: a técnica da frente que pratica, ou o atributo que desenvolve (a mesma leitura de Você).
    const leitura = dominio && vida.caminhos.frentes[dominio] && (m.pratica?.[dominio] ?? 0) >= 1 ? leituraDaFrente(vida, dominio) : efeitoNoCorpo(vida, r.id);
    const retorno = peneira && peneira.dominio === dominio ? `Na última ${dominio === 'futebol' ? 'peneira' : 'seletiva'}: ${peneira.texto}` : undefined;
    const fundamentos = dominio && MODS_ESPORTE.includes(dominio) && (retorno && peneira?.falta === 'tecnica' || (i >= 8 && i <= 18 && (m.pratica?.[dominio] ?? 0) >= 1));
    return { l, leitura: [leitura, retorno].filter(Boolean).join(' '), fundamentos, dominio };
  }).filter((x): x is NonNullable<typeof x> => !!x);
  const aberto = lista.find(x => x.l.id === aberta);
  return (
    <Secao titulo={titulo} id="titulo-praticas">
      {lista.length === 0 && <Vazio>{vazio}</Vazio>}
      <ul className="praticas">
        {lista.map(x => <CartaoPratica key={x.l.id} vida={vida} l={x.l} agir={agir} irPara={irPara} abrir={() => setAberta(x.l.id)} leitura={x.leitura || undefined} />)}
      </ul>
      {lista.some(x => x.fundamentos && !x.l.daFormacao) && (
        <div className="grupo-acoes grupo-acoes--linha">
          {lista.filter(x => x.fundamentos && !x.l.daFormacao).map(x => <BotaoAcao key={x.l.id} vida={vida} acao={{ tipo: 'perseguir', oque: 'treino_fundamentos', valor: x.dominio } as unknown as Acao} agir={agir} variante={peneira?.falta === 'tecnica' ? 'secundario' : 'discreto'} ocultarImpossivel>Programa de fundamentos, com treinador (dura o próximo ano)</BotaoAcao>)}
        </div>
      )}
      {aberto && <FichaPratica vida={vida} l={leituraDaPratica(vida, vida.rotinas.find(r => r.id === aberto.l.id)!, aberto.l.daFormacao) ?? aberto.l} agir={agir} irPara={irPara} abrirPessoa={abrirPessoa} aoFechar={() => setAberta(null)} />}
    </Secao>
  );
}

/** Corpo e mente: cuidar de si (os cuidados que existem no motor: descanso, médico, largar um hábito). */
function CuidarDeSi({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  return (
    <Secao titulo="Cuidar de si">
      <div className="grupo-acoes grupo-acoes--linha">
        <BotaoAcao vida={vida} acao={{ tipo: 'cuidar', cuidado: 'descansar' }} agir={agir} variante="secundario" ocultarImpossivel>Tirar uns dias de descanso</BotaoAcao>
        <BotaoAcao vida={vida} acao={{ tipo: 'cuidar', cuidado: 'consulta' }} agir={agir} variante="discreto" ocultarImpossivel>Ir ao médico</BotaoAcao>
        <BotaoAcao vida={vida} acao={{ tipo: 'cuidar', cuidado: 'parar_fumar' }} agir={agir} variante="discreto" ocultarImpossivel>Tentar parar de fumar</BotaoAcao>
        <BotaoAcao vida={vida} acao={{ tipo: 'cuidar', cuidado: 'beber_menos' }} agir={agir} variante="discreto" ocultarImpossivel>Tentar beber menos</BotaoAcao>
      </div>
    </Secao>
  );
}

/**
 * Sair e ver gente: com QUEM fazer algo (as pessoas de perto, com o que dá para fazer com cada uma, na ficha). O que
 * se faz junto mora na ficha da pessoa ("Fazer juntos"); aqui é o atalho para quem quer sair e não sabe com quem.
 */
function ComQuem({ vida, abrirPessoa }: { vida: Vida; abrirPessoa?: (id: string) => void }) {
  const gente = vinculosVivos(vida)
    .filter(x => !x.p.especie && x.p.nome && (x.vin.romance?.estagio !== 'ex') && (x.vin.convivio.includes('casa') || x.p.municipioId === vida.moradia.municipioId) && (x.vin.parentesco || x.vin.romance || x.vin.proximidade >= 40))
    .sort((a, b) => (b.vin.romance ? 30 : 0) + b.vin.proximidade - ((a.vin.romance ? 30 : 0) + a.vin.proximidade))
    .slice(0, 8);
  if (!gente.length || !abrirPessoa) return null;
  return (
    <Secao titulo="Com quem">
      <p className="nota">Sair, ir ao cinema, cozinhar, jogar, viajar junto: o que dá para fazer com cada pessoa está na ficha dela.</p>
      <ul className="com-quem">
        {gente.map(({ p, vin }) => (
          <li key={p.id}>
            <button type="button" className="com-quem__pessoa" onClick={() => abrirPessoa(p.id)}>
              <Retrato visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.id} tamanho={44} rotulo={p.nome} especie={p.especie} />
              <span className="com-quem__nome">{p.nome}</span>
              <span className="com-quem__papel">{rotuloDe(vida, p, vin)}</span>
            </button>
          </li>
        ))}
      </ul>
    </Secao>
  );
}

/**
 * Uma atividade que dá para começar (REWORK 7): o emblema, o nome, o que é (ou o motivo de estar entre as sugestões),
 * quanto da semana toma e quanto custa — e o botão. Em grade, não em parede de linhas.
 */
function linhaAtividade(vida: Vida, m: ModeloRotina, custo: number, agir: (a: Acao) => boolean, motivo?: string, comBotao = true) {
  const n1 = m.niveis[0];
  const renda = m.renda?.(vida, 1);
  return (
    <li key={m.id} className={`nova-atividade pratica--${m.categoria}${motivo ? ' nova-atividade--sugerida' : ''}`}>
      <Emblema id={m.id} categoria={m.categoria} tamanho={36} />
      <div className="nova-atividade__texto">
        <strong>{nomeDaRotina(vida, m)}</strong>
        {motivo && <span className="nova-atividade__motivo rotina__motivo">{motivo}</span>}
        <span className="nova-atividade__descricao">{motivo ? '' : `${descricaoDaRotina(vida, m)} `}</span>
        <span className="nova-atividade__meta">{dose(n1.tempo)}{custoDaRotina(vida, m.id, 1) ? ` · ${dinheiroCurto(custoDaRotina(vida, m.id, 1) * custo)}/mês` : m.id === 'terapia' && terapiaPublica(vida) ? ` · ${redeDeSaude(vida).pelo} (com encaminhamento), de graça` : ' · de graça'}{renda ? ` · rende uns ${dinheiroCurto(renda)}/mês` : ''}</span>
      </div>
      {comBotao && <BotaoAcao vida={vida} acao={{ tipo: 'rotina', id: m.id, ativa: true, nivel: 1 }} agir={agir} variante={motivo ? 'secundario' : 'discreto'}>{m.niveis.length > 1 ? `Começar: ${n1.rotulo.toLowerCase()}` : 'Começar'}</BotaoAcao>}
    </li>
  );
}

/**
 * O que dá para começar: poucas sugestões com motivo; o resto do catálogo
 * em "explorar", por tipo; o que não cabe e o que está fora de alcance,
 * recolhidos, com o motivo uma vez só.
 */
function Comecar({ vida, agir, custo, filtro = () => true }: { vida: Vida; agir: (a: Acao) => boolean; custo: number; filtro?: (m: ModeloRotina) => boolean }) {
  const todas = atividadesParaVoce(vida);
  const para = todas.para.filter(x => filtro(x.item));
  const resto = todas.resto.filter(filtro);
  // Numa aba com pouca coisa, o catálogo já vem aberto (não há o que esconder).
  const [explorar, setExplorar] = useState(resto.length <= 8);
  const [verSemTempo, setVerSemTempo] = useState(false);
  const [verFora, setVerFora] = useState(false);
  // O cursinho mora em Estudos (é preparação, não tempo livre): aqui só aparece na semana.
  const outras = ROTINAS.filter(m => !DE_ESTUDOS.has(m.id) && !DE_FORMACAO.has(m.id) && !vida.rotinas.some(x => x.id === m.id) && atividadeExiste(vida, m) && filtro(m));
  const itens = outras.map(m => ({ m, d: disponibilidade(vida, { tipo: 'rotina', id: m.id, ativa: true, nivel: 1 }) }));
  const semTempo = itens.filter(x => !podeTentar(x.d) && x.d.grau === 'incompativel' && /semana/.test(x.d.motivo ?? ''));
  const fora = itens.filter(x => !podeTentar(x.d) && !semTempo.includes(x));
  // A mesma conta do painel "Dá para assumir mais?" (`folegoDaSemana`): a nota nunca diz o contrário da lista.
  const fol = folegoDaSemana(vida);
  const cheia = { cabe: fol.leve.faixa === 'folgada' || fol.leve.faixa === 'ocupada' };
  return (
    <Secao titulo="Para começar">
      {!cheia.cabe && <p className="nota">{fol.texto}</p>}
      {para.length > 0 && <ul className="novas-atividades novas-atividades--sugestoes">{para.map(x => linhaAtividade(vida, x.item, custo, agir, x.motivo))}</ul>}
      {para.length === 0 && cheia.cabe && <Vazio>Nada novo por aqui agora.</Vazio>}
      {resto.length > 0 && (
        <div className="explorar">
          <button type="button" className="botao botao--discreto" aria-expanded={explorar} onClick={() => setExplorar(x => !x)}>{explorar ? 'Recolher' : `Explorar outras atividades (${resto.length})`}</button>
          {explorar && GRUPOS.filter(g => resto.some(m => m.categoria === g.id)).map((g, _k, grupos) => {
            const lista = resto.filter(m => m.categoria === g.id);
            return (
              <div key={g.id} className="grupo-atividades">
                {grupos.length > 1 && <h3 className="grupo-atividades__titulo">{g.rotulo}</h3>}
                <ul className="novas-atividades">{lista.map(m => linhaAtividade(vida, m, custo, agir))}</ul>
              </div>
            );
          })}
        </div>
      )}
      {semTempo.length > 0 && (
        <div className="explorar">
          <button type="button" className="botao botao--discreto" aria-expanded={verSemTempo} onClick={() => setVerSemTempo(x => !x)}>{verSemTempo ? 'Esconder' : 'Ver'} o que não cabe nos dias agora ({semTempo.length})</button>
          {verSemTempo && <ul className="novas-atividades novas-atividades--fora">{semTempo.map(x => linhaAtividade(vida, x.m, custo, agir, undefined, false))}</ul>}
        </div>
      )}
      {fora.length > 0 && (
        <div className="explorar">
          <button type="button" className="botao botao--discreto" aria-expanded={verFora} onClick={() => setVerFora(x => !x)}>{verFora ? 'Esconder' : 'Ver'} o que ainda está fora de alcance ({fora.length})</button>
          {verFora && (
            <ul className="lista-vagas lista-vagas--bloqueadas">
              {fora.map(x => <li key={x.m.id} className="vaga vaga--bloqueada"><div className="vaga__texto"><strong>{nomeDaRotina(vida, x.m)}</strong><span>{x.d.motivo}</span></div></li>)}
            </ul>
          )}
        </div>
      )}
    </Secao>
  );
}

/**
 * O que uma atividade que não é técnica faz pela pessoa: academia e corrida
 * mexem no condicionamento; leitura e xadrez, no aprendizado. É a leitura de
 * Você (a mesma fonte), e diz também o que ela NÃO faz.
 */
function efeitoNoCorpo(vida: Vida, id: string): string {
  if (estimuloFisico(vida).fontes.some(f => f.id === id) && ['academia', 'corrida', 'bico'].includes(id)) {
    return `Físico: ${palavraDoAtributo(vida, 'fisico')}.${id === 'academia' ? ' Treina o corpo — não ensina um esporte.' : ''}`;
  }
  if (estimuloCognitivo(vida).fontes.some(f => f.id === id) && ['leitura', 'xadrez'].includes(id)) {
    return `Aprendizado: ${palavraAprendizado(vida.mente.cognicao)}. Sobe devagar, com os anos.`;
  }
  return '';
}
