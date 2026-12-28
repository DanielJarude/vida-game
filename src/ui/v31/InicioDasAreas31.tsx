/**
 * VIDA 31 · AS PÁGINAS INICIAIS de Vida, Pessoas e Eu — o molde da Minha Trajetória (`Inicio31`), cada uma com a cena
 * viva da área: a rua com a casa (Vida), a constelação das pessoas (Pessoas), o retrato e as barras da vida (Eu).
 * Tudo aqui é leitura do estado e navegação para as seções de sempre.
 */
import { foraAgora74, municipioAgora74 } from '../v71/agora74';
import { antesDasRedes66 } from '../eras/epoca';
import { avaliarRotina } from '../../motor/sistemas/avaliacaoDaRotina';
import { modeloRotina, nomeDaRotina } from '../../motor/sistemas/rotinas';
import { tituloDaRotina } from '../jogo/Rotina';
import { SemanaEmTiras } from '../v17/areas/Capas17';
import { temClubes67 } from '../v67/Clubes67';
import { useState } from 'react';
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { idade } from '../../motor/nucleo';
import { nomeLugar } from '../../motor/dados/lugares';
import { balanco, orcamento, seguranca, rendaPropriaMensal } from '../../motor/sistemas/dinheiro';
import { sinaisDoCorpo } from '../../motor/sistemas/saude';
import { agendaDaSemana } from '../../motor/sistemas/agenda';
import { temCelular15 } from '../../motor/v15/celular/celular15';
import { leituraDaFama13 } from '../../motor/sistemas/reconhecimento13';
import { dinheiroCurto, leituraDaSeguranca } from '../leituraMaterial';
import { faseDaVida, ondeMora } from '../apresentar';
import { semNoticia71 } from '../../motor/sistemas/amigos71';
import { emCasa, sinaisSociais, situacaoAfetiva } from '../leitura';
import { expressaoDe, momentoAtual } from '../estadoPessoal';
import { SECOES_TEMPO, SECOES_VIDA, type Aba, type SecaoVida } from '../navegacao';
import { Lar } from '../jogo/Casa';
import { semCasa70 } from '../../motor/sistemas/estrada70';
import { Lugar, type QualLugar } from '../jogo/material/Lugares';
import { ConstelacaoDePessoas } from '../v17/areas/Capas17';
import { partesDePessoas71, type PartePessoas } from '../jogo/Pessoas';
import type { ParteVoce } from '../jogo/Voce';
import { pessoasQueImportam } from '../jogo/RetratoDaVida';
import { RetratoDoJogador17 } from '../avatar/RetratoDoJogador17';
import { StatusDaVida31 } from './StatusDaVida31';
import { Inicio31, type CartaoAgora31, type Passo31 } from './Inicio31';

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** Os ícones das seções (o mesmo traço da barra). */
export const ICONE31: Record<string, string> = {
  casa: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9z',
  dinheiro: 'M3 7h18v10H3zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM6 10v4M18 10v4',
  compras: 'M6 8h12l-1 12H7zM9 8a3 3 0 0 1 6 0',
  pertences: 'M4 9l8-5 8 5v11H4zM9 20v-6h6v6',
  cidade: 'M3 21h18M5 21V9l5-3v15M10 21V4l9 4v13M13 9h3M13 12h3M13 15h3',
  viagens: 'M2 16l20-6-4-2-6 2-5-4-2 1 3 5-4 1-2-1-1 1z',
  campo: 'M3 20h18M5 20c0-6 3-9 7-9s7 3 7 9M12 11V4M9 6l3-2 3 2',
  apostas: 'M5 4h14v16H5zM9 8h.01M15 8h.01M12 12h.01M9 16h.01M15 16h.01',
  circulo: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  deles: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 10a7 7 0 0 1 14 0M17 3.5a4 4 0 0 1 0 7.5M22 21a7 7 0 0 0-4-6.3',
  nossa: 'M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4V4z',
  resumo: 'M4 19V5M4 19h16M8 15v-4M12 15V8M16 15v-6',
  saude: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10zM9 11h6M12 8v6',
  habilidades: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z',
  aparencia: 'M12 3a5 5 0 0 1 5 5c0 4-5 6-5 6s-5-2-5-6a5 5 0 0 1 5-5zM6 21a6 6 0 0 1 12 0',
  gostos: 'M9 18V6l10-2v12M9 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM19 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
  objetivos: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01',
  fama: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z',
  mundo: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  semana: 'M4 6.5h16V20H4zM4 10.5h16M8.5 4v4M15.5 4v4',
  corpo: 'M13 4a2 2 0 1 0 0 .01M8 21l3-7 3 2v5M10 10l3-2 3 3 3 1M11 14l-3-3',
  atividades: 'M9 18V6l10-2v12M9 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
  clubes: 'M4 21V4l9 3-9 4M13 21v-8l7 2-7 3',
  gente: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 10a7 7 0 0 1 14 0M17 3.5a4 4 0 0 1 0 7.5',
  redes: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2'
};

/** VIDA 68 · o mês numa olhada: o que entra, o que sai e o que falta (ou sobra). */
function MesDaVida68({ renda, despesa, ir }: { renda: number; despesa: number; ir: () => void }) {
  const sobra = renda - despesa, max = Math.max(renda, despesa, 1);
  return (
    <section className="mes68" aria-label="O mês">
      <h2>{sobra >= 0 ? 'Sobram' : 'Faltam'} {dinheiroCurto(Math.abs(sobra))} por mês</h2>
      <div className="fluxo68">
        <span>Entra</span><div className="trilho68" aria-hidden><i style={{ width: `${(renda / max) * 100}%` }} /></div><b>{dinheiroCurto(renda)}</b>
        <span>Sai</span><div className="trilho68" aria-hidden><i className={sobra < 0 ? 'sai68--falta' : 'sai68'} style={{ width: `${(despesa / max) * 100}%` }} /></div><b>{dinheiroCurto(despesa)}</b>
      </div>
      <div><button type="button" className="botao botao--secundario" onClick={ir}>Ver a conta do mês</button></div>
    </section>
  );
}

/* ================================================================ Vida: Minha vida */

export function VidaInicio31({ vida, agir, irSecao }: { vida: Vida; agir: (a: Acao) => boolean; irSecao: (s: SecaoVida) => void }) {
  const [lugar, setLugar] = useState<QualLugar | null>(null);
  const i = idade(vida);
  const seg = leituraDaSeguranca(vida);
  const nivel = seguranca(vida).nivel;
  const aperta = i >= 18 && (nivel === 'no_vermelho' || nivel === 'apertado');
  const liquido = i >= 12 ? balanco(vida).liquido : 0;
  const la = foraAgora74(vida), cidade = nomeLugar(municipioAgora74(vida));
  const emCasaDosPais = vida.moradia.tipo === 'pais' || vida.moradia.tipo === 'parente';
  const orc = orcamento(vida);
  const agora: CartaoAgora31[] = [
    // VIDA 64: Dinheiro e lugares abre no dinheiro: o saldo e o que entra e sai no mês, antes da casa (e a casa deixa de se repetir no título).
    ...(i >= 8 ? [{ id: 'dinheiro', rotulo: 'Dinheiro', titulo: i >= 16 ? `Entra ${dinheiroCurto(orc.renda)} por mês` : seg.palavra, detalhe: i >= 16 ? `sai ${dinheiroCurto(orc.despesa)} por mês` : undefined, icone: ICONE31.dinheiro, ir: () => irSecao('dinheiro'), tom: aperta ? 'ruim' as const : undefined }] : []),
    { id: 'casa', rotulo: 'Casa', titulo: cap(ondeMora(vida)), detalhe: emCasa(vida).pessoas.length ? `com ${emCasa(vida).pessoas.map(p => p.nome).filter(Boolean).slice(0, 3).join(', ')}` : emCasa(vida).texto.replace(/\.$/, ''), icone: ICONE31.casa, ir: () => irSecao('casa') },
    ...(i >= 12 ? [{ id: 'pertences', rotulo: 'O que é seu', titulo: dinheiroCurto(liquido), detalhe: 'imóveis, veículos, aplicações e objetos', icone: ICONE31.pertences, ir: () => irSecao('pertences'), tom: liquido < 0 ? 'ruim' as const : undefined }] : []),
    ...((vida.justica14?.casos.length ?? 0) > 0 ? [{ id: 'justica', rotulo: 'Na Justiça', titulo: `${vida.justica14!.casos.length} ${vida.justica14!.casos.length === 1 ? 'processo aberto' : 'processos abertos'}`, detalhe: 'o advogado, o acordo, a sentença — em Dinheiro', icone: ICONE31.nossa, ir: () => irSecao('dinheiro'), tom: 'alerta' as const }] : []),
    { id: 'cidade', rotulo: 'Cidade', titulo: cidade, detalhe: la ? 'os lugares de lá, aonde ir' : 'o custo de viver aqui, o trajeto, mudar', icone: ICONE31.cidade, ir: () => irSecao('cidade') }
  ];
  const passos: Passo31[] = [];
  if (aperta) passos.push({ id: 'aperto', rotulo: 'O mês não fecha: ver para onde vai o dinheiro', nota: 'o extrato e o que dá para cortar', ir: () => irSecao('dinheiro'), destaque: true });
  else if (emCasaDosPais && i >= 18 && rendaPropriaMensal(vida) > 0) passos.push({ id: 'sair', rotulo: 'Com renda própria, dá para pensar em sair de casa', nota: 'procurar um lugar para morar', ir: () => setLugar('alugar'), destaque: true });
  if (i >= 18) passos.push({ id: 'morar', rotulo: 'Procurar um lugar para morar', nota: 'alugar ou comprar', ir: () => setLugar('alugar') });
  if (la) passos.push({ id: 'cidade74', rotulo: `Conhecer ${la.cidade}`, nota: 'os lugares de lá, duas saídas por época', ir: () => irSecao('cidade') });
  else if (i >= 8) passos.push({ id: 'compras', rotulo: 'Ir às compras', nota: 'lojas da cidade e pela internet', ir: () => irSecao('compras') });
  if (i >= 12 && !la) passos.push({ id: 'viagem', rotulo: 'Planejar uma viagem', nota: 'destino, duração, com quem', ir: () => irSecao('viagens') });
  if (i >= 16 && !la) passos.push({ id: 'cidade', rotulo: 'Mudar de cidade ou de país', nota: 'o que muda na vida', ir: () => irSecao('cidade') });
  // VIDA 64: a aba de Apostas só existe para maiores de idade (antes, o bebê via a aba de apostas em Dinheiro).
  return (
    <>
      <Inicio31 area="Dinheiro e lugares" classe="inicio31--vida" kicker="onde e como você vive" titulo={i >= 16 ? `${seg.palavra}: ${dinheiroCurto(Math.round(vida.financas.conta))} na conta` : `${cap(ondeMora(vida))}, em ${cidade}`}
        cena={<>{i >= 16 && orc.renda + orc.despesa > 0 && <MesDaVida68 renda={orc.renda} despesa={orc.despesa} ir={() => irSecao('dinheiro')} />}{!semCasa70(vida) && !la && <Lar vida={vida} agir={agir} abrir={setLugar} />}</>}
        agora={agora} passos={passos}
        abas={SECOES_VIDA.filter(s => s.id !== 'apostas' || i >= 18).map(s => ({ id: s.id, rotulo: s.rotulo, ir: () => irSecao(s.id) }))} rotuloAbas="Seções de Vida" />
      {lugar && <Lugar vida={vida} agir={agir} qual={lugar} aoFechar={() => setLugar(null)} trocar={setLugar} verNoPatrimonio={() => { setLugar(null); irSecao('pertences'); }} />}
    </>
  );
}

/* ================================================================ Pessoas: Minhas pessoas */

export function PessoasInicio31({ vida, abrir, irParte, irPara }: { vida: Vida; abrir: (id: string) => void; irParte: (p: PartePessoas) => void; irPara: (a: Aba) => void }) {
  const i = idade(vida);
  const casa = emCasa(vida);
  const afeto = situacaoAfetiva(vida);
  const perto = i >= 3 ? pessoasQueImportam(vida) : [];
  const sinais = sinaisSociais(vida, 6, true).filter(x => x.pessoaId && vida.pessoas[x.pessoaId]);
  const agora: CartaoAgora31[] = [
    { id: 'casa', rotulo: foraAgora74(vida) ? `Na casa, em ${foraAgora74(vida)!.cidade}` : 'Em casa', titulo: casa.pessoas.map(p => p.nome).filter(Boolean).slice(0, 3).join(', ') || 'Ninguém', detalhe: casa.pessoas.length > 3 ? `e mais ${casa.pessoas.length - 3}` : undefined, icone: ICONE31.casa, ir: () => irParte('circulo') },
    ...(i >= 14 ? [{ id: 'amor', rotulo: 'No amor', titulo: afeto ? cap(afeto) : 'Sem ninguém agora', icone: ICONE31.saude, ir: () => irParte('circulo') }] : []),
    ...(perto.length ? [{ id: 'perto', rotulo: 'Quem mais importa', titulo: perto.map(x => x.p.nome).join(', '), icone: ICONE31.circulo, ir: () => abrir(perto[0].p.id) }] : [])
  ];
  const pede: Passo31[] = sinais.map((s, k) => ({ id: `s${k}`, rotulo: s.texto, nota: s.porque, ir: () => abrir(s.pessoaId!) }));
  // VIDA 72: quem veio procurar você abre a lista; o que há entre os seus vem depois.
  for (const x of vida.pessoas72?.vis ?? []) { const p = vida.pessoas[x.p]; if (p?.vivo) pede.unshift({ id: `vis72${x.p}`, rotulo: `${p.nome} veio procurar você`, nota: 'vale até o fim do ano', ir: () => abrir(x.p) }); }
  const ent72 = (vida.pessoas72?.ent ?? []).find(x => x.k === undefined && x.d === undefined && vida.pessoas[x.a]?.vivo && vida.pessoas[x.b]?.vivo);
  if (ent72) pede.push({ id: 'entre72', rotulo: `Algo entre ${vida.pessoas[ent72.a].nome} e ${vida.pessoas[ent72.b].nome}`, nota: 'dá para entrar no meio ou deixar', ir: () => irParte('circulo') });
  // VIDA 71: quem está sem notícia sua vem numa linha só, que leva ao cartão com o botão para todos.
  const calados = semNoticia71(vida);
  if (calados.length) pede.push({ id: 'amigos71', rotulo: calados.length === 1 ? `${calados[0].p.nome} está sem notícia sua` : `${calados.length} pessoas sem notícia sua`, nota: calados.length === 1 ? undefined : 'dá para falar com todas de uma vez', ir: () => { irParte('circulo'); setTimeout(() => document.getElementById('sem-noticia71')?.scrollIntoView?.({ block: 'start' }), 60); } });
  // VIDA 44: os momentos da criação do ano (a decisão fica na ficha do filho, na aba "A criação").
  for (const c of Object.values(vida.vp44?.cria ?? {})) {
    const p = vida.pessoas[c.pessoaId];
    const n = c.quem ? 0 : c.marcos.filter(m => !m.feito).length;
    if (p?.vivo && n) pede.push({ id: `cria44_${p.id}`, rotulo: `${p.nome}: ${n === 1 ? 'um momento' : `${n} momentos`} da criação este ano`, nota: c.marcos.filter(m => !m.feito).map(m => m.titulo.toLowerCase()).join('; '), ir: () => abrir(p.id) });
  }
  // VIDA 45: o laço — o que alguém próximo pediu e as datas que pesam (a resposta fica na ficha, na aba "O laço").
  const anoAgora = Math.floor((vida.t + 6) / 12);
  for (const l of Object.values(vida.vp44?.laco ?? {})) {
    const p = vida.pessoas[l.pessoaId];
    if (!p?.vivo || l.ano !== anoAgora) continue;
    if (l.vontade && !l.vontade.feito) pede.push({ id: `laco44_${p.id}`, rotulo: `${p.nome} quer: ${l.vontade.titulo.toLowerCase()}`, nota: l.vontade.adiada ? 'você já adiou uma vez' : 'na ficha, a aba "O laço"', ir: () => abrir(p.id) });
    const datas = l.datas.filter(d => !d.feito && (d.grande || l.tipo === 'par'));
    if (datas.length) pede.push({ id: `laco44d_${p.id}`, rotulo: datas.map(d => d.titulo).join(' · '), nota: 'lembrar ou deixar passar', ir: () => abrir(p.id) });
  }
  const passos: Passo31[] = [];
  if (i >= 15 && !vida.justica?.prisao) passos.push({ id: 'conhecer', rotulo: 'Conhecer alguém', nota: 'pelos amigos, saindo, ou pelo aplicativo', ir: () => { irParte('circulo'); requestAnimationFrame?.(() => document.getElementById('conhecer-alguem')?.scrollIntoView?.({ block: 'start' })); } });
  if (i >= 18 && temCelular15(vida) && !vida.justica?.prisao) passos.push({ id: 'namoro', rotulo: 'Abrir o aplicativo de namoro', nota: 'perfis com fotos, matches e conversas', ir: () => window.dispatchEvent(new CustomEvent('vida:celular', { detail: 'namoro' })) });
  if (i >= 6) passos.push({ id: 'amizades', rotulo: 'Fazer amizades', nota: 'onde dá para conhecer gente', ir: () => irParte('circulo') });
  if (i >= 8) passos.push({ id: 'sair', rotulo: 'Receber gente e sair junto', nota: 'programas, noite, família', ir: () => irPara('gente'), destaque: vida.mente.felicidade < 35 });
  return (
    <Inicio31 area="Pessoas" classe="inicio31--pessoas" kicker="minhas pessoas" titulo={casa.pessoas.length ? `Perto: ${casa.pessoas.map(p => p.nome).filter(Boolean).slice(0, 2).join(' e ')}` : 'Quem está na sua vida'}
      cena={<ConstelacaoDePessoas vida={vida} abrir={abrir} />}
      agora={agora} pede={pede} tituloPede="Pedem atenção" passos={passos}
      abas={partesDePessoas71(vida).map(p => ({ id: p.id, rotulo: p.rotulo, ir: () => irParte(p.id) }))} rotuloAbas="Partes de Pessoas"
      />
  );
}

/* ================================================================ Eu */

const PARTES_EU: { id: ParteVoce; rotulo: string; oque: string; desde?: number }[] = [
  { id: 'resumo', rotulo: 'Resumo', oque: 'Os atributos, a cabeça, a crença, a semana e o dinheiro' },
  { id: 'saude', rotulo: 'Saúde', oque: 'O prontuário: o que o corpo sinaliza, o que tem nome, o médico' },
  { id: 'habilidades', rotulo: 'Habilidades', oque: 'No que você é bom e o seu jeito' },
  { id: 'aparencia', rotulo: 'Aparência', oque: 'O corpo, o rosto, o cabelo, a roupa, tatuagens e piercings' },
  { id: 'gostos', rotulo: 'Gostos e cultura', oque: 'O que você ouve e gosta; shows, exposições, obras', desde: 8 },
  { id: 'objetivos', rotulo: 'Objetivos', oque: 'As metas que você escolheu e o quanto falta', desde: 12 },
  { id: 'fama', rotulo: 'Fama', oque: 'O nome público: a imagem, o que a fama traz e cobra' },
  { id: 'mundo', rotulo: 'No mundo', oque: 'A época, os lugares, o que construiu' }
];

export function EuInicio31({ vida, irParte, irPara }: { vida: Vida; irParte: (p: ParteVoce) => void; irPara: (a: Aba) => void }) {
  const i = idade(vida);
  const fama = leituraDaFama13(vida);
  const sinais = sinaisDoCorpo(vida);
  const condicoes = vida.corpo.condicoes.filter(c => c.diagnosticada !== false);
  const ag = agendaDaSemana(vida);
  const livres = Math.round(ag.livre.reduce((s, x) => s + x, 0) / 60);
  const agora: CartaoAgora31[] = [
    { id: 'saude', rotulo: 'Saúde', titulo: condicoes.length ? `${condicoes.length} ${condicoes.length === 1 ? 'condição' : 'condições'}` : sinais.length ? `${sinais.length} ${sinais.length === 1 ? 'sinal do corpo' : 'sinais do corpo'}` : 'Nada pedindo atenção', detalhe: condicoes.map(c => c.nome).slice(0, 2).join(', ') || undefined, icone: ICONE31.saude, ir: () => irParte('saude'), tom: condicoes.length || sinais.length ? 'alerta' : undefined },
    ...(i >= 6 ? [{ id: 'semana', rotulo: 'A semana', titulo: ag.blocos.length ? `${ag.blocos.length} ${ag.blocos.length === 1 ? 'compromisso fixo' : 'compromissos fixos'}` : 'Semana em branco', detalhe: `${livres} h livres entre 7h e 23h`, icone: ICONE31.semana, ir: () => irPara('semana'), tom: ag.conflitos.length ? 'ruim' as const : undefined }] : []),
    ...(fama.relevante ? [{ id: 'fama', rotulo: 'Fama', titulo: fama.imagem ? cap(fama.imagem.palavra) : 'Conhecido(a)', detalhe: 'o nome público', icone: ICONE31.fama, ir: () => irParte('fama') }] : [])
  ];
  const passos: Passo31[] = [];
  if (sinais.length || condicoes.some(c => !c.tratando)) passos.push({ id: 'medico', rotulo: 'Cuidar da saúde', nota: 'o prontuário e o médico', ir: () => irParte('saude'), destaque: true });
  if (vida.mente.estresse >= 60) passos.push({ id: 'estresse', rotulo: 'Aliviar a cabeça', nota: 'o que pesa e o que ajuda, na semana', ir: () => irPara('semana'), destaque: !passos.length });
  // VIDA 64: o bebê não escolhe o visual, e tatuagem e piercing só entram na lista com a idade (16: a tatuagem; 14: o piercing).
  if (i >= 4) passos.push({ id: 'visual', rotulo: 'Mudar o visual', nota: i >= 16 ? 'cabelo, roupa, tatuagem, piercing' : i >= 14 ? 'cabelo, roupa, piercing' : 'cabelo e roupa', ir: () => irParte('aparencia') });
  if (i >= 4) passos.push({ id: 'corpo', rotulo: 'Cuidar do corpo', nota: 'esporte, academia, corrida, descanso', ir: () => irPara('corpo'), destaque: !passos.some(x => x.destaque) && vida.corpo.forma < 50 });
  if (i >= 6) passos.push({ id: 'hobby', rotulo: 'Começar um hobby', nota: 'arte, música, leitura, jogos, ofícios', ir: () => irPara('atividades') });
  if (i >= 12) passos.push({ id: 'meta', rotulo: 'Escolher um objetivo', nota: 'metas de vida, com o progresso medido', ir: () => irParte('objetivos') });
  // VIDA 46: as travessias da vida (a faculdade; a velhice) — o momento do ano que espera a sua escolha.
  const pede: Passo31[] = [];
  const anoAgora = Math.floor((vida.t + 6) / 12);
  for (const t of Object.values(vida.vp44?.trav ?? {})) {
    const abertos = t.ano === anoAgora ? t.momentos.filter(m => !m.feito) : [];
    if (!abertos.length) continue;
    pede.push({ id: `trav44_${t.id}`, rotulo: abertos.map(m => m.titulo).join(' · '), nota: t.tipo === 'faculdade' ? `${String(t.sobre?.nome ?? 'a faculdade')}, por dentro — em Estudos` : 'a velhice — no Resumo', ir: () => (t.tipo === 'faculdade' ? irPara('estudos') : irParte('resumo')) });
  }
  return (
    <Inicio31 area="Eu" classe="inicio31--eu" kicker={`${i} ${i === 1 ? 'ano' : 'anos'} · ${faseDaVida(i)}`} titulo={momentoAtual(vida)}
      cena={
        <div className="eu31">
          <button type="button" className="eu31__retrato" onClick={() => irParte('aparencia')} aria-label="Ver a aparência">
            <RetratoDoJogador17 vida={vida} visual={vida.eu.visual} genero={vida.eu.genero} idade={i} semente={vida.eu.semente ?? 'eu'} tamanho={96} rotulo={`${vida.eu.nome} aos ${i}`} expressao={expressaoDe(vida)} />
          </button>
          <div className="eu31__barras"><p className="eu31__nome">{vida.eu.nome} {vida.eu.sobrenome}</p><StatusDaVida31 vida={vida} irPara={irPara} /></div>
        </div>
      }
      agora={agora} pede={pede} tituloPede="Pedem atenção" passos={passos}
      abas={PARTES_EU.filter(p => (p.desde ?? 0) <= i && (p.id !== 'fama' || fama.relevante)).map(p => ({ id: p.id, rotulo: p.rotulo, ir: () => irParte(p.id) }))} rotuloAbas="Partes do retrato" />
  );
}

/* ================================================================ Semana (VIDA 67): antes, a área abria direto na agenda */

export function SemanaInicio31({ vida, irPara }: { vida: Vida; irPara: (a: Aba) => void }) {
  const i = idade(vida);
  const av = avaliarRotina(vida);
  const praticas = vida.rotinas.map(r => { const m = modeloRotina(r.id); return m && nomeDaRotina(vida, m); }).filter((x): x is string => !!x);
  const pesada = av.exigencia.faixa === 'alem' || av.exigencia.faixa === 'sobrecarregada';
  const tensa = av.cabeca.nivel === 'alto' || av.cabeca.nivel === 'no limite';
  const agora: CartaoAgora31[] = [
    { id: 'semana', rotulo: 'A agenda', titulo: av.horarios.conflitos ? `${av.horarios.conflitos} ${av.horarios.conflitos === 1 ? 'conflito' : 'conflitos'} de horário` : 'Sem conflito de horário', detalhe: 'cada compromisso na sua hora', icone: ICONE31.semana, ir: () => irPara('semana'), tom: av.horarios.conflitos ? 'ruim' : undefined },
    ...(i >= 10 ? [{ id: 'estresse', rotulo: 'O estresse', titulo: `${cap(av.cabeca.nivel)}${av.cabeca.tendencia === 'subindo' ? ', subindo' : ''}`, detalhe: 'o que pesa e o que ajuda', icone: ICONE31.saude, ir: () => irPara('estresse'), tom: tensa ? 'ruim' as const : undefined }] : []),
    { id: 'praticas', rotulo: 'O que você pratica', titulo: praticas.length ? praticas.slice(0, 2).join(', ') : 'Nada fixo ainda', detalhe: praticas.length > 2 ? `e mais ${praticas.length - 2}` : undefined, icone: ICONE31.atividades, ir: () => irPara('praticas') }
  ];
  const passos: Passo31[] = [];
  if (av.horarios.conflitos) passos.push({ id: 'conflito', rotulo: 'Resolver o conflito de horário', nota: 'a agenda mostra as saídas', ir: () => irPara('semana'), destaque: true });
  if (pesada) passos.push({ id: 'aliviar', rotulo: 'Diminuir ou largar algo', nota: 'a semana passa do que se aguenta', ir: () => irPara('praticas'), destaque: !passos.length });
  if (tensa) passos.push({ id: 'estresse', rotulo: 'Aliviar a cabeça', nota: 'o que pesa e o que ajuda', ir: () => irPara('estresse'), destaque: !passos.length });
  if (i >= 4) passos.push({ id: 'corpo', rotulo: 'Cuidar do corpo', nota: 'esporte, academia, corrida, descanso', ir: () => irPara('corpo'), destaque: !passos.length && vida.corpo.forma < 50 });
  if (i >= 6) passos.push({ id: 'hobby', rotulo: 'Começar um hobby', nota: 'arte, música, leitura, jogos, ofícios', ir: () => irPara('atividades'), destaque: !passos.some(x => x.destaque) && !praticas.length });
  if (i >= 8) passos.push({ id: 'sair', rotulo: 'Sair e ver gente', nota: 'programas, noite, família', ir: () => irPara('gente') });
  passos.push({ id: 'calendario', rotulo: 'Ver o calendário', nota: 'as datas do ano', ir: () => irPara('calendario') });
  const visiveis = SECOES_TEMPO.filter(x => (x.id !== 'redes' || (i >= 10 && !antesDasRedes66(vida))) && (x.id !== 'clubes' || temClubes67(vida)));
  return (
    <Inicio31 area="Semana" classe="inicio31--semana" kicker="o seu tempo" titulo={tituloDaRotina(av)}
      cena={<SemanaEmTiras vida={vida} />} agora={agora} passos={passos}
      abas={visiveis.map(x => ({ id: x.id, rotulo: x.rotulo, ir: () => irPara(x.id) }))} rotuloAbas="Seções da Semana" />
  );
}
